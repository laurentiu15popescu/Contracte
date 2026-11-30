import { CURRENT_TEMPLATE_VERSION } from "../shared/templateVersion";

/* Template clauze contract și anexă.
   Format clauză:
     { id, text }                  → <p>{nr}. {text}</p>      ** = bold, <ref:id/> = referință
     { id, text, items: [...] }    → <p>...</p><ul>...</ul>
     { id, render: (ctx) => JSX }  → JSX custom, dar tot numerotat (primește {numar, data})
     { id, noNum: true, ... }      → fără numerotare individuală
   Format secțiune:
     { id, titlu, clauze: [...] }
     fara_titlu: true              → fără <h3>
     fara_numerotare: true         → secțiunea nu se include în numerotare (titlul oricum apare cu prefix? — vezi shell)
*/

export const SECTIUNI_CONTRACT_V1 = [
  {
    id: "parti",
    fara_titlu: true,
    fara_numerotare: true,
    clauze: [
      {
        id: "parti-intre",
        noNum: true,
        render: () => <h3>Între</h3>,
      },
      {
        id: "parti-furnizor",
        noNum: true,
        render: () => (
          <p>
            <strong>ALUMA S.R.L.</strong>, cu sediul în Municipiul București,
            str. Oboga, nr. 6A, etaj 3, ap. 27, sector 6, înregistrată la
            Oficiul Registrului Comerțului sub nr. J40/8061/2024, Cod Unic de
            Înregistrare 49953930, cont bancar RO31BTRLRONCRT0CR7597701 deschis
            la Banca Transilvania, reprezentată de{" "}
            <strong>Ioana-Adriana Apostol</strong> în calitate de administrator,
            denumită în continuare <strong>Furnizor</strong>,
          </p>
        ),
      },
      {
        id: "parti-si",
        noNum: true,
        render: () => <h3 className="text-center">și</h3>,
      },
      {
        id: "parti-beneficiar",
        noNum: true,
        render: ({ data }) => {
          const ph = "..............................";
          return (
            <p>
              <strong>{data.numeBeneficiar || ph}</strong>, cu sediul/domiciliul
              în <strong>{data.sediu || ph}</strong>, nr. de ordine în Registrul
              Comerțului <strong>{data.nrRegCom || ph}</strong>, CIF/CNP{" "}
              <strong>{data.cui || ph}</strong>, reprezentată de{" "}
              <strong>{data.reprezentant || ph}</strong>, cont bancar nr.{" "}
              <strong>{data.iban || ph}</strong>, deschis la banca{" "}
              <strong>{data.banca || ph}</strong>, denumită în continuare{" "}
              <strong>Beneficiar</strong>,
            </p>
          );
        },
      },
      {
        id: "parti-convenit",
        noNum: true,
        render: () => <p>au convenit următoarele:</p>,
      },
    ],
  },

  {
    id: "obiect",
    titlu: "Obiectul Contractului",
    clauze: [
      {
        id: "obiect-1",
        render: ({ numar, data }) => {
          const v = data._anyVideo;
          return (
            <p>
              <strong>{numar}.</strong> Obiectul prezentului contract îl
              constituie prestarea de servicii fotografice
              {v ? " și videografice" : ""} profesionale de către Furnizor, în
              cadrul evenimentelor și proiectelor organizate de Beneficiar,
              conform anexelor semnate de părți, în condițiile și la standardele
              agreate.
            </p>
          );
        },
      },
      {
        id: "obiect-anexe",
        text: "Pentru fiecare serviciu sau proiect comandat în baza prezentului contract, părțile vor stabili prin anexă, după caz, natura serviciilor solicitate, data sau perioada de desfășurare, locația, durata prestației, intervalul orar, componența echipei Furnizorului, livrabilele asumate, termenul de predare, formatul materialelor livrate, prețul și orice alte condiții particulare aplicabile proiectului respectiv.",
      },
      {
        id: "obiect-diligenta",
        text: "Furnizorul se obligă să presteze serviciile cu diligența, atenția și profesionalismul specifice unui profesionist din domeniu, în conformitate cu standardele uzuale ale industriei și cu cerințele rezonabile comunicate de Beneficiar pentru fiecare proiect.",
      },
      {
        id: "obiect-prevalare",
        text: "Anexele semnate de părți fac parte integrantă din prezentul contract. În cazul unor neconcordanțe între prevederile generale ale contractului și prevederile specifice cuprinse într-o anexă aferentă unui anumit proiect, prevederile anexei vor prevala exclusiv cu privire la acel proiect, în măsura în care nu derogă expres de la dispozițiile esențiale ale prezentului contract.",
      },
    ],
  },

  {
    id: "durata",
    titlu: "Durata Contractului",
    clauze: [
      {
        id: "durata-vigoare",
        render: ({ numar, data }) => (
          <p>
            <strong>{numar}.</strong> Prezentul contract intră în vigoare la
            data semnării sale de către ambele părți și{" "}
            {data.tipContract === "unic" ? (
              <>
                este valabil până la predarea integrală a materialelor și
                stingerea tuturor obligațiilor de plată ale părților, conform
                anexei.
              </>
            ) : (
              <>
                este valabil până la data de{" "}
                <strong>
                  {data.dataExpirare || "..............................."}
                </strong>{" "}
                și poate fi prelungit de comun acord prin semnarea unui act
                adițional.
              </>
            )}
          </p>
        ),
      },
      {
        id: "durata-supravietuire",
        text: "Încetarea sau expirarea prezentului contract nu va afecta executarea obligațiilor deja asumate de părți prin anexele sau comenzile confirmate anterior datei încetării, acestea urmând să se execute până la îndeplinirea integrală, cu excepția cazului în care părțile convin altfel în scris.",
      },
    ],
  },

  {
    id: "obl-furnizor",
    titlu: "Obligațiile Furnizorului",
    clauze: [
      {
        id: "of-predare-format",
        render: ({ numar, data }) => {
          const v = data._anyVideo;
          return (
            <p>
              <strong>{numar}.</strong> Furnizorul se obligă să predea
              Beneficiarului materialele rezultate din prestarea serviciilor,
              respectiv fotografii{v ? " și/sau materiale video" : ""}, în formă
              finală, editată conform celor agreate de părți, pe suport digital,
              în formatul și la rezoluția stabilite prin prezentul contract și
              prin anexele aplicabile.
            </p>
          );
        },
      },
      {
        id: "of-informare",
        text: "Furnizorul are obligația de a informa Beneficiarul de îndată ce ia cunoștință despre existența oricărei împrejurări care ar putea afecta executarea serviciilor la data, în intervalul orar sau în condițiile convenite. În cazul în care Furnizorul nu se prezintă la eveniment, refuză nejustificat executarea serviciilor sau se află în imposibilitatea de a presta serviciile și nu asigură, cu acordul prealabil al Beneficiarului, un înlocuitor cu pregătire și experiență comparabile, Beneficiarul va avea dreptul să solicite daune-interese de până la 50% din valoarea serviciilor aferente proiectului sau evenimentului afectat, fără a aduce atingere dreptului de a solicita repararea integrală a prejudiciului dovedit, în condițiile legii, în măsura în care acesta depășește cuantumul menționat.",
      },
      {
        id: "of-termen",
        text: "Furnizorul se obligă să predea imaginile finale în termenul agreat de comun acord de părți, termen care va fi specificat în anexele contractului, în funcție de particularitățile fiecărui proiect. Termenele de livrare vor fi considerate esențiale, având în vedere utilitatea comercială și de comunicare a materialelor pentru Beneficiar.",
      },
      {
        id: "of-penalitati",
        text: "În cazul întârzierii livrării materialelor finale cu mai mult de **5 zile lucrătoare** față de termenul convenit, Beneficiarul va avea dreptul să solicite penalități de întârziere în cuantum de **0,1%** din valoarea serviciilor aferente livrării întârziate pentru fiecare zi de întârziere, fără ca valoarea totală a acestor penalități să poată depăși **15%** din valoarea respectivelor servicii.",
      },
      {
        id: "of-echipament",
        render: ({ numar, data }) => {
          const v = data._anyVideo;
          return (
            <p>
              <strong>{numar}.</strong> Furnizorul va utiliza numai echipament
              fotografic{v ? " și videografic" : ""} de calitate profesională,
              adecvat naturii serviciilor contractate, și se obligă să asigure
              personal calificat și suficient pentru executarea serviciilor în
              condițiile și la standardele convenite cu Beneficiarul.
            </p>
          );
        },
      },
      {
        id: "of-program",
        text: "Furnizorul se obligă să respecte programul, locația, cerințele organizatorice și instrucțiunile rezonabile comunicate de Beneficiar sau de reprezentanții desemnați ai acestuia pe durata desfășurării evenimentului, în măsura în care acestea nu contravin obiectului contractului și uzanțelor profesionale aplicabile.",
      },
      {
        id: "of-pastrare",
        text: "Furnizorul are obligația de a păstra imaginile în formă finală, pe suport digital la rezoluție mare, timp de **30 de zile calendaristice** de la data predării acestora către Beneficiar. După expirarea acestui termen, Furnizorul nu mai răspunde pentru indisponibilitatea, pierderea sau distrugerea materialelor, Beneficiarul având obligația de a-și constitui propria arhivă în interiorul termenului menționat.",
      },
      {
        id: "of-remediere",
        text: "În cazul în care materialele livrate prezintă erori tehnice evidente, sunt incomplete față de cele asumate sau nu corespund în mod substanțial cerințelor convenite, Furnizorul va avea obligația de a remedia neconformitățile într-un termen rezonabil comunicat de Beneficiar, fără costuri suplimentare pentru acesta.",
      },
    ],
  },

  {
    id: "obl-beneficiar",
    titlu: "Obligațiile Beneficiarului",
    pageBreakBefore: true,
    clauze: [
      {
        id: "ob-acces",
        text: "Beneficiarul se obligă să asigure, în măsura în care acest lucru depinde de el, accesul Furnizorului la locația de desfășurare a serviciilor și să pună la dispoziția acestuia informațiile și coordonatele necesare pentru executarea în condiții corespunzătoare a obligațiilor contractuale.",
      },
      {
        id: "ob-plata",
        text: "Beneficiarul se obligă să efectueze plata în condițiile și la termenele stabilite prin anexele aplicabile fiecărui proiect. Livrarea materialelor finale pe suport digital este condiționată de achitarea integrală a contravalorii serviciilor.",
      },
      {
        id: "ob-anulare",
        text: "În considerarea faptului că Furnizorul rezervă data și blochează disponibilitatea în calendarul profesional pentru prestarea serviciilor, condițiile de plată și anulare sunt stabilite prin fiecare anexă în parte, în una dintre următoarele modalități:",
        items: [
          "**Varianta cu avans** — Beneficiarul achită un avans procentual din valoarea serviciilor profesionale (fără cheltuieli logistice), în termenul prevăzut în anexă, drept condiție a rezervării ferme a datei. Suma achitată cu titlu de avans are natura unei arvune confirmatorii și **nu se restituie** în cazul în care Beneficiarul renunță la servicii, anulează sau solicită reprogramarea, cu excepția intervenirii unui caz de forță majoră. Diferența rămasă se achită pe baza facturii fiscale emise de Furnizor după prestarea serviciilor în ziua desfășurării proiectului;",
          "**Varianta fără avans** — Plata integrală se face pe baza facturii emise de Furnizor după prestarea serviciilor, în termenul prevăzut în anexă. În cazul în care Beneficiarul renunță la servicii, anulează sau împiedică desfășurarea proiectului din motive ce nu țin de culpa Furnizorului, **indiferent de momentul notificării**, Furnizorul este îndreptățit să factureze o despăgubire forfetară (clauză penală) în cuantum de **25% din valoarea serviciilor profesionale** contractate prin anexa respectivă.",
        ],
      },
      {
        id: "ob-intarziere",
        text: "În cazul întârzierii plății cu mai mult de **5 zile calendaristice** față de termenul convenit, Furnizorul va avea dreptul să solicite **penalități de întârziere în cuantum de 0,1%** din valoarea neachitată pentru fiecare zi de întârziere, fără ca valoarea totală a acestor penalități să poată depăși **15%** din suma datorată.",
      },
    ],
  },

  {
    id: "ip",
    titlu: "Drepturile de proprietate intelectuală",
    clauze: [
      {
        id: "ip-titular",
        text: "Furnizorul este titularul drepturilor de autor asupra tuturor materialelor vizuale realizate în cadrul proiectului (fotografii, video sau alte creații), inclusiv cele realizate de colaboratori sau subcontractori implicați în executarea serviciilor.",
      },
      {
        id: "licenta-utilizare",
        text: "Prin prezentul contract, Furnizorul acordă Beneficiarului o licență de utilizare neexclusivă, cu titlu oneros, valabilă pe durată nelimitată și pentru teritoriul nelimitat, asupra materialelor livrate, în scopuri de promovare, marketing, comunicare publică, publicitate, prezentare comercială și arhivare internă, în legătură cu activitatea, produsele, serviciile, campaniile și brandurile Beneficiarului, în orice mediu și pe orice suport, inclusiv digital, tipărit, audiovizual, online, social media, outdoor sau în materiale destinate partenerilor comerciali ai Beneficiarului.",
      },
      {
        id: "ip-utilizare",
        text: "Beneficiarul va avea dreptul de a utiliza, reproduce, publica, distribui și adapta materialele livrate în măsura necesară scopurilor prevăzute la <ref:licenta-utilizare/>, inclusiv prin redimensionare, decupare, integrare în machete grafice, adaptare de format, montaj sau alte intervenții tehnice rezonabile necesare pentru exploatarea acestora, cu condiția de a nu denatura în mod vădit caracterul ori mesajul esențial al materialelor. Beneficiarul nu va putea cesiona către terți, cu titlu autonom, drepturile dobândite asupra materialelor, în afara cazurilor necesare executării activităților sale prin agenți, contractori, parteneri, tipografii, furnizori de servicii media sau alți colaboratori implicați în promovarea sau exploatarea legitimă a materialelor pentru Beneficiar.",
      },
      {
        id: "ip-portofoliu",
        text: "Furnizorul va putea utiliza materialele realizate în scop de portofoliu și promovare proprie numai în măsura în care o asemenea utilizare nu aduce atingere imaginii, intereselor comerciale, confidențialității sau instrucțiunilor exprese comunicate în scris de către Beneficiar. La solicitarea scrisă a Beneficiarului, Furnizorul se obligă să se abțină de la publicarea ori utilizarea anumitor materiale sau categorii de materiale indicate în mod expres de Beneficiar.",
      },
      {
        id: "ip-cesiune",
        text: "În cazul în care Beneficiarul solicită cesiunea exclusivă, totală sau parțială, a drepturilor patrimoniale de autor asupra materialelor realizate, o asemenea cesiune va face obiectul unui acord separat, încheiat în formă scrisă, și al unei remunerații distincte, negociate de părți.",
      },
      {
        id: "ip-garantie",
        text: "Furnizorul garantează că deține toate drepturile, autorizațiile și acordurile necesare pentru a acorda Beneficiarului drepturile de utilizare prevăzute în prezentul contract, inclusiv în situația în care la realizarea materialelor au participat colaboratori, subcontractori sau alți terți, și va despăgubi Beneficiarul pentru orice prejudiciu rezultat din încălcarea acestei garanții.",
      },
    ],
  },

  {
    id: "fm",
    titlu: "Forță majoră",
    clauze: [
      {
        id: "fm-1",
        text: "Forța majoră, astfel cum este definită la art. 1.351 alin. (2) din Codul civil, respectiv orice eveniment extern, imprevizibil, absolut invincibil și inevitabil, apără de răspundere partea care o invocă. Sunt asimilate forței majore, în condițiile mai sus menționate, pandemiile, restricțiile dispuse de autorități, dezastrele naturale și actele autorităților publice care fac imposibilă executarea contractului. Intervenirea cazului de forță majoră se va comunica în scris celeilalte părți, în termen de **3 zile calendaristice** de la producerea acesteia, sub sancțiunea decăderii din dreptul de a o invoca.",
      },
      {
        id: "fm-2",
        text: "În cazul în care evenimentul de forță majoră se prelungește pentru o perioadă mai mare de **15 zile calendaristice** și executarea contractului devine imposibilă sau lipsită de utilitate pentru una dintre părți, oricare dintre părți va avea dreptul de a înceta contractul prin notificare scrisă, fără plata de despăgubiri.",
      },
    ],
  },

  {
    id: "incetare",
    titlu: "Încetarea Contractului",
    clauze: [
      {
        id: "inc-expirare",
        text: "Prezentul contract încetează de drept la expirarea duratei pentru care a fost încheiat, dacă părțile nu convin prelungirea sa prin act adițional.",
      },
      {
        id: "inc-acord",
        text: "Prezentul contract poate înceta oricând prin acordul scris al părților.",
      },
      {
        id: "denuntare-unilaterala",
        text: "Oricare dintre părți poate denunța unilateral prezentul contract, prin notificare scrisă transmisă celeilalte părți cu cel puțin **15 zile calendaristice** înainte de data încetării, fără ca o asemenea denunțare să afecteze executarea obligațiilor deja asumate prin anexele, comenzile sau proiectele aflate în curs de derulare, dacă părțile nu convin altfel în scris.",
      },
      {
        id: "inc-reziliere",
        text: "În cazul în care una dintre părți nu își execută sau își execută în mod necorespunzător obligațiile asumate prin prezentul contract, cealaltă parte va putea transmite o notificare scrisă prin care va solicita remedierea neexecutării într-un termen de **5 zile lucrătoare** de la primirea notificării. În cazul în care neexecutarea nu este remediată în termenul acordat, partea diligentă va avea dreptul de a rezilia contractul, de plin drept, fără intervenția instanței și fără îndeplinirea altor formalități, prin simpla transmitere a unei notificări scrise.",
      },
      {
        id: "inc-supravietuire",
        text: "Încetarea prezentului contract, indiferent de cauza acesteia, nu va aduce atingere drepturilor și obligațiilor scadente anterior datei încetării și nici prevederilor care, prin natura lor, sunt destinate să producă efecte și după încetarea raporturilor contractuale, inclusiv cele referitoare la plată, răspundere, proprietate intelectuală, confidențialitate și soluționarea litigiilor.",
      },
    ],
  },

  {
    id: "confid",
    titlu: "Confidențialitate",
    clauze: [
      {
        id: "cf-1",
        text: "Părțile se obligă să păstreze confidențialitatea tuturor informațiilor de natură comercială, tehnică sau organizatorică de care iau cunoștință în executarea prezentului contract, inclusiv, dar fără a se limita la, strategii de marketing, planuri de eveniment, concepte creative, liste de clienți, condiții comerciale și orice alte informații care nu sunt publice.",
      },
      {
        id: "cf-2",
        text: "Furnizorul se obligă să nu divulge, să nu utilizeze și să nu pună la dispoziția unor terți informațiile confidențiale ale Beneficiarului, decât în măsura strict necesară pentru executarea prezentului contract.",
      },
      {
        id: "cf-3",
        text: "Obligația de confidențialitate nu se aplică informațiilor care: a) sunt sau devin publice fără culpa părții care le divulgă; b) au fost legal obținute dintr-o altă sursă decât cealaltă parte; c) trebuie divulgate în baza unei obligații legale sau a unei dispoziții a unei autorități competente.",
      },
      {
        id: "cf-4",
        text: "Obligațiile de confidențialitate prevăzute în prezentul articol rămân valabile pentru o perioadă de **3 ani** de la încetarea contractului, indiferent de cauza încetării acestuia.",
      },
      {
        id: "cf-5",
        text: "Furnizorul se obligă să se asigure că orice colaboratori sau subcontractori implicați în executarea serviciilor respectă obligații de confidențialitate cel puțin echivalente cu cele prevăzute în prezentul contract.",
      },
    ],
  },

  {
    id: "gdpr",
    titlu: "Protecția datelor cu caracter personal",
    clauze: [
      {
        id: "g-1",
        text: "Părțile se obligă să respecte prevederile legislației aplicabile în materia protecției datelor cu caracter personal, inclusiv ale Regulamentului (UE) 2016/679 privind protecția persoanelor fizice în ceea ce privește prelucrarea datelor cu caracter personal (GDPR).",
      },
      {
        id: "g-2",
        text: "În măsura în care, în executarea prezentului contract, Furnizorul prelucrează date cu caracter personal în numele Beneficiarului, acesta va acționa exclusiv pe baza instrucțiunilor documentate ale Beneficiarului și numai în scopul executării obligațiilor contractuale.",
      },
      {
        id: "g-3",
        text: "Furnizorul se obligă să implementeze măsuri tehnice și organizatorice adecvate pentru protejarea datelor cu caracter personal împotriva accesului neautorizat, pierderii, distrugerii sau divulgării neautorizate.",
      },
      {
        id: "g-4",
        text: "Furnizorul se obligă să asigure că persoanele autorizate să prelucreze datele cu caracter personal s-au angajat să respecte confidențialitatea sau au o obligație legală corespunzătoare de confidențialitate.",
      },
      {
        id: "g-5",
        text: "În cazul în care Furnizorul constată o încălcare a securității datelor cu caracter personal, acesta va notifica Beneficiarul fără întârzieri nejustificate, furnizând toate informațiile relevante necesare pentru evaluarea și gestionarea incidentului.",
      },
      {
        id: "g-6",
        text: "Furnizorul nu va transfera și nu va permite accesul terților la datele cu caracter personal prelucrate în baza prezentului contract fără acordul prealabil, scris, al Beneficiarului, cu excepția cazurilor prevăzute de lege.",
      },
      {
        id: "g-7",
        text: "La încetarea prezentului contract, Furnizorul va șterge sau va returna Beneficiarului, la solicitarea acestuia, toate datele cu caracter personal prelucrate în baza contractului, cu excepția cazurilor în care păstrarea acestora este impusă de lege.",
      },
      {
        id: "g-8",
        text: "Beneficiarul își asumă întreaga responsabilitate legală de a obține acordul prealabil, expres și neechivoc al invitaților și participanților la eveniment pentru a fi fotografiați și/sau filmați de către Furnizor, în conformitate cu prevederile Regulamentului (UE) 2016/679 (GDPR), precum și acordul acestora pentru utilizarea ulterioară a materialelor rezultate, inclusiv în portofoliul de promovare al Furnizorului, exonerând Furnizorul de orice răspundere decurgând din lipsa, nevaliditatea sau retragerea unor astfel de acorduri.",
      },
    ],
  },

  {
    id: "finale",
    titlu: "Clauze finale",
    fara_numerotare_clauze: true,
    clauze: [
      {
        id: "fin-cesiune",
        noNum: true,
        text: "Niciuna dintre părți nu poate cesiona, total sau parțial, drepturile și obligațiile decurgând din prezentul contract către terți fără acordul prealabil, scris și expres al celeilalte părți, cu excepția cesiunii efectuate în cadrul unei reorganizări corporative (fuziune, divizare, transfer de afaceri) a părții cedente, situație în care cesiunea operează cu simpla notificare scrisă transmisă celeilalte părți.",
      },
      {
        id: "fin-prevalenta",
        noNum: true,
        text: "Prezentul contract se completează cu anexele încheiate între părți pentru fiecare proiect sau eveniment în parte. În caz de divergență sau neconcordanță între prevederile prezentului contract-cadru și dispozițiile specifice ale unei anexe, prevederile anexei vor prevala.",
      },
      {
        id: "fin-lege",
        noNum: true,
        text: "Prezentul contract este guvernat de legea română. Orice neînțelegere se va soluționa pe cale amiabilă. În caz de eșec al concilierii, competența de soluționare a litigiului aparține instanțelor judecătorești din Municipiul București.",
      },
      {
        id: "fin-incheiat",
        noNum: true,
        render: ({ data }) => (
          <p>
            Prezentul contract a fost încheiat astăzi,{" "}
            <strong>{data._dataCurenta}</strong>, în 2 exemplare, câte unul
            pentru fiecare parte.
          </p>
        ),
      },
    ],
  },
];

