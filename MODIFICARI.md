# Jurnal de Modificări și Actualizări Aplicație (CONTRACTE_APP - ALUMA S.R.L.)

> **Notă obligatorie pentru AI:** Acest fișier și documentul Word asociat `MODIFICARI_APLICATIE.docx` trebuie verificate și actualizate automat la fiecare set de modificări aduse codului, fără ca utilizatorul să fie nevoit să o ceară. Pentru a regenera documentul Word după actualizarea acestui fișier se rulează scriptul `node scripts/generateModificariDocx.mjs`.

---

## [30 Noiembrie 2026] Actualizări Anexă, Contract și Flux Proiecte

### 1. Termen de păstrare redus la 30 de zile
- **Contract principal (`of-pastrare`):** redus de la 90 de zile la **30 de zile calendaristice**.
- **Anexa (`ax-pastrare`):** redus de la 90 de zile la **30 de zile calendaristice**.

### 2. Clauză de feedback și revizuiri (`ax-feedback`)
- Termen de **7 zile calendaristice** pentru confirmarea sau infirmarea materialului final de către Beneficiar.
- **Acceptare tacită** la expirarea termenului fără răspuns.
- **O singură rundă de modificări** inclusă gratuit în limita cerințelor agreate inițial.
- Modificările suplimentare se taxează pe oră, cu selector de monedă **LEI / oră** sau **EUR / oră** și input compact în formular.

### 3. Câmp nou: Observații locație
- Câmp dedicat `observatiiLocatie` adăugat lângă *Locație* în formular.
- Păstrează sugestiile de localități curate în `localStorage` fără a le polua cu adrese sau denumiri de săli.
- În textul anexei se afișează automat: `în [Locație] ([Observații locație])`.
- Salvat și persistat în modelele din Bibliotecă (`defaultEvent`) și în exportul Excel.

### 4. Selector Tip proiect: Ședință foto vs. Eveniment
- Selector între **Ședință foto** (implicit) și **Eveniment**, cu acordare gramaticală în clauza `ax-eveniment`.
- **Clauze Eveniment:**
  - Câmp durată prezență (ore) cu taxare suplimentară pe oră la depășire.
  - Clauză expresă de documentare a evenimentului, surprindere a atmosferei și a punctelor cheie indicate de Beneficiar.
  - Termen clasic de predare.
- **Clauze Ședință foto:**
  - Durată shooting (ore) pe platou, cu clauză de taxare pe oră a depășirii timpului de lucru (independent de pozele alese).
  - Pachet de fotografii incluse + câmp opțional pentru preț/poză suplimentară.

### 5. Predare în 3 etape și Clauză juridică de decădere (Ședință foto)
- Calcul automat al celor 3 date calendaristice exacte afișate în formular și inserate în Anexă:
  - **a)** Data predare galerie brută (`dataEveniment` + `zilePredare`).
  - **b)** Data limită selecție client (`Data a` + 30 de zile calendaristice).
  - **c)** Data livrare finală (`Data b` + 10 zile lucrătoare).
- **Clauză de decădere și închidere de plin drept:** Dacă Beneficiarul nu transmite selecția în termen de 30 de zile calendaristice, proiectul se consideră finalizat de plin drept, serviciile Furnizorului sunt integral prestate prin livrarea brutului, clientul este decăzut din dreptul de a mai solicita editarea, iar plata rămâne integral datorată fără drept de restituire.

### 6. Monedă simplificată Anexă: exclusiv LEI sau EUR
- **Eliminare convertor / scraping curs BNR:** a fost eliminat apelul de adus curs valutar de pe internet și conversia automată prin multiplicare forțată a sumelor.
- **Selector de monedă pentru Anexă:** opțiuni clare `LEI` (implicit) sau `EUR`.
- **Regulă unitară de monedă:** dacă se alege `EUR`, toate elementele din anexă trec în EUR (servicii, cheltuieli de transport/cazare/diurnă, tarife orare suplimentare, preț poză suplimentară, totalul de plată).
- **Mențiune legală pentru EUR:** când se alege EUR, clauza de plată stipulează expres:
  *„Plata se va face în lei, la cursul de schimb oficial al Băncii Naționale a României (BNR) valabil în ziua emiterii facturii fiscale de către Furnizor, în termen de X zile calendaristice de la primirea facturii, în contul indicat de Furnizor.”*
- **Afișare Total Plată:** la EUR, în caseta de total este evidențiat totalul în EUR împreună cu nota: *„(plata în lei la cursul BNR din ziua emiterii facturii)”*.


### 7. Clauze de plată, avans și anulare per-Anexă (cu prioritate față de Contractul-cadru)

