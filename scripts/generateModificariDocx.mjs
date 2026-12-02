import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle } from "docx";
import fs from "fs";
import path from "path";

const generateDocx = async () => {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: "Jurnal de Modificări și Actualizări Aplicație Contracte",
            heading: HeadingLevel.TITLE,
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Aplicație: ", bold: true }),
              new TextRun("CONTRACTE_APP (ALUMA S.R.L.)"),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Ultima actualizare: ", bold: true }),
              new TextRun(new Date().toLocaleDateString("ro-RO") + " " + new Date().toLocaleTimeString("ro-RO")),
            ],
            spacing: { after: 300 },
          }),
          new Paragraph({
            text: "Notă obligatorie pentru asistentul AI: Acest document și fișierul corespondent MODIFICARI.md sunt interogate și actualizate automat după fiecare set de modificări aduse codului, fără a necesita o solicitare explicită din partea utilizatorului.",
            spacing: { after: 300 },
          }),

          new Paragraph({
            text: "Sesiunea 30 Noiembrie 2026 — Actualizări Anexă și Flux Proiecte",
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 150 },
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "1. Termen de păstrare redus la 30 de zile:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• În Anexa (clauza ax-pastrare) și în Contractul principal (clauza of-pastrare), termenul de păstrare a imaginilor pe suport digital a fost redus de la 90 de zile calendaristice la 30 de zile calendaristice de la data predării.",
            bullet: { level: 0 },
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "2. Clauză nouă de feedback și revizuiri (ax-feedback):", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Termen de 7 zile calendaristice pentru Beneficiar de la transmiterea materialului final pentru confirmare sau formulare obiecții.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Acceptare tacită a materialului la expirarea celor 7 zile dacă nu se primește răspuns.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• O singură rundă de modificări inclusă gratuit în limita cerințelor inițiale.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Modificările suplimentare se taxează pe oră, cu selector de monedă LEI/oră sau EUR/oră și input compact în formular.",
            bullet: { level: 0 },
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "3. Câmp nou: Observații locație:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Adăugat câmp dedicat lângă Locație în formular (păstrând sugestiile de localități nepoluate).",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Textul se integrează automat în Anexă: ex. «în București - Sector 1 (Hotel Hilton, Sala Ballroom)».",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Integrat și salvat automat în modelele din Bibliotecă (defaultEvent) și în exportul Excel.",
            bullet: { level: 0 },
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "4. Tip proiect (Ședință foto vs. Eveniment):", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Selector dedicat în formular între «Ședință foto» (implicit) și «Eveniment».",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Clauze specifice Eveniment: durată prezență (ore), depășire orară taxată suplimentar și clauză expresă de fotografii de documentare a evenimentului și a momentelor cheie.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Clauze specifice Ședință foto: durată shooting (ore) cu taxare separată a depășirii timpului de lucru pe platou; număr fotografii incluse în pachet și preț per poză suplimentară.",
            bullet: { level: 0 },
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "5. Flux de predare în 3 etape și clauză juridică de decădere (Ședință foto):", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Calcul automat exact al celor 3 date calendaristice: (a) Data predare galerie brută, (b) Data limită selecție client (30 de zile calendaristice), (c) Data livrare finală materiale editate (10 zile lucrătoare de la selecție).",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Clauză fermă de decădere și închidere de plin drept a proiectului: dacă Beneficiarul nu transmite selecția în termenul de 30 de zile de la primirea brutului, proiectul se consideră finalizat de plin drept, serviciile integral prestate, clientul este decăzut din dreptul de a mai cere editarea, iar plata rămâne integral datorată fără drept de restituire.",
            bullet: { level: 0 },
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "6. Monedă simplificată Anexă: doar LEI sau EUR:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• S-a eliminat aducerea cursului de pe internet (scraping curs BNR) și forțarea conversiei sumelor.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Selector simplificat direct în formularul de Buget: LEI (implicit) sau EUR.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Regula «totul în EUR sau totul în LEI»: la selectarea EUR, toate valorile din Anexă (valoarea serviciilor, transport, diurnă, cazare, alte cheltuieli, tarif orar suplimentar, preț poză extra) trec automat în EUR.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Mențiune contractuală la plata în EUR: clauza de plată stipulează expres că plata se va efectua în lei la cursul oficial BNR din ziua emiterii facturii de către Furnizor, iar la totalul anexei se adaugă nota corespunzătoare.",
            bullet: { level: 0 },
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "7. Clauze de plată, avans și anulare per-Anexă (cu prioritate față de Contractul-cadru):", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Clauza ob-anulare din Contract înlocuită cu o formulare generică care trimite la condițiile specifice din Anexă. Clauza nouă fin-prevalenta stipulează expres că prevederile Anexei prevalează față de Contract.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Livrarea materialelor finale pe suport digital este condiționată de achitarea integrală a tuturor facturilor emise de Furnizor (clauza ax-predare actualizată).",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Selector nou în formularul Anexei — Condiții de Plată:",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "  → Varianta A (Cu avans la semnare, implicit): câmpuri Procent avans (implicit 30%) și Sumă avans calculată automat din valoarea serviciilor (fără logistică). Avansul se achită în 3 zile de la semnare pentru confirmarea rezervării datei. NU se restituie la anulare (arvună confirmatorie), excepție forță majoră.",
            bullet: { level: 1 },
          }),
          new Paragraph({
            text: "  → Varianta B (Fără avans): plată integrală pe factura emisă în ziua proiectului, scadentă în 10 zile. La anulare/renunțare din culpa Beneficiarului, indiferent de momentul notificării, Furnizorul facturează o clauză penală forfetară de 25% din valoarea serviciilor.",
            bullet: { level: 1 },
          }),
          new Paragraph({
            text: "• Suma avansului apare ca subcategorie a totalului în caseta de Total Plată din Anexa tipărită.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "8. Modificări suplimentare din sesiunea de azi:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Formularul Anexei a fost extins pentru proiecte foto și evenimente, cu câmpuri pentru locație, durată, fotografii incluse, tarif orar, monedă și condiții de plată.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Datele noi sunt reflectate în clauzele contractuale, previzualizare și exportul Excel.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• A fost adăugat generatorul scripts/generateModificariDocx.mjs, iar documentul Word este regenerat din jurnal.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Resursele locale de lucru din .claude au fost reorganizate în noul director .claude/SKILL, iar în public a fost adăugată o resursă imagine.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "9. Defalcare Total Plată în Anexă:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• În zona Total plată din Anexă sunt afișate distinct serviciile profesionale, transportul, diurna, cazarea și alte costuri adiționale.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Avansul pentru rezervarea datei este afișat separat, doar când se percepe, fără să fie adăugat încă o dată la totalul anexei.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "10. Ordinea defalcării în Total Plată:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Defalcarea cheltuielilor este afișată înaintea valorii finale Total plată, pentru o citire mai clară a sumelor din Anexă.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "11. Versionarea template-urilor la emitere:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Contractele și anexele păstrează templateVersion la trecerea în status trimis, semnat sau finalizat.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Drafturile fără versiune folosesc template-ul curent; documentele emise folosesc versiunea salvată și nu preiau modificări ulterioare.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Documentele istorice fără câmpul nou sunt tratate ca versiunea inițială pentru compatibilitate.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "12. Reprogramarea ședinței foto:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Pentru tipul de proiect Ședință foto a fost adăugată o clauză nouă privind reprogramarea o singură dată în total, în cazul unor împrejurări obiective, neprevăzute și justificate.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Noua dată se stabilește de comun acord, în funcție de disponibilitatea ambelor părți, și se confirmă în scris, inclusiv prin e-mail sau mesaj.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Clauza este inclusă în versiunea de template 2 și nu modifică anexele emise pe versiunea 1.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "13. Avans și răspunderea Furnizorului:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Pentru noile contracte, suma este formulată ca avans pentru rezervarea datei, imputabil asupra prețului total, nu ca arvună confirmatorie.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• În cazul renunțării, anulării sau nerespectării datei reprogramate din motive imputabile Beneficiarului, avansul poate fi reținut cu titlu de clauză penală.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• În cazul în care Furnizorul nu poate presta serviciile din motive imputabile acestuia, se restituie exact suma primită cu titlu de avans, fără restituire dublă.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Clauzele sunt aplicabile în versiunea de template 3; versiunile emise anterior rămân neschimbate.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "14. Tabul Noutăți:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• A fost adăugat în meniul lateral un tab dedicat actualizărilor aplicației, iar Dashboard-ul afișează ultimele noutăți și numărul celor necitite.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Pagina prezintă istoricul scurt al modificărilor, organizat pe categorii, iar citirea este memorată local în browser fără date suplimentare în Firestore.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Pagina Noutăți folosește aceeași structură vizuală ca Dashboard-ul și celelalte taburi: hero, etichetă de secțiune și panouri standard.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "15. Plafon configurabil pentru penalități:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• În modul de editare a machetei Contractului se poate introduce manual procentul maxim pentru penalitățile de întârziere a plății; valoarea implicită este 15%, iar limita de introducere este 0%-100%.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Modificarea este inclusă în versiunea de template 4; contractele deja emise pe versiunile anterioare rămân neschimbate.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "16. Configurare directă din Contract nou:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Câmpul Plafon penalități întârziere (%) este disponibil direct în formularul Contract nou, sub datele bancare ale Beneficiarului, iar valoarea introdusă este preluată automat în punctul 4.4.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "17. Actualizarea jurnalului de noutăți:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• A fost adăugată notificarea pentru câmpul nou din formularul Contract nou; aceasta are un identificator separat și apare necitită până la deschiderea actualizării.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "18. Acces Noutăți doar din sidebar:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Cardul Noutăți aplicație a fost eliminat din Dashboard; actualizările rămân accesibile din sidebar, cu badge-ul pentru notificările necitite.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "19. Clarificarea prevalenței anexei:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• În Anexă a fost introdus, înaintea punctului privind condițiile de plată, un punct distinct: dispozițiile specifice ale Anexei prevalează exclusiv pentru proiectul sau evenimentul la care se referă, iar celelalte dispoziții ale contractului-cadru rămân aplicabile. În numerotarea curentă, clauza este punctul 11, iar plata devine punctul 12. Modificarea este inclusă în versiunea de template 5.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "20. Numerotare stabilă în Anexă:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Clauza privind prevalența Anexei este fixată ca punctul 11, inclusiv fără cheltuieli adiționale completate, iar condițiile de plată sunt afișate ca punctul 12. Corecția este inclusă în versiunea de template 6.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "21. Poziționarea ultimei clauze din Anexă:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Clauza privind prevalența Anexei a fost mutată după condițiile de plată și apare întotdeauna ca ultim punct contractual, imediat înainte de Defalcare cheltuieli. Modificarea este inclusă în versiunea de template 7.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "22. Stabilitate editare inline în previzualizare:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• A fost eliminat contentEditable de pe containerul React al paginii în Anexa.jsx și Contract.jsx, prevenind desincronizarea DOM-ului la re-randare și erorile prinse de ErrorBoundary.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Modalele de editare și confirmare a clauzelor (ClauzaModal, ConfirmModal) sunt randate prin createPortal(..., document.body), izolate complet de arborele documentului.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "23. Versiune de template și clauze personalizate per anexă:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• Anexele noi adăugate sau duplicate pe un contract existent primesc automat versiunea curentă de template (7) și clauzeCustom proprii, fiind identice cu cele de pe un contract nou.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Anexele și contractele deja emise își păstrează neschimbată versiunea istorică și clauzele personalizate existente.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "24. Remediere pagină Noutăți și notificări:", bold: true }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: "• A fost exclus tabul Noutăți din randarea blocului de formular în App.jsx, astfel încât pagina de noutăți să nu mai afișeze sub ea antetul și sumarul contractului curent.",
            bullet: { level: 0 },
          }),
          new Paragraph({
            text: "• Au fost adăugate intrările din 2 decembrie 2026 în APP_UPDATES pentru afișarea notificărilor necitite în sidebar.",
            bullet: { level: 0 },
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const outPath = path.resolve("d:/APLICATII GPT/CONTRACTE_APP/MODIFICARI_APLICATIE.docx");
  fs.writeFileSync(outPath, buffer);
  console.log("Fisier DOCX generat la:", outPath);
};

generateDocx().catch(console.error);