// Componentă Ref folosită inline în render-uri (export pentru template)
export function Ref({ to, idMap }) {
  return <>art. {idMap?.[to] || "?"}</>;
}

// Anexă — clauze de bază (numerotare 1..N globală în secțiunea unică)
export const SECTIUNI_ANEXA_V1 = [
  {
    id: "anexa",
    fara_titlu: true,
    clauze: [
      {
        id: "ax-obiect",
        render: ({ numar, data }) => {
          const v = data._event?.includeVideo;
          return (
            <p>
              <strong>{numar}.</strong> Obiectul prezentei anexe, semnată la
              data de <strong>{data._dataCurenta}</strong>, îl constituie
              prestarea de servicii fotografice{v ? " și videografice" : ""}{" "}
              profesionale de către Furnizor, contra cost, în favoarea
              Beneficiarului.
            </p>
          );
        },
      },
      {
        id: "ax-eveniment",
        render: ({ numar, data }) => {
          const ph = "..............................";
          const obsLoc = String(data._event?.observatiiLocatie || "").trim();
          const locatieText = data._event?.locatie
            ? `${data._event.locatie}${obsLoc ? ` (${obsLoc})` : ""}`
            : (obsLoc || ph);
          const isSedinta = (data._event?.tip || "").toLowerCase().includes("foto") || data._event?.tip === "sedinta-foto";
          const prefixCadru = isSedinta ? "ședinței foto" : "evenimentului";
          return (
            <p>
              <strong>{numar}.</strong> Serviciile vor fi prestate în cadrul{" "}
              {prefixCadru} <strong>{data._event?.scop || ph}</strong> ce se
              desfășoară la data de{" "}
              <strong>{data._event?.dataEveniment || ph}</strong>, în{" "}
              <strong>{locatieText}</strong>.
            </p>
          );
        },
      },
      {
        id: "ax-durata-specific",
        render: ({ numar, data }) => {
          const isSedinta = (data._event?.tip || "").toLowerCase().includes("foto") || data._event?.tip === "sedinta-foto";
          const ore = String(data._event?.durataOre || "").trim();
          const tarif = String(data._event?.tarifOrarModificari || "").trim();
          const moneda = data._budget?.moneda === "EUR" ? "EUR" : (data._event?.monedaTarifOrar || "LEI");
          const tarifText = tarif ? `${tarif} ${moneda}/oră` : "conform tarifului orar al Furnizorului";

          if (isSedinta) {
            return (
              <p>
                <strong>{numar}.</strong> Ședința foto se va desfășura pe o durată
                {ore ? <> de <strong>{ore} ore</strong></> : " agreată de părți"}. În cazul în care durata ședinței foto se prelungește din motive ce țin de Beneficiar ori la solicitarea acestuia, timpul suplimentar va fi facturat separat pe bază de cost orar (la tariful de <strong>{tarifText}</strong>), indiferent de numărul de fotografii finale selectate.
              </p>
            );
          } else {
            return (
              <p>
                <strong>{numar}.</strong> Furnizorul va asigura prezența la eveniment
                {ore ? <> pentru o durată de <strong>{ore} ore</strong></> : " pe întreaga durată stabilită de comun acord"}. Depășirea duratei convenite, la cererea Beneficiarului, se va tarifa suplimentar la tariful de <strong>{tarifText}</strong>. Prestarea serviciilor constă în realizarea de fotografii de documentare a evenimentului, surprinderea atmosferei generale, a momentelor cheie și a oricăror particularități sau puncte de interes indicate de Beneficiar.
              </p>
            );
          }
        },
      },
      {
        id: "ax-poze-incluse",
        render: ({ numar, data }) => {
          const isSedinta = (data._event?.tip || "").toLowerCase().includes("foto") || data._event?.tip === "sedinta-foto";
          if (!isSedinta) return null; // Clauza este specifică doar ședințelor foto

          const nrPoze = String(data._event?.nrPozeIncluse || "").trim();
          const pretExtra = String(data._event?.pretPozaExtra || "").trim();
          const moneda = data._budget?.moneda === "EUR" ? "EUR" : "LEI";
          const extraText = pretExtra
            ? `la prețul de ${pretExtra} ${moneda}/fotografie`
            : "conform ofertei Furnizorului";

          return (
            <p>
              <strong>{numar}.</strong> Pachetul contractat include un număr de{" "}
              <strong>{nrPoze || "......"} fotografii finale</strong>, editate profesional la rezoluție mare. În cazul în care Beneficiarul dorește selectarea și editarea unui număr de fotografii ce depășește pachetul inclus, cadrele suplimentare vor fi facturate separat, <strong>{extraText}</strong>.
            </p>
          );
        },
      },
      {
        id: "ax-predare",
        render: ({ numar, data }) => {
          const ph = "..............................";
          const v = data._event?.includeVideo;
          const isSedinta = (data._event?.tip || "").toLowerCase().includes("foto") || data._event?.tip === "sedinta-foto";

          if (isSedinta) {
            const dataGalerie = data._event?.dataPredare || ph;
            const dataLimitaSelectie = data._event?.dataLimitaSelectie || ph;
            const dataLivrareFinala = data._event?.dataLivrareFinala || ph;

            return (
              <>
                <p>
                  <strong>{numar}.</strong> Predarea materialelor în cadrul ședinței foto se desfășoară în următoarele etape:
                </p>
                <ul>
                  <li>
                    <strong>a)</strong> Furnizorul pune la dispoziția Beneficiarului galeria foto pentru selecție până la data de <strong>{dataGalerie}</strong>;
                  </li>
                  <li>
                    <strong>b)</strong> Beneficiarul are obligația de a efectua și comunica selecția fotografiilor dorite până cel târziu la data de <strong>{dataLimitaSelectie}</strong> (în termen de maximum 30 de zile calendaristice de la data prevăzută la lit. a). În cazul în care Beneficiarul nu transmite selecția în interiorul acestui termen, proiectul se consideră finalizat de plin drept, serviciile Furnizorului se consideră integral și corespunzător prestate prin punerea la dispoziție a materialului brut, Beneficiarul este decăzut din dreptul de a mai solicita editarea fotografiilor, iar contravaloarea serviciilor rămâne integral datorată Furnizorului, fără drept de restituire;
                  </li>
                  <li>
                    <strong>c)</strong> Furnizorul editează și livrează materialul final în termen de <strong>10 zile lucrătoare</strong> de la data primirii selecției complete din partea Beneficiarului, dar nu mai târziu de data de <strong>{dataLivrareFinala}</strong> (raportat la respectarea de către Beneficiar a termenului limită de la lit. b), condiționat de achitarea integrală a facturilor emise conform clauzelor de plată.
                  </li>
                </ul>
              </>
            );
          }

          return (
            <p>
              <strong>{numar}.</strong> Furnizorul se obligă să predea
              Beneficiarului imaginile{v ? " și materialele video" : ""} în
              forma finală pe suport digital la rezoluție mare, până la data de{" "}
              <strong>{data._event?.dataPredare || ph}</strong>, condiționat de
              achitarea integrală a contravalorii serviciilor conform clauzelor
              de plată.
            </p>
          );
        },
      },
      {
        id: "ax-pastrare",
        render: ({ numar, data }) => {
          const v = data._event?.includeVideo;
          return (
            <p>
              <strong>{numar}.</strong> Furnizorul are obligația de a păstra
              imaginile{v ? " și materialele video" : ""} în forma finală pe
              suport digital la rezoluție mare, timp de{" "}
              <strong>30 de zile calendaristice</strong> de la data predării către
              Beneficiar. După expirarea acestui termen, Furnizorul nu mai
              răspunde pentru indisponibilitatea, pierderea sau distrugerea
              materialelor, Beneficiarul având obligația de a-și constitui
              propria arhivă în interiorul termenului menționat.
            </p>
          );
        },
      },
      {
        id: "ax-feedback",
        render: ({ numar, data }) => {
          const tarif = String(data._event?.tarifOrarModificari || "").trim();
          const moneda = data._budget?.moneda === "EUR" ? "EUR" : (data._event?.monedaTarifOrar || "LEI");
          return (
            <p>
              <strong>{numar}.</strong> Beneficiarul are la dispoziție un termen
              de <strong>7 zile calendaristice</strong> de la data transmiterii
              materialului final de către Furnizor pentru a confirma acceptarea
              acestuia ori pentru a comunica eventuale observații sau solicitări
              de modificare. În cazul în care, la expirarea acestui termen,
              Beneficiarul nu transmite niciun răspuns, materialul se consideră
              acceptat tacit în forma livrată. Materialul final poate fi
              modificat <strong>o singură dată</strong> fără costuri
              suplimentare, în limita cerințelor agreate inițial; orice
              solicitări suplimentare sau ulterioare de modificare vor fi
              tarifate separat,{" "}
              {tarif ? (
                <>
                  la tariful de{" "}
                  <strong>
                    {tarif} {moneda}/oră
                  </strong>
                </>
              ) : (
                <>
                  pe bază de <strong>cost orar</strong>, conform tarifului
                  comunicat de Furnizor
                </>
              )}
              .
            </p>
          );
        },
      },
      {
        id: "ax-valoare",
        render: ({ numar, data }) => {
          const v = data._event?.includeVideo;
          const moneda = data._budget?.moneda === "EUR" ? "EUR" : "LEI";
          return (
            <p>
              <strong>{numar}.</strong> Valoarea totală a serviciilor este de{" "}
              <strong>{data._budget?.valoareServicii || "......"} {moneda}</strong>,
              ce presupune valoarea serviciilor profesionale prestate în
              locație, prelucrarea digitală de baza a imaginilor
              {v ? " și a materialelor video" : ""} și costurile privind
              echipamentele.
            </p>
          );
        },
      },
      {
        id: "ax-cheltuieli",
        render: ({ numar, data }) => {
          const b = data._budget || {};
          const moneda = b.moneda === "EUR" ? "EUR" : "LEI";
          const total =
            (Number(b.transport) || 0) +
            (Number(b.diurna) || 0) +
            (Number(b.cazare) || 0) +
            (Number(b.alteCheltuieli) || 0);
          if (!total) return null;
          return (
            <>
              <p>
                <strong>{numar}.</strong> Următoarele cheltuieli vor fi
                suportate direct de către Beneficiar, sau, după caz, vor fi
                rambursate de către Beneficiar Furnizorului, considerându-se
                efectuate în numele și pentru Beneficiar:
              </p>
              <ul>
                {Number(b.transport) > 0 && (
                  <li>
                    cheltuieli de transport până la suma de{" "}
                    <strong>{b.transport} {moneda}</strong>;
                  </li>
                )}
                {Number(b.diurna) > 0 && (
                  <li>
                    diurna <strong>{b.diurna} {moneda}</strong>;
                  </li>
                )}
                {Number(b.cazare) > 0 && (
                  <li>
                    cheltuieli pentru cazare până la suma de{" "}
                    <strong>{b.cazare} {moneda}</strong>;
                  </li>
                )}
                {Number(b.alteCheltuieli) > 0 && (
                  <li>
                    alte cheltuieli precum:{" "}
                    <strong>{b.alteCheltuieli} {moneda}</strong>.
                  </li>
                )}
              </ul>
            </>
          );
        },
      },
      {
        id: "ax-observatii",
        render: ({ data }) =>
          data._event?.observatii ? (
            <p>
              <strong>Observații / Condiții particulare:</strong>{" "}
              {data._event.observatii}
            </p>
          ) : null,
        noNum: true,
      },
      {
        id: "ax-plata",
        render: ({ numar, data }) => {
          const b = data._budget || {};
          const isEur = b.moneda === "EUR";
          const moneda = isEur ? "EUR" : "LEI";
          const zile = data._event?.zileIncasare || "10";
          const mentiuneCurs = isEur
            ? " (plata se va face în lei, la cursul de schimb oficial al BNR valabil în ziua emiterii facturii)"
            : "";

          const areAvans = b.tipPlata === "avans" || b.tipPlata === undefined || b.tipPlata === null; // default avans
          const valServicii = Number(b.valoareServicii) || 0;
          const procentAvans = Number(b.procentAvans) || (b.procentAvans === "0" ? 0 : 30);
          const sumaAvans = b.sumaAvans !== undefined && b.sumaAvans !== ""
            ? Number(b.sumaAvans)
            : Math.round((valServicii * procentAvans) / 100);

          const totalGeneral = (Number(b.valoareServicii) || 0) +
            (Number(b.transport) || 0) +
            (Number(b.diurna) || 0) +
            (Number(b.cazare) || 0) +
            (Number(b.alteCheltuieli) || 0);

          const sumaRest = Math.max(0, totalGeneral - sumaAvans);

          if (areAvans && sumaAvans > 0) {
            return (
              <>
                <p>
                  <strong>{numar}.</strong> Condițiile de plată, rezervare și anulare pentru prezentul proiect sunt stabilite prin derogare și cu prioritate față de orice alte termene generale din contractul-cadru, după cum urmează:
                </p>
                <ul>
                  <li>
                    <strong>a)</strong> Pentru rezervarea fermă a datei de desfășurare a proiectului/evenimentului, Beneficiarul achită un avans de <strong>{procentAvans}%</strong> calculat exclusiv din valoarea serviciilor profesionale (fără cheltuieli logistice), respectiv suma de <strong>{sumaAvans} {moneda}</strong>{mentiuneCurs}, în termen de <strong>3 zile calendaristice</strong> de la data semnării contractului și a prezentei anexe. Rezervarea datei în calendarul Furnizorului este confirmată și garantată doar după achitarea integrală a acestui avans;
                  </li>
                  <li>
                    <strong>b)</strong> Diferența rămasă de plată din valoarea totală a serviciilor și cheltuielilor logistice, în cuantum de <strong>{sumaRest} {moneda}</strong>{mentiuneCurs}, se achită pe baza facturii fiscale emise de Furnizor după prestarea serviciilor în ziua desfășurării proiectului, în termen de <strong>{zile} zile calendaristice</strong> de la data primirii facturii, în contul indicat de Furnizor. Livrarea materialelor finale editate pe suport digital este condiționată de achitarea integrală a tuturor facturilor emise de către Furnizor;
                  </li>
                  <li>
                    <strong>c)</strong> Suma achitată cu titlu de avans are natura unei despăgubiri forfetare / arvune confirmatorii pentru blocarea datei și <strong>nu se restituie</strong> în situația în care Beneficiarul renunță la servicii, anulează sau solicită reprogramarea evenimentului, cu excepția cazului de forță majoră dovedit în condițiile legii.
                  </li>
                </ul>
              </>
            );
          }

          // Varianta FĂRĂ AVANS (plată integrală după proiect + 25% penalitate la anulare)
          return (
            <>
              <p>
                <strong>{numar}.</strong> Condițiile de plată și anulare pentru prezentul proiect sunt stabilite prin derogare și cu prioritate față de orice alte termene generale din contractul-cadru, după cum urmează:
              </p>
              <ul>
                <li>
                  <strong>a)</strong> Nu se percepe avans la semnarea contractului. Valoarea totală a serviciilor și cheltuielilor se achită pe baza facturii fiscale emise de către Furnizor după prestarea serviciilor în ziua desfășurării proiectului, în termen de <strong>{zile} zile calendaristice</strong> de la data primirii facturii, în contul indicat de Furnizor{mentiuneCurs}. Livrarea materialelor finale editate pe suport digital este condiționată de achitarea integrală a facturii emise;
                </li>
                <li>
                  <strong>b)</strong> În considerarea blocării disponibilității în calendarul Furnizorului, în cazul în care Beneficiarul renunță la servicii, anulează evenimentul/proiectul ori împiedică prestarea serviciilor din motive ce nu țin de culpa Furnizorului, indiferent de momentul notificării anulării, Furnizorul este îndreptățit să factureze și să perceapă o despăgubire forfetară (clauză penală) în cuantum de <strong>25% din valoarea serviciilor profesionale contractate</strong> (respectiv <strong>{Math.round(valServicii * 0.25)} {moneda}</strong>{mentiuneCurs}).
                </li>
              </ul>
            </>
          );
        },
      },
    ],
  },
];