#### Modificări Contract-cadru
- **Clauza `ob-anulare` (Obligațiile Beneficiarului):** Înlocuită cu o formulare generică care trimite la condițiile specifice din fiecare Anexă. Prevederile Anexei prevalează față de Contract.
- **Clauza nouă `fin-prevalenta` (Clauze finale):** Adăugată explicit: *„În caz de divergență sau neconcordanță între prevederile contractului-cadru și dispozițiile specifice ale unei anexe, prevederile anexei vor prevala."*
- **Clauza `ax-predare`:** Livrarea materialelor finale este condiționată explicit de achitarea integrală a tuturor facturilor emise de Furnizor.

#### Modificări Formular Anexă și Template (App.jsx + contractTemplate.jsx)
- **Selector Condiții de Plată:** Radio cu 2 variante clare:
  - **Varianta A — Cu avans la semnare** (implicit/recomandată):
    - Câmp `Procent avans` (implicit 30%, editabil).
    - Câmp `Sumă avans` calculat automat din valoarea serviciilor (fără logistică), editabil manual.
    - Calculul se recalculează automat la schimbarea valorii serviciilor sau a procentului.
    - Avansul se achită în **3 zile** de la semnare; rezervarea datei se confirmă doar după achitare.
    - Diferența rămasă se achită pe baza facturii emise în ziua desfășurării proiectului.
    - **Avansul NU se restituie** la renunțare/anulare (arvună confirmatorie), excepție forță majoră.
  - **Varianta B — Fără avans**:
    - Plată integrală pe baza facturii emise în ziua proiectului, scadentă în 10 zile.
    - La anulare/renunțare din culpa Beneficiarului, indiferent de momentul notificării: **clauză penală forfetară de 25%** din valoarea serviciilor (suma calculată și afișată dinamic în formular).
- **Livrare condiționată:** Livrarea materialelor finale pe suport digital se face **numai după achitarea integrală** a contravalorii serviciilor.
- **Total Plată (Anexa tipărită):** Dacă există avans, se afișează suma avansului ca subcategorie a totalului.

### 8. Modificări suplimentare din sesiunea de azi
- **Formularul Anexei (`src/App.jsx`):** au fost extinse câmpurile pentru proiecte foto și evenimente, inclusiv locație, durată, fotografii incluse, tarif orar, monedă și condiții de plată.
- **Template-uri și export:** datele noi sunt reflectate în clauzele contractuale, în previzualizare și în exportul Excel (`contractTemplate.jsx`, `Anexa.jsx`, `excelExport.js`).
- **Documentație:** a fost adăugat generatorul `scripts/generateModificariDocx.mjs`, iar `MODIFICARI_APLICATIE.docx` este regenerat din jurnal.
- **Organizare proiect:** resursele locale de lucru din `.claude/` au fost reorganizate în noul director `.claude/SKILL/`.
- **Resursă publică:** a fost adăugat fișierul imagine `public/20260727_130412 (1).jpg`.

### 9. Defalcare Total Plată în Anexă
- În zona **Total plată** din `src/FluxContract/Anexa.jsx` sunt afișate distinct serviciile profesionale, transportul, diurna, cazarea și alte costuri adiționale.
- Avansul pentru rezervarea datei este afișat separat, doar când se percepe, fără să fie adăugat încă o dată la totalul anexei.

### 10. Ordinea defalcării în Total Plată
- Defalcarea cheltuielilor este afișată înaintea valorii finale **Total plată**, pentru o citire mai clară a sumelor din Anexă.

### 11. Versionarea template-urilor la emitere
- Contractele și anexele păstrează `templateVersion` la trecerea în status **trimis**, **semnat** sau **finalizat**.
- Drafturile fără versiune folosesc template-ul curent; documentele emise folosesc versiunea salvată și nu preiau modificări ulterioare.
- Documentele istorice fără câmpul nou sunt tratate ca versiunea inițială pentru compatibilitate.

### 12. Reprogramarea ședinței foto
- Pentru tipul de proiect **Ședință foto** a fost adăugată o clauză nouă privind reprogramarea o singură dată în total, în cazul unor împrejurări obiective, neprevăzute și justificate.
- Noua dată se stabilește de comun acord, în funcție de disponibilitatea ambelor părți, și se confirmă în scris, inclusiv prin e-mail sau mesaj.
- Clauza este inclusă în versiunea de template `2` și nu modifică anexele emise pe versiunea `1`.

### 13. Avans și răspunderea Furnizorului
- Pentru noile contracte, suma este formulată ca **avans pentru rezervarea datei**, imputabil asupra prețului total, nu ca arvună confirmatorie.
- În cazul renunțării, anulării sau nerespectării datei reprogramate din motive imputabile Beneficiarului, avansul poate fi reținut cu titlu de clauză penală.
- În cazul în care Furnizorul nu poate presta serviciile din motive imputabile acestuia, se restituie exact suma primită cu titlu de avans, fără restituire dublă.
- Clauzele sunt aplicabile în versiunea de template `3`; versiunile emise anterior rămân neschimbate.

## [30 Noiembrie 2026] Noutăți în aplicație

