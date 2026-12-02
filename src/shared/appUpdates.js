export const UPDATES_STORAGE_KEY = "aluma_app_updates_read_v1";

export const APP_UPDATES = [
  { id: "per-annex-template-version-20261202", date: "2 decembrie 2026", category: "Anexe", title: "Anexele noi folosesc mereu șablonul curent", summary: "Când adaugi o anexă nouă la un contract existent, aceasta primește cea mai recentă versiune de template și clauze proprii.", details: ["Contractele și anexele deja emise își păstrează neschimbată versiunea istorică.", "Editările inline ale clauzelor unei anexe nu mai afectează anexele noi adăugate ulterior."] },
  { id: "inline-edit-stability-20261202", date: "2 decembrie 2026", category: "Previzualizare", title: "Editare inline stabilă pentru contracte și anexe", summary: "A fost remediată eroarea care apărea la salvarea modificărilor făcute în modul Editare inline.", details: ["Ferestrele de editare și confirmare a clauzelor sunt izolate de document pentru a preveni blocajele la salvare."] },
  { id: "annex-precedence-last-point", date: "30 noiembrie 2026", category: "Anexe", title: "Clauza finală înainte de defalcarea cheltuielilor", summary: "Clauza privind prevalența Anexei apare acum după plata, ca ultim punct contractual.", details: ["Este poziționată imediat înainte de Defalcare cheltuieli.", "Rămâne ultimul punct indiferent de costurile adiționale completate."] },
  { id: "annex-precedence-numbering", date: "30 noiembrie 2026", category: "Anexe", title: "Numerotare corectată în Anexă", summary: "Clauza privind prevalența este punctul 11, iar condițiile de plată sunt punctul 12.", details: ["Numerotarea rămâne stabilă și când nu sunt completate costuri adiționale.", "Corecția se aplică documentelor noi."] },
  { id: "annex-precedence-point-11", date: "30 noiembrie 2026", category: "Anexe", title: "Clarificare înaintea condițiilor de plată", summary: "Anexa include un punct distinct privind prevalența dispozițiilor sale pentru proiectul respectiv.", details: ["Clauza apare ca punctul 11, înaintea condițiilor de plată.", "Condițiile de plată devin punctul 12, iar contractul-cadru rămâne aplicabil în rest."] },
  { id: "annex-precedence-scope", date: "30 noiembrie 2026", category: "Contracte", title: "Clarificare privind prevalența anexei", summary: "Anexa prevalează doar pentru proiectul sau evenimentul la care se referă.", details: ["Obligațiile specifice din anexă sunt limitate la proiectul respectiv.", "Celelalte dispoziții ale contractului-cadru rămân aplicabile."] },
  { id: "penalty-cap-form", date: "30 noiembrie 2026", category: "Contract nou", title: "Plafonul penalităților se configurează din formular", summary: "Poți introduce direct în formularul Contract nou procentul maxim al penalităților din punctul 4.4.", details: ["Câmpul este disponibil sub datele bancare ale Beneficiarului.", "Valoarea implicită este 15%, iar limita de introducere este între 0% și 100%."] },
  { id: "template-versioning-v3", date: "30 noiembrie 2026", category: "Contracte", title: "Contractele emise își păstrează forma", summary: "Contractele și anexele emise folosesc versiunea de template salvată la emitere.", details: ["Modificările ulterioare se aplică doar contractelor și anexelor noi.", "Documentele istorice rămân neschimbate și pot fi redeschise fără să preia clauzele noi."] },
  { id: "advance-rescheduling", date: "30 noiembrie 2026", category: "Anexe", title: "Avans și reprogramare pentru ședințele foto", summary: "Anexele noi includ reguli clare pentru avans, anulare și reprogramarea unică a ședinței foto.", details: ["Avansul pentru rezervarea datei este imputabil în total și poate fi reținut ca penalitate când anularea este imputabilă Beneficiarului.", "Dacă Furnizorul nu poate presta din motive imputabile lui, restituie exact suma primită.", "Ședința foto poate fi reprogramată o singură dată, de comun acord și confirmat în scris."] },
  { id: "payment-breakdown", date: "30 noiembrie 2026", category: "Plăți", title: "Defalcarea cheltuielilor înainte de total", summary: "Anexa afișează separat serviciile, transportul, diurna, cazarea și costurile adiționale.", details: ["Defalcarea apare înaintea valorii finale Total plată.", "Avansul este evidențiat separat și nu este adăugat de două ori la total."] },
  { id: "photo-event-projects", date: "30 noiembrie 2026", category: "Flux contract", title: "Formulare adaptate pentru foto și evenimente", summary: "Tipul proiectului controlează câmpurile și clauzele potrivite pentru ședințe foto sau evenimente.", details: ["Pentru ședințe foto sunt disponibile durata, fotografiile incluse și prețul fotografiei extra.", "Termenele de predare și datele calculate sunt afișate direct în formular și în anexă."] },
];

export function readUpdatesState() {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(window.localStorage.getItem(UPDATES_STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