const CLAUZA_REPROGRAMARE_SEDINTA = {
  id: "ax-reprogramare",
  render: ({ numar, data }) => {
    const isSedinta =
      (data._event?.tip || "").toLowerCase().includes("foto") ||
      data._event?.tip === "sedinta-foto";
    if (!isSedinta) return null;

    return (
      <p>
        <strong>{numar}.</strong> În cazul apariției unor împrejurări
        obiective, neprevăzute și justificate, care împiedică desfășurarea
        ședinței foto la data stabilită, părțile pot conveni reprogramarea
        acesteia o singură dată în total. Noua dată se stabilește de comun
        acord, în funcție de disponibilitatea ambelor părți, și se confirmă în
        scris, inclusiv prin e-mail sau mesaj.
      </p>
    );
  },
};

export const SECTIUNI_CONTRACT_V2 = SECTIUNI_CONTRACT_V1;
export const SECTIUNI_ANEXA_V2 = SECTIUNI_ANEXA_V1.map((section) => {
  if (section.id !== "anexa") return section;
  const clauze = [...section.clauze];
  const indexEveniment = clauze.findIndex((clauza) => clauza.id === "ax-eveniment");
  clauze.splice(indexEveniment + 1, 0, CLAUZA_REPROGRAMARE_SEDINTA);
  return { ...section, clauze };
});