### 14. Tabul „Noutăți”
- A fost adăugat în meniul lateral un tab dedicat actualizărilor aplicației.
- Dashboard-ul afișează un card cu ultimele noutăți și numărul actualizărilor necitite.
- Pagina prezintă istoricul scurt al modificărilor, organizat pe categorii, fără date suplimentare în Firestore.
- Actualizările citite sunt memorate local în browser prin `localStorage`.
- Pagina „Noutăți” folosește aceeași structură vizuală ca Dashboard-ul și celelalte taburi: hero, etichetă de secțiune și panouri standard.

## [30 Noiembrie 2026] Plafon configurabil pentru penalități

### 15. Punctul 4.4 din Contract
- În modul de editare a machetei Contractului se poate introduce manual procentul maxim până la care pot ajunge penalitățile pentru întârzierea plății.
- Valoarea implicită rămâne **15%**, cu limită de introducere între **0% și 100%**.
- Modificarea este inclusă în versiunea de template `4`; contractele deja emise pe versiunile anterioare rămân neschimbate.

## [30 Noiembrie 2026] Configurare directă din Contract nou

### 16. Câmp pentru plafonul penalităților
- Câmpul **Plafon penalități întârziere (%)** este disponibil direct în formularul „Contract nou”, sub datele bancare ale Beneficiarului.
- Valoarea introdusă este preluată automat în punctul 4.4 din macheta contractului.

## [30 Noiembrie 2026] Notificare pentru plafonul penalităților

### 17. Actualizarea jurnalului de noutăți
- A fost adăugată notificarea pentru câmpul nou din formularul „Contract nou”.
- Notificarea este identificată separat și apare necitită pentru utilizatorii care nu au deschis încă această actualizare.

## [30 Noiembrie 2026] Acces Noutăți doar din sidebar

### 18. Simplificare Dashboard
- Cardul „Noutăți aplicație” a fost eliminat din Dashboard.
- Actualizările rămân accesibile din sidebar, cu badge-ul pentru notificările necitite.

## [30 Noiembrie 2026] Clarificarea prevalenței anexei

### 19. Efect limitat la proiectul din anexă
- În Anexă a fost introdus, înaintea punctului privind condițiile de plată, un punct distinct privind relația dintre Anexă și contractul-cadru.
- Dispozițiile specifice ale Anexei prevalează exclusiv pentru proiectul sau evenimentul la care se referă, iar celelalte dispoziții ale contractului-cadru rămân aplicabile.
- În numerotarea curentă, această clauză este punctul `11`, iar condițiile de plată devin punctul `12`.
- Modificarea este inclusă în versiunea de template `5`; documentele emise anterior rămân neschimbate.

## [30 Noiembrie 2026] Corectarea numerotării punctului 11

### 20. Numerotare stabilă în Anexă
- Clauza privind prevalența Anexei este fixată ca punctul `11`, inclusiv atunci când cheltuielile adiționale nu sunt completate.
- Condițiile de plată sunt afișate ca punctul `12`.
- Corecția este inclusă în versiunea de template `6`; documentele emise anterior rămân neschimbate.

## [30 Noiembrie 2026] Clauza finală înainte de defalcarea cheltuielilor

### 21. Poziționarea ultimei clauze din Anexă
- Clauza privind prevalența Anexei a fost mutată după condițiile de plată.
- Ea apare întotdeauna ca ultim punct contractual, imediat înainte de „Defalcare cheltuieli”.
- Modificarea este inclusă în versiunea de template `7`; documentele emise anterior rămân neschimbate.

## [02 Decembrie 2026] Remediere eroare la editarea inline a Anexei și Contractului

### 22. Stabilitate editare inline în previzualizare
- A fost eliminat `contentEditable` de pe containerul React al paginii în `Anexa.jsx` și `Contract.jsx`, prevenind desincronizarea DOM-ului la re-randare și erorile de tip `NotFoundError` prinse de ErrorBoundary.
- Modalele `ClauzaModal` și `ConfirmModal` din `clauzeUtils.jsx` sunt randate prin `createPortal(..., document.body)`, izolate complet de arborele DOM al documentului.

### 23. Versiune de template și clauze personalizate per anexă
- Anexele noi adăugate sau duplicate pe un contract existent primesc automat `CURRENT_TEMPLATE_VERSION` (`7`) și `clauzeCustom: {}` proprii, fiind randate identic cu anexele create pe un contract nou.
- Anexele și contractele deja emise își păstrează neschimbată versiunea istorică (`templateVersion` moștenit la încărcare din contract dacă lipsește) și fallback-ul la `clientData.clauzeCustom.anexa`.

### 24. Remediere afișare pagină Noutăți și actualizare notificări
- A fost exclus `isUpdates` din randarea blocului principal de formular (`App.jsx`), eliminând antetul și sumarul contractului care rămâneau afișate sub pagina Noutăți.
- Au fost adăugate în `APP_UPDATES` (`src/shared/appUpdates.js`) intrările pentru actualizările din `2 decembrie 2026`, activând badge-ul de notificări necitite în sidebar.
