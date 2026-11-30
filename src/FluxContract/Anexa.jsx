import PageMarks from "./PageMarks";
import { getTemplateSections } from "./contractTemplate";
import { aplicaOverrides, renderText, reactToText, ClauzaControls, AdaugaLaFinal } from "./clauzeUtils";

const dmyToIso = (s) => {
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(s || "");
  return m ? `${m[3]}-${m[2]}-${m[1]}` : "";
};

const Anexa = ({
  clientData,
  eventData,
  budgetData,
  calculeazaTotal,
  anexaNumber = 1,
  editMode = false,
  onClauzeChange,
  onDataChange,
  templateVersion,
}) => {
  const dataCurenta =
    eventData?.dataEmitere ||
    (() => {
      const d = new Date();
      return `${String(d.getDate()).padStart(2, "0")}-${String(d.getMonth() + 1).padStart(2, "0")}-${d.getFullYear()}`;
    })();
  const nrContract = clientData.numarContract || "......";

  const custom = clientData.clauzeCustom?.anexa || {};
  const { anexa: anexaTemplate } = getTemplateSections(templateVersion);
  const { sectiuniFinale, idMap } = aplicaOverrides(anexaTemplate, custom);
  const moneda = budgetData?.moneda === "EUR" ? "EUR" : "LEI";
  const valoareServicii = Number(budgetData?.valoareServicii) || 0;
  const costuriAditionale = [
    { label: "Transport", value: Number(budgetData?.transport) || 0 },
    { label: "Diurnă", value: Number(budgetData?.diurna) || 0 },
    { label: "Cazare", value: Number(budgetData?.cazare) || 0 },
    { label: "Alte costuri", value: Number(budgetData?.alteCheltuieli) || 0 },
  ];
  const sumaAvans =
    budgetData?.sumaAvans !== undefined && budgetData?.sumaAvans !== ""
      ? Number(budgetData.sumaAvans) || 0
      : Math.round(
          (valoareServicii * (Number(budgetData?.procentAvans) || 30)) / 100,
        );
  const formatSuma = (value) =>
    Number(value).toLocaleString("ro-RO", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });

  const ctxData = {
    ...clientData,
    _idMap: idMap,
    _dataCurenta: dataCurenta,
    _event: eventData,
    _budget: budgetData,
  };

  const setCustom = (next) => {
    if (!onClauzeChange) return;
    onClauzeChange({ ...(clientData.clauzeCustom || {}), anexa: next });
  };

  return (
    <div
      className="document-page page-break"
      contentEditable={editMode}
      suppressContentEditableWarning
      style={editMode ? { outline: "2px dashed #d4a72c" } : undefined}
    >
      <PageMarks />
      <table className="print-table">
        <thead className="print-header">
          <tr>
            <td>
              <div className="doc-header">
                <img src="/LOGO1.png" alt="Logo Aluma" />
              </div>
            </td>
          </tr>
        </thead>
        <tfoot className="print-footer">
          <tr>
            <td>
              <div className="doc-footer">
                <img src="/subsol3.jfif" alt="Linii subsol" />
                <div className="page-number"></div>
              </div>
            </td>
          </tr>
        </tfoot>
        <tbody>
          <tr>
            <td>
              <h2 className="doc-title">
                Anexa nr. {anexaNumber} la contractul nr. <strong>{nrContract}</strong> din{" "}
                <strong>{clientData.dataContract || "......"}</strong>
              </h2>
              {eventData?.scop && (
                <h3 className="text-center doc-subtitle">{eventData.scop}</h3>
              )}
              {editMode && onDataChange && (
                <div
                  className="no-print"
                  contentEditable={false}
                  style={{ textAlign: "center", margin: "4px 0 10px", fontSize: 13 }}
                >
                  Data emiterii:{" "}
                  <input
                    type="date"
                    value={dmyToIso(dataCurenta)}
                    onChange={(e) => onDataChange(e.target.value)}
                  />
                </div>
              )}

              {sectiuniFinale.map((sec) => {
                let clauzaNum = 0;
                return (
                  <div className="doc-section" key={sec.id}>
                    {!sec.fara_titlu && <h3>{sec.titlu}</h3>}
                    {sec.clauzeFinale.map((cl) => {
                      const isNumbered = !cl.noNum;
                      if (isNumbered && !cl.fixedNum) clauzaNum++;
                      if (isNumbered && cl.fixedNum) clauzaNum = Math.max(clauzaNum, cl.fixedNum);
                      const numarStr = isNumbered ? String(cl.fixedNum || clauzaNum) : "";

                      let inner;
                      if (cl.render) {
                        inner = cl.render({ numar: numarStr, data: ctxData });
                        if (inner == null) {
                          if (isNumbered && !cl.fixedNum) clauzaNum--; // nu consuma un număr
                          return null;
                        }
                      } else {
                        inner = (
                          <p>
                            {isNumbered && (
                              <>
                                <strong>{numarStr}.</strong>{" "}
                              </>
                            )}
                            {renderText(cl.text, idMap)}
                          </p>
                        );
                      }

                      return (
                        <div key={cl.id}>
                          {inner}
                          {cl.items && (
                            <ul>
                              {cl.items.map((it, i) => (
                                <li key={i}>{renderText(it, idMap)}</li>
                              ))}
                            </ul>
                          )}
                          {editMode && onClauzeChange && (
                            <ClauzaControls
                              clauza={cl}
                              custom={custom}
                              onChange={setCustom}
                              isCustom={cl._custom}
                              fallbackText={reactToText(inner).replace(/^\s*\d+(\.\d+)*\.\s*/, "").trim()}
                              idMap={idMap}
                            />
                          )}
                        </div>
                      );
                    })}
                    {editMode && onClauzeChange && (
                      <AdaugaLaFinal sectiuneId={sec.id} custom={custom} onChange={setCustom} idMap={idMap} />
                    )}
                  </div>
                );
              })}

              <div className="total-highlight">
                <div
                  style={{
                    fontSize: "0.82em",
                    fontWeight: "normal",
                    margin: "8px auto 0",
                    maxWidth: 360,
                    textAlign: "left",
                    lineHeight: 1.5,
                  }}
                >
                  <div style={{ fontWeight: "bold", marginBottom: 4 }}>Defalcare cheltuieli</div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
                    <span>Servicii profesionale</span>
                    <strong>{formatSuma(valoareServicii)} {moneda}</strong>
                  </div>
                  {costuriAditionale.map((cost) =>
                    cost.value > 0 ? (
                      <div
                        key={cost.label}
                        style={{ display: "flex", justifyContent: "space-between", gap: 16 }}
                      >
                        <span>{cost.label}</span>
                        <strong>{formatSuma(cost.value)} {moneda}</strong>
                      </div>
                    ) : null,
                  )}
                  {budgetData?.tipPlata === "avans" && sumaAvans > 0 && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 16,
                        marginTop: 4,
                        paddingTop: 4,
                        borderTop: "1px solid currentColor",
                      }}
                    >
                      <span>Din care avans rezervare dată</span>
                      <strong>{formatSuma(sumaAvans)} {moneda}</strong>
                    </div>
                  )}
                </div>
                <div style={{ marginTop: 10 }}>
                  <strong>Total plată: {calculeazaTotal()} {moneda}</strong>
                </div>
                {moneda === "EUR" && (
                  <div style={{ fontSize: "0.82em", fontWeight: "normal", marginTop: 2, color: "#666" }}>
                    (plata în lei la cursul BNR din ziua emiterii facturii)
                  </div>
                )}
              </div>

              <div className="doc-signatures">
                <div className="signature-box">
                  <h4>FURNIZOR</h4>
                  <p><strong>ALUMA S.R.L.</strong></p>
                  <p><strong>Ioana-Adriana Apostol</strong></p>
                  <img src="/semnatura.png" alt="Semnătură" className="sign-img" />
                  <div className="sign-space"></div>
                </div>
                <div className="signature-box">
                  <h4>BENEFICIAR</h4>
                  <p><strong>{clientData.numeBeneficiar || ".............................."}</strong></p>
                  <p><strong>{clientData.reprezentant || ".............................."}</strong></p>
                  <div className="sign-space"></div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Anexa;