const renderPlataAnexaV3 = ({ numar, data }) => {
  const b = data._budget || {};
  const isEur = b.moneda === "EUR";
  const moneda = isEur ? "EUR" : "LEI";
  const zile = data._event?.zileIncasare || "10";
  const mentiuneCurs = isEur
    ? " (plata se va face în lei, la cursul de schimb oficial al BNR valabil în ziua emiterii facturii)"
    : "";
  const areAvans = b.tipPlata === "avans" || b.tipPlata === undefined || b.tipPlata === null;
  const valServicii = Number(b.valoareServicii) || 0;
  const procentAvans = Number(b.procentAvans) || (b.procentAvans === "0" ? 0 : 30);
  const sumaAvans = b.sumaAvans !== undefined && b.sumaAvans !== ""
    ? Number(b.sumaAvans)
    : Math.round((valServicii * procentAvans) / 100);
  const totalGeneral = valServicii +
    (Number(b.transport) || 0) +
    (Number(b.diurna) || 0) +
    (Number(b.cazare) || 0) +
    (Number(b.alteCheltuieli) || 0);
  const sumaRest = Math.max(0, totalGeneral - sumaAvans);

  if (areAvans && sumaAvans > 0) {
    return (
      <>
        <p>
          <strong>{numar}.</strong> Condițiile de plată, rezervare și anulare pentru prezentul proiect sunt stabilite prin derogare și cu prioritate față de orice alte termene generale din contractul-cadru, după cum urmează:
        </p>
        <ul>
          <li>
            <strong>a)</strong> Pentru rezervarea fermă a datei de desfășurare a proiectului/evenimentului, Beneficiarul achită un avans de <strong>{procentAvans}%</strong> calculat exclusiv din valoarea serviciilor profesionale (fără cheltuieli logistice), respectiv suma de <strong>{sumaAvans} {moneda}</strong>{mentiuneCurs}, în termen de <strong>3 zile calendaristice</strong> de la data semnării contractului și a prezentei anexe. Avansul se impută asupra prețului total al serviciilor, iar rezervarea datei în calendarul Furnizorului este confirmată și garantată numai după achitarea acestuia;
          </li>
          <li>
            <strong>b)</strong> Diferența rămasă de plată din valoarea totală a serviciilor și cheltuielilor logistice, în cuantum de <strong>{sumaRest} {moneda}</strong>{mentiuneCurs}, se achită pe baza facturii fiscale emise de Furnizor după prestarea serviciilor în ziua desfășurării proiectului, în termen de <strong>{zile} zile calendaristice</strong> de la data primirii facturii, în contul indicat de Furnizor. Livrarea materialelor finale editate pe suport digital este condiționată de achitarea integrală a tuturor facturilor emise de către Furnizor;
          </li>
          <li>
            <strong>c)</strong> În cazul în care Beneficiarul renunță la servicii, anulează proiectul/evenimentul sau nu respectă data reprogramată, dacă este cazul, din motive imputabile acestuia, avansul poate fi reținut de Furnizor cu titlu de clauză penală pentru rezervarea și indisponibilizarea datei în calendarul profesional;
          </li>
          <li>
            <strong>d)</strong> În cazul în care Furnizorul nu poate presta serviciile din motive imputabile acestuia, Furnizorul va restitui Beneficiarului exact suma primită cu titlu de avans, fără aplicarea unui cuantum suplimentar.
          </li>
        </ul>
      </>
    );
  }

  return (
    <>
      <p>
        <strong>{numar}.</strong> Condițiile de plată și anulare pentru prezentul proiect sunt stabilite prin derogare și cu prioritate față de orice alte termene generale din contractul-cadru, după cum urmează:
      </p>
      <ul>
        <li>
          <strong>a)</strong> Nu se percepe avans la semnarea contractului. Valoarea totală a serviciilor și cheltuielilor se achită pe baza facturii fiscale emise de către Furnizor după prestarea serviciilor în ziua desfășurării proiectului, în termen de <strong>{zile} zile calendaristice</strong> de la data primirii facturii, în contul indicat de Furnizor{mentiuneCurs}. Livrarea materialelor finale editate pe suport digital este condiționată de achitarea integrală a facturii emise;
        </li>
        <li>
          <strong>b)</strong> În considerarea blocării disponibilității în calendarul Furnizorului, în cazul în care Beneficiarul renunță la servicii, anulează evenimentul/proiectul ori împiedică prestarea serviciilor din motive ce nu țin de culpa Furnizorului, indiferent de momentul notificării anulării, Furnizorul este îndreptățit să factureze și să perceapă o despăgubire forfetară (clauză penală) în cuantum de <strong>25% din valoarea serviciilor profesionale contractate</strong> (respectiv <strong>{Math.round(valServicii * 0.25)} {moneda}</strong>{mentiuneCurs}).
        </li>
      </ul>
    </>
  );
};

