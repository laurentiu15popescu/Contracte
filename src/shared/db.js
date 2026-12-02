import { db as fdb } from "./firebase";
import {
  collection, getDocs, doc, getDoc, setDoc, addDoc, updateDoc, deleteDoc,
  query, where, onSnapshot, writeBatch, serverTimestamp, runTransaction,
} from "firebase/firestore";
import { CURRENT_TEMPLATE_VERSION } from "./templateVersion";

// FNV-1a 32-bit — hash stabil pentru deduplicare clauze
export const hashClauze = (clauzeCustom) => {
  const s = JSON.stringify(clauzeCustom || {});
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = (h * 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
};

// ---- Modele: Firestore ("modele"), cheia = hash-ul clauzelor (deduplicare).
export const saveModel = async ({ cui, numeBeneficiar, clauzeCustom, defaultEvent, defaultBudget }) => {
  const hash = hashClauze(clauzeCustom);
  const ref = doc(fdb, "modele", hash);
  const snap = await getDoc(ref);
  if (snap.exists()) return { id: hash, duplicate: true };
  const now = new Date().toISOString();
  await setDoc(ref, {
    cui: cui || "",
    numeBeneficiar: numeBeneficiar || "",
    clauzeCustom: clauzeCustom || {},
    defaultEvent: defaultEvent || {},
    defaultBudget: defaultBudget || {},
    hash,
    createdAt: now,
    updatedAt: now,
  });
  return { id: hash, duplicate: false };
};

export const listModele = async () => {
  const snap = await getDocs(collection(fdb, "modele"));
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
};

export const getModeleByCui = async (cui) => {
  if (!cui) return [];
  const snap = await getDocs(query(collection(fdb, "modele"), where("cui", "==", cui)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getModel = async (id) => {
  const snap = await getDoc(doc(fdb, "modele", String(id)));
  return snap.exists() ? { id: snap.id, ...snap.data() } : undefined;
};

export const deleteModel = (id) => deleteDoc(doc(fdb, "modele", String(id)));

const sumBudget = (b) =>
  (Number(b?.valoareServicii) || 0) +
  (Number(b?.transport) || 0) +
  (Number(b?.diurna) || 0) +
  (Number(b?.cazare) || 0) +
  (Number(b?.alteCheltuieli) || 0);

// ---- Drafturi/contracte: Firestore ("drafturi") — accesibile de pe orice device.
export const saveContract = async ({ clientData, anexe, id }) => {
  const now = new Date().toISOString();
  const total = (anexe || []).reduce((s, a) => s + sumBudget(a.budgetData), 0);
  const record = {
    numarContract: clientData.numarContract || "",
    dataContract: clientData.dataContract || "",
    cui: clientData.cui || "",
    numeBeneficiar: clientData.numeBeneficiar || "",
    total,
    clientData,
    anexe,
    templateVersion: clientData.templateVersion || null,
    updatedAt: now,
  };
  if (id) {
    await updateDoc(doc(fdb, "drafturi", String(id)), record);
    return id;
  }
  const ref = await addDoc(collection(fdb, "drafturi"), {
    ...record,
    createdAt: now,
    status: "draft",
  });
  return ref.id;
};

// Statusul "trimis" se scrie pe draft și în "statusContracte/{numarContract}".
export const markContractTrimis = async (id) => {
  const now = new Date().toISOString();
  const ref = doc(fdb, "drafturi", String(id));
  const snap = await getDoc(ref);
  await updateDoc(ref, {
    status: "trimis",
    templateVersion: CURRENT_TEMPLATE_VERSION,
    updatedAt: now,
  });
  const nr = snap.exists() ? snap.data()?.numarContract : null;
  if (nr) {
    await setDoc(
      doc(fdb, "statusContracte", String(nr)),
      { status: "trimis", templateVersion: CURRENT_TEMPLATE_VERSION, updatedAt: now },
      { merge: true }
    );
  }
};

export const listDrafturi = async () => {
  const snap = await getDocs(collection(fdb, "drafturi"));
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .filter((c) => !c.deleted && (c.status || "draft") === "draft")
    .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
};

// Abonare în timp real la lista de drafturi (returnează funcția de dezabonare)
export const subscribeDrafturi = (cb) =>
  onSnapshot(
    collection(fdb, "drafturi"),
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((c) => !c.deleted && (c.status || "draft") === "draft")
        .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
      cb(list);
    },
    () => {} // eroare/permisiuni: păstrează ultima listă cunoscută
  );

export const STATUS_STEPS = ["draft", "trimis", "semnat", "finalizat"];

// Sursa de adevăr pentru status = Firestore ("statusContracte/{numarContract}").
export const setContractStatusByNumar = async (numarContract, status) => {
  if (!numarContract) return 0;
  const now = new Date().toISOString();
  await setDoc(
    doc(fdb, "statusContracte", String(numarContract)),
    { status, updatedAt: now },
    { merge: true }
  );
  // reflectă statusul și pe draftul corespunzător (best-effort)
  try {
    const snap = await getDocs(query(collection(fdb, "drafturi"), where("numarContract", "==", numarContract)));
    await Promise.all(snap.docs.map((d) => updateDoc(d.ref, { status, updatedAt: now })));
  } catch {
    /* opțional */
  }
  try {
    const contractRef = doc(fdb, "contracte", fsId(numarContract));
    const contractSnap = await getDoc(contractRef);
    if (contractSnap.exists()) {
      const patch = { status, updatedAt: now };
      if (["trimis", "semnat", "finalizat"].includes(status) && !contractSnap.data()?.templateVersion) {
        patch.templateVersion = CURRENT_TEMPLATE_VERSION;
      }
      await updateDoc(contractRef, patch);
    }
  } catch {
    /* compatibilitate cu înregistrările vechi */
  }
  return 1;
};

export const getStatusMapByNumar = async () => {
  const out = {};
  try {
    const snap = await getDocs(collection(fdb, "statusContracte"));
    snap.docs.forEach((d) => {
      const s = d.data()?.status;
      if (s) out[d.id] = s;
    });
  } catch {
    /* dacă pică, returnează ce s-a strâns */
  }
  return out;
};

export const listContracte = async (search = "") => {
  const snap = await getDocs(collection(fdb, "drafturi"));
  const all = snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .filter((c) => !c.deleted)
    .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
  if (!search) return all;
  const q = search.toLowerCase();
  return all.filter(
    (c) =>
      (c.numeBeneficiar || "").toLowerCase().includes(q) ||
      (c.numarContract || "").toLowerCase().includes(q) ||
      (c.cui || "").toLowerCase().includes(q)
  );
};

export const getContract = async (id) => {
  const snap = await getDoc(doc(fdb, "drafturi", String(id)));
  return snap.exists() ? { id: snap.id, ...snap.data() } : undefined;
};

export const getContractByNumar = async (nr) => {
  const snap = await getDocs(query(collection(fdb, "drafturi"), where("numarContract", "==", nr)));
  if (snap.empty) return undefined;
  const d = snap.docs[0];
  return { id: d.id, ...d.data() };
};

// soft-delete: marchează "deleted" (recuperabil), nu șterge definitiv
export const deleteContract = (id) =>
  updateDoc(doc(fdb, "drafturi", String(id)), {
    deleted: true,
    deletedAt: new Date().toISOString(),
  });

export const restoreContract = (id) =>
  updateDoc(doc(fdb, "drafturi", String(id)), { deleted: false, deletedAt: null });

// ștergere definitivă (folosită doar explicit, ex. golire coș)
export const purgeContract = (id) => deleteDoc(doc(fdb, "drafturi", String(id)));

export const exportAll = async () => {
  const [contracteSnap, beneficiariSnap, modeleSnap] = await Promise.all([
    getDocs(collection(fdb, "contracte")),
    getDocs(collection(fdb, "beneficiari")).catch(() => ({ docs: [] })),
    getDocs(collection(fdb, "modele")).catch(() => ({ docs: [] })),
  ]);
  const contracte = [];
  for (const d of contracteSnap.docs) {
    const data = d.data();
    const anexeSnap = await getDocs(collection(fdb, "contracte", d.id, "anexe"));
    const anexe = anexeSnap.docs
      .map((a) => ({ id: a.id, ...a.data() }))
      .sort((a, b) => (a.anexaIndex || 0) - (b.anexaIndex || 0));
    contracte.push({ id: d.id, ...data, anexe });
  }
  return {
    version: 2,
    exportedAt: new Date().toISOString(),
    contracte,
    beneficiari: beneficiariSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
    modele: modeleSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
  };
};

export const importAll = async (data) => {
  if (!data || !Array.isArray(data.contracte)) throw new Error("Format invalid");
  const v = Number(data.version) || 1;
  let count = 0;

  if (v >= 2) {
    // Schema nouă: contracte/{nr} + anexe + beneficiari + modele
    for (const c of data.contracte) {
      const { id, anexe = [], ...rest } = c;
      const nr = String(id || rest.numarContract || "").trim().replace(/\//g, "-");
      if (!nr) continue;
      await setDoc(doc(fdb, "contracte", nr), {
        ...rest,
        updatedAt: rest.updatedAt || new Date().toISOString(),
      });
      for (const a of anexe) {
        const { id: aid, ...arest } = a;
        const anexaId = aid || `A${arest.anexaIndex || 1}`;
        await setDoc(doc(fdb, "contracte", nr, "anexe", anexaId), arest);
      }
      count++;
    }
    for (const b of (data.beneficiari || [])) {
      const { id, ...rest } = b;
      const cui = String(id || rest.cui || "").trim().replace(/\//g, "-");
      if (!cui) continue;
      await setDoc(doc(fdb, "beneficiari", cui), rest);
    }
    for (const m of (data.modele || [])) {
      const { id, ...rest } = m;
      if (!id) continue;
      await setDoc(doc(fdb, "modele", String(id)), rest);
    }
    return count;
  }

  // Backup legacy (version 1) — restaurăm în drafturi cum era înainte.
  for (const c of data.contracte) {
    // eslint-disable-next-line no-unused-vars
    const { id, ...rest } = c;
    await addDoc(collection(fdb, "drafturi"), {
      ...rest,
      status: rest.status || "draft",
      updatedAt: rest.updatedAt || new Date().toISOString(),
    });
    count++;
  }
  return count;
};

/* ============================================================================
   NOUA SCHEMĂ — colecții: contracte/{nr} + contracte/{nr}/anexe/{i} + beneficiari/{cui}
   Toate funcțiile noi au sufixul "V2" ca să coexiste cu cele vechi în tranziție.
   ============================================================================ */

// Sanitizare ID Firestore: nu poate conține "/" și max 1500B. Înlocuim "/" cu "-".
const fsId = (s) => String(s || "").trim().replace(/\//g, "-");
const lower = (s) => String(s || "").toLowerCase().trim();

// Document principal contract — ID = numarContract
export const saveContractV2 = async ({ clientData, anexe }) => {
  const nr = fsId(clientData?.numarContract);
  if (!nr) throw new Error("Contractul nu are număr.");
  const now = new Date().toISOString();
  const total = (anexe || []).reduce((s, a) => s + sumBudget(a.budgetData), 0);
  const totalIncasat = (anexe || []).reduce(
    (s, a) => s + (a.incasata ? (Number(a.sumaIncasata) || sumBudget(a.budgetData)) : 0),
    0
  );

  const cui = fsId(clientData?.cui);
  const numeBeneficiar = clientData?.numeBeneficiar || "";

  const contractRef = doc(fdb, "contracte", nr);
  const prevSnap = await getDoc(contractRef);
  const prev = prevSnap.exists() ? prevSnap.data() : null;

  const record = {
    numarContract: nr,
    dataContract: clientData?.dataContract || "",
    cui,
    numeBeneficiar,
    numeBeneficiarLower: lower(numeBeneficiar),
    total,
    totalIncasat,
    totalDatorat: Math.max(0, total - totalIncasat),
    nrAnexe: (anexe || []).length,
    clientData,
    status: prev?.status || "draft",
    dataTrimisLaSemnat: prev?.dataTrimisLaSemnat || null,
    dataSemnare: prev?.dataSemnare || null,
    createdAt: prev?.createdAt || now,
    updatedAt: now,
    deleted: prev?.deleted || false,
    templateVersion: prev?.templateVersion || clientData?.templateVersion || null,
  };

  const batch = writeBatch(fdb);
  batch.set(contractRef, record);

  // Anexe ca subcolecție — ID = A1, A2, ... (păstrăm semantic-ul actual din evenimente/incasari)
  // Curăță anexele vechi care nu mai apar (rename/delete în UI)
  const oldAnexeSnap = await getDocs(collection(fdb, "contracte", nr, "anexe"));
  const keepIds = new Set((anexe || []).map((_, i) => `A${i + 1}`));
  oldAnexeSnap.docs.forEach((d) => {
    if (!keepIds.has(d.id)) batch.delete(d.ref);
  });

  (anexe || []).forEach((a, i) => {
    const anexaId = `A${i + 1}`;
    const anexaRef = doc(fdb, "contracte", nr, "anexe", anexaId);
    const sumaServicii = sumBudget(a.budgetData);
    batch.set(anexaRef, {
      anexaIndex: i + 1,
      eventData: a.eventData || {},
      budgetData: a.budgetData || {},
      sumaServicii,
      incasata: !!a.incasata,
      dataIncasare: a.dataIncasare || null,
      sumaIncasata: Number(a.sumaIncasata) || (a.incasata ? sumaServicii : 0),
      nrFactura: a.nrFactura || "",
      dataFactura: a.dataFactura || "",
      updatedAt: now,
    });
  });

  await batch.commit();

  // Actualizează agregatul pe beneficiar (best-effort, async după commit)
  if (cui) {
    try { await recomputeBeneficiarAggregates(cui); } catch (e) { console.warn("beneficiari agg:", e); }
  }
  return nr;
};

// Number assignment and contract write are atomic. Existing numbers are kept immutable.
export const saveContractV2Atomic = async ({ clientData, anexe, existingNumber = null }) => {
  const requestedNr = fsId(clientData?.numarContract);
  if (requestedNr && !/^\d+$/.test(requestedNr)) {
    throw new Error("Numarul contractului trebuie sa fie un numar intreg pozitiv.");
  }
  if (requestedNr && Number(requestedNr) < 1) {
    throw new Error("Numarul contractului trebuie sa fie mai mare decat 0.");
  }

  const counterRef = doc(fdb, "config", "contractNumbering");

  const now = new Date().toISOString();
  const total = (anexe || []).reduce((s, a) => s + sumBudget(a.budgetData), 0);
  const totalIncasat = (anexe || []).reduce(
    (s, a) => s + (a.incasata ? (Number(a.sumaIncasata) || sumBudget(a.budgetData)) : 0),
    0,
  );
  const cui = fsId(clientData?.cui);
  const numeBeneficiar = clientData?.numeBeneficiar || "";

  const result = await runTransaction(fdb, async (transaction) => {
    const counterSnap = await transaction.get(counterRef);
    const contractsSnap = await transaction.get(collection(fdb, "contracte"));
    const activeNumbers = new Set(
      contractsSnap.docs
        .filter((contractDoc) => !contractDoc.data()?.deleted)
        .map((contractDoc) => String(contractDoc.data()?.numarContract || contractDoc.id)),
    );
    const existingMax = [...activeNumbers].reduce((max, value) => {
      const number = Number(value);
      return Number.isInteger(number) && number > max ? number : max;
    }, 0);
    const storedLast = Number(counterSnap.data()?.lastNumber || 0);
    const lastNumber = Number.isInteger(storedLast) && storedLast > 0
      ? Math.max(storedLast, existingMax)
      : existingMax;
    const freeNumbers = Array.isArray(counterSnap.data()?.freeNumbers)
      ? counterSnap.data().freeNumbers.map(String).filter((value) => /^\d+$/.test(value))
      : [];
    const reusableNr = freeNumbers
      .map(Number)
      .filter((number) => number > 0 && !activeNumbers.has(String(number)))
      .sort((a, b) => a - b)[0];
    let autoNr = reusableNr || lastNumber + 1;
    while (activeNumbers.has(String(autoNr))) autoNr += 1;
    const nr = requestedNr || String(autoNr);
    const contractRef = doc(fdb, "contracte", nr);
    const prevSnap = await transaction.get(contractRef);
    const prev = prevSnap.exists() ? prevSnap.data() : null;
    const isAllowedUpdate = prevSnap.exists() && String(existingNumber || "") === nr;
    if (prevSnap.exists() && !isAllowedUpdate && !prev?.deleted) {
      const error = new Error(`Exista deja un contract cu numarul ${nr}.`);
      error.code = "contract-number-exists";
      throw error;
    }

    const oldAnexeSnap = await transaction.get(collection(fdb, "contracte", nr, "anexe"));
    const savedClientData = { ...clientData, numarContract: nr };
    transaction.set(contractRef, {
      numarContract: nr,
      dataContract: savedClientData?.dataContract || "",
      cui,
      numeBeneficiar,
      numeBeneficiarLower: lower(numeBeneficiar),
      total,
      totalIncasat,
      totalDatorat: Math.max(0, total - totalIncasat),
      nrAnexe: (anexe || []).length,
      clientData: savedClientData,
      status: prev?.status || "draft",
      dataTrimisLaSemnat: prev?.dataTrimisLaSemnat || null,
      dataSemnare: prev?.dataSemnare || null,
      createdAt: prev?.createdAt || now,
      updatedAt: now,
      deleted: false,
      templateVersion: prev?.templateVersion || savedClientData?.templateVersion || null,
    });

    const keepIds = new Set((anexe || []).map((_, i) => `A${i + 1}`));
    oldAnexeSnap.docs.forEach((oldAnexa) => {
      if (!keepIds.has(oldAnexa.id)) transaction.delete(oldAnexa.ref);
    });
    (anexe || []).forEach((a, i) => {
      const sumaServicii = sumBudget(a.budgetData);
      transaction.set(doc(fdb, "contracte", nr, "anexe", `A${i + 1}`), {
        anexaIndex: i + 1,
        eventData: a.eventData || {},
        budgetData: a.budgetData || {},
        sumaServicii,
        incasata: !!a.incasata,
        dataIncasare: a.dataIncasare || null,
        sumaIncasata: Number(a.sumaIncasata) || (a.incasata ? sumaServicii : 0),
        nrFactura: a.nrFactura || "",
        dataFactura: a.dataFactura || "",
        updatedAt: now,
      });
    });

    const nextLast = Math.max(lastNumber, Number(nr));
    const remainingFreeNumbers = freeNumbers.filter((value) => String(value) !== nr);
    if (!counterSnap.exists() || nextLast !== storedLast || remainingFreeNumbers.length !== freeNumbers.length) {
      transaction.set(counterRef, {
        lastNumber: nextLast,
        freeNumbers: remainingFreeNumbers,
        updatedAt: serverTimestamp(),
      }, { merge: true });
    }
    return { nr, clientData: savedClientData };
  });

  if (cui) {
    try { await recomputeBeneficiarAggregates(cui); } catch (e) { console.warn("beneficiari agg:", e); }
  }
  return result;
};

export const releaseContractNumber = async (nr) => {
  const value = String(nr || "").trim();
  if (!/^\d+$/.test(value) || Number(value) < 1) return;
  const counterRef = doc(fdb, "config", "contractNumbering");
  await runTransaction(fdb, async (transaction) => {
    const counterSnap = await transaction.get(counterRef);
    const current = Array.isArray(counterSnap.data()?.freeNumbers)
      ? counterSnap.data().freeNumbers.map(String)
      : [];
    if (current.includes(value)) return;
    transaction.set(counterRef, {
      freeNumbers: [...current, value].sort((a, b) => Number(a) - Number(b)),
      updatedAt: serverTimestamp(),
    }, { merge: true });
  });
};

export const setContractFlowDateV2 = async (nr, field, value) => {
  if (!nr) return;
  const allowed = ["dataTrimisLaSemnat", "dataSemnare"];
  if (!allowed.includes(field)) throw new Error("Câmp neacceptat: " + field);
  await updateDoc(doc(fdb, "contracte", fsId(nr)), {
    [field]: value || null,
    updatedAt: new Date().toISOString(),
  });
};

export const setContractStatusV2 = async (nr, status) => {
  if (!nr) return;
  const now = new Date().toISOString();
  const patch = { status, updatedAt: now };
  if (status === "trimis") patch.dataTrimisLaSemnat = now;
  if (status === "semnat") patch.dataSemnare = now;
  const ref = doc(fdb, "contracte", fsId(nr));
  const snap = await getDoc(ref);
  if (["trimis", "semnat", "finalizat"].includes(status) && !snap.data()?.templateVersion) {
    patch.templateVersion = CURRENT_TEMPLATE_VERSION;
  }
  await updateDoc(ref, patch);
};

export const setAnexaIncasareV2 = async (nr, anexaIdx, payload) => {
  // payload: { incasata, dataIncasare, sumaIncasata, nrFactura, dataFactura }
  if (!nr) return;
  const ref = doc(fdb, "contracte", fsId(nr), "anexe", `A${anexaIdx}`);
  await updateDoc(ref, { ...payload, updatedAt: new Date().toISOString() });
  // Recomp agregate pe contract + beneficiar
  await recomputeContractTotals(nr);
  const snap = await getDoc(doc(fdb, "contracte", fsId(nr)));
  const cui = snap.exists() ? snap.data()?.cui : null;
  if (cui) await recomputeBeneficiarAggregates(cui);
};

const recomputeContractTotals = async (nr) => {
  const anexeSnap = await getDocs(collection(fdb, "contracte", fsId(nr), "anexe"));
  let total = 0, incasat = 0;
  anexeSnap.docs.forEach((d) => {
    const a = d.data();
    total += Number(a.sumaServicii) || 0;
    if (a.incasata) incasat += Number(a.sumaIncasata) || Number(a.sumaServicii) || 0;
  });
  await updateDoc(doc(fdb, "contracte", fsId(nr)), {
    total,
    totalIncasat: incasat,
    totalDatorat: Math.max(0, total - incasat),
    updatedAt: new Date().toISOString(),
  });
};

export const getContractV2 = async (nr) => {
  if (!nr) return undefined;
  const snap = await getDoc(doc(fdb, "contracte", fsId(nr)));
  if (!snap.exists()) return undefined;
  const data = { id: snap.id, ...snap.data() };
  const anexeSnap = await getDocs(collection(fdb, "contracte", fsId(nr), "anexe"));
  data.anexe = anexeSnap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (a.anexaIndex || 0) - (b.anexaIndex || 0));
  return data;
};

export const listContracteV2 = async ({ search = "", includeDeleted = false } = {}) => {
  const snap = await getDocs(collection(fdb, "contracte"));
  let all = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  if (!includeDeleted) all = all.filter((c) => !c.deleted);
  all.sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
  if (!search) return all;
  const q = lower(search);
  return all.filter(
    (c) =>
      (c.numeBeneficiarLower || "").includes(q) ||
      lower(c.numarContract).includes(q) ||
      lower(c.cui).includes(q)
  );
};

export const subscribeContracteV2 = (cb, { onlyDrafts = false } = {}) =>
  onSnapshot(
    collection(fdb, "contracte"),
    (snap) => {
      let list = snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((c) => !c.deleted);
      if (onlyDrafts) list = list.filter((c) => (c.status || "draft") === "draft");
      list.sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
      cb(list);
    },
    () => {}
  );

export const deleteContractV2 = (nr) =>
  updateDoc(doc(fdb, "contracte", fsId(nr)), {
    deleted: true,
    deletedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

export const restoreContractV2 = (nr) =>
  updateDoc(doc(fdb, "contracte", fsId(nr)), {
    deleted: false,
    deletedAt: null,
    updatedAt: new Date().toISOString(),
  });

export const purgeContractV2 = async (nr) => {
  // hard-delete + curăță subcolecția anexe
  const id = fsId(nr);
  const anexeSnap = await getDocs(collection(fdb, "contracte", id, "anexe"));
  const batch = writeBatch(fdb);
  anexeSnap.docs.forEach((d) => batch.delete(d.ref));
  batch.delete(doc(fdb, "contracte", id));
  await batch.commit();
};

/* ---- Beneficiari ---- */

export const upsertBeneficiar = async (clientData) => {
  const cui = fsId(clientData?.cui);
  if (!cui) return null;
  const now = new Date().toISOString();
  const ref = doc(fdb, "beneficiari", cui);
  const snap = await getDoc(ref);
  const payload = {
    cui,
    numeBeneficiar: clientData?.numeBeneficiar || "",
    numeBeneficiarLower: lower(clientData?.numeBeneficiar),
    sediu: clientData?.sediu || "",
    nrRegCom: clientData?.nrRegCom || "",
    reprezentant: clientData?.reprezentant || "",
    email: clientData?.email || "",
    telefon: clientData?.telefon || "",
    iban: clientData?.iban || "",
    banca: clientData?.banca || "",
    updatedAt: now,
  };
  if (snap.exists()) {
    await updateDoc(ref, payload);
  } else {
    await setDoc(ref, { ...payload, createdAt: now });
  }
  return cui;
};

const recomputeBeneficiarAggregates = async (cui) => {
  const cid = fsId(cui);
  if (!cid) return;
  const snap = await getDocs(query(collection(fdb, "contracte"), where("cui", "==", cid)));
  const lista = snap.docs.map((d) => d.data()).filter((c) => !c.deleted);
  let nr = 0, total = 0, incasat = 0;
  let primul = null, ultimul = null;
  lista.forEach((c) => {
    nr += 1;
    total += Number(c.total) || 0;
    incasat += Number(c.totalIncasat) || 0;
    if (!primul || String(c.createdAt) < String(primul.createdAt || "9999")) {
      primul = { nr: c.numarContract, data: c.dataContract, createdAt: c.createdAt };
    }
    if (!ultimul || String(c.updatedAt || "") > String(ultimul.updatedAt || "")) {
      ultimul = { nr: c.numarContract, data: c.dataContract, status: c.status, updatedAt: c.updatedAt };
    }
  });
  await updateDoc(doc(fdb, "beneficiari", cid), {
    nrContracte: nr,
    totalIncasat: incasat,
    totalDatorat: Math.max(0, total - incasat),
    totalServicii: total,
    primulContract: primul,
    ultimulContract: ultimul,
    updatedAt: new Date().toISOString(),
  }).catch(async (e) => {
    // Dacă documentul nu există încă (n-am rulat upsertBeneficiar), îl creează
    if (e?.code === "not-found") {
      await setDoc(doc(fdb, "beneficiari", cid), {
        cui: cid,
        nrContracte: nr,
        totalIncasat: incasat,
        totalDatorat: Math.max(0, total - incasat),
        totalServicii: total,
        primulContract: primul,
        ultimulContract: ultimul,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    } else {
      throw e;
    }
  });
};

export const listBeneficiari = async (search = "") => {
  const snap = await getDocs(collection(fdb, "beneficiari"));
  let all = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  all.sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
  if (!search) return all;
  const q = lower(search);
  return all.filter(
    (b) =>
      (b.numeBeneficiarLower || "").includes(q) ||
      lower(b.cui).includes(q)
  );
};

export const getBeneficiar = async (cui) => {
  const snap = await getDoc(doc(fdb, "beneficiari", fsId(cui)));
  return snap.exists() ? { id: snap.id, ...snap.data() } : undefined;
};

export const deleteBeneficiar = (cui) => deleteDoc(doc(fdb, "beneficiari", fsId(cui)));

// Re-export simbol util pentru migrare (script-ul îl folosește)
export { serverTimestamp };