export const SECTIUNI_CONTRACT_V3 = SECTIUNI_CONTRACT_V2.map((section) => {
  if (section.id !== "obl-beneficiar") return section;
  return {
    ...section,
    clauze: section.clauze.map((clauza) =>
      clauza.id === "ob-anulare"
        ? {
            ...clauza,
            items: [
              "**Varianta cu avans** — Beneficiarul achită un avans pentru rezervarea datei, imputabil asupra valorii totale a serviciilor. În cazul renunțării, anulării sau nerespectării datei reprogramate din motive imputabile Beneficiarului, avansul poate fi reținut cu titlu de clauză penală, în condițiile prevăzute în anexa aplicabilă.",
              "**Varianta fără avans** — Plata integrală se face pe baza facturii emise de Furnizor după prestarea serviciilor, în termenul prevăzut în anexă. În cazul în care Beneficiarul renunță la servicii, anulează sau împiedică desfășurarea proiectului din motive ce nu țin de culpa Furnizorului, Furnizorul este îndreptățit să perceapă clauza penală stabilită prin anexa aplicabilă.",
            ],
          }
        : clauza,
    ),
  };
});

const renderPenalitatiIntarziere = ({ numar, data }) => {
  const rawCap = Number(data?.procentPlafonPenalitati);
  const plafon = Number.isFinite(rawCap) && rawCap >= 0 ? rawCap : 15;
  const plafonText = String(plafon).replace(".", ",");
  return (
    <p>
      <strong>{numar}.</strong> În cazul întârzierii plății cu mai mult de <strong>5 zile calendaristice</strong> față de termenul convenit, Furnizorul va avea dreptul să solicite <strong>penalități de întârziere în cuantum de 0,1%</strong> din valoarea neachitată pentru fiecare zi de întârziere, fără ca valoarea totală a acestor penalități să poată depăși <strong>{plafonText}%</strong> din suma datorată.
    </p>
  );
};

export const SECTIUNI_CONTRACT_V4 = SECTIUNI_CONTRACT_V3.map((section) => {
  if (section.id !== "obl-beneficiar") return section;
  return {
    ...section,
    clauze: section.clauze.map((clauza) =>
      clauza.id === "ob-intarziere" ? { ...clauza, render: renderPenalitatiIntarziere } : clauza,
    ),
  };
});

export const SECTIUNI_CONTRACT_V5 = SECTIUNI_CONTRACT_V4;

const CLAUZA_PREVALENTA_ANEXA = {
  id: "ax-prevalenta",
  render: ({ numar }) => (
    <p>
      <strong>{numar}.</strong> Prezenta anexă face parte integrantă din contractul-cadru și completează sau particularizează dispozițiile acestuia pentru proiectul ori evenimentul descris în anexă. În caz de divergență sau neconcordanță, dispozițiile specifice ale prezentei anexe prevalează exclusiv pentru proiectul sau evenimentul la care se referă, iar celelalte dispoziții ale contractului-cadru rămân aplicabile.
    </p>
  ),
};

export const SECTIUNI_ANEXA_V3 = SECTIUNI_ANEXA_V2.map((section) => {
  if (section.id !== "anexa") return section;
  return {
    ...section,
    clauze: section.clauze.map((clauza) =>
      clauza.id === "ax-plata" ? { ...clauza, render: renderPlataAnexaV3 } : clauza,
    ),
  };
});

export const SECTIUNI_ANEXA_V5 = SECTIUNI_ANEXA_V3.map((section) => {
  if (section.id !== "anexa") return section;
  const clauze = [...section.clauze];
  const indexPlata = clauze.findIndex((clauza) => clauza.id === "ax-plata");
  clauze.splice(indexPlata, 0, CLAUZA_PREVALENTA_ANEXA);
  return { ...section, clauze };
});

export const SECTIUNI_ANEXA_V6 = SECTIUNI_ANEXA_V5.map((section) => {
  if (section.id !== "anexa") return section;
  return {
    ...section,
    clauze: section.clauze.map((clauza) =>
      clauza.id === "ax-prevalenta" ? { ...clauza, fixedNum: 11 } : clauza,
    ),
  };
});

export const SECTIUNI_CONTRACT_V6 = SECTIUNI_CONTRACT_V5;

export const SECTIUNI_CONTRACT_V7 = SECTIUNI_CONTRACT_V6;
export const SECTIUNI_ANEXA_V7 = SECTIUNI_ANEXA_V6.map((section) => {
  if (section.id !== "anexa") return section;
  const clauze = section.clauze
    .filter((clauza) => clauza.id !== "ax-prevalenta")
    .map((clauza) => {
      if (clauza.id !== "ax-plata") return clauza;
      return [clauza, { ...CLAUZA_PREVALENTA_ANEXA, fixedNum: undefined }];
    })
    .flat();
  return { ...section, clauze };
});

export const SECTIUNI_CONTRACT = SECTIUNI_CONTRACT_V7;
export const SECTIUNI_ANEXA = SECTIUNI_ANEXA_V7;

export const getTemplateSections = (version) => {
  const templateVersion = Number(version) || CURRENT_TEMPLATE_VERSION;
  if (templateVersion === 1) {
    return {
      contract: SECTIUNI_CONTRACT_V1,
      anexa: SECTIUNI_ANEXA_V1,
    };
  }
  if (templateVersion === 2) {
    return {
      contract: SECTIUNI_CONTRACT_V2,
      anexa: SECTIUNI_ANEXA_V2,
    };
  }
  if (templateVersion === 3) {
    return { contract: SECTIUNI_CONTRACT_V3, anexa: SECTIUNI_ANEXA_V3 };
  }
  if (templateVersion === 4) {
    return { contract: SECTIUNI_CONTRACT_V4, anexa: SECTIUNI_ANEXA_V3 };
  }
  if (templateVersion === 5) {
    return { contract: SECTIUNI_CONTRACT_V5, anexa: SECTIUNI_ANEXA_V5 };
  }
  if (templateVersion === 6) {
    return { contract: SECTIUNI_CONTRACT_V6, anexa: SECTIUNI_ANEXA_V6 };
  }
  return { contract: SECTIUNI_CONTRACT_V7, anexa: SECTIUNI_ANEXA_V7 };
};
