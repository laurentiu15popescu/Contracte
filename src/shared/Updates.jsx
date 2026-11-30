import { useEffect } from "react";
import Icon from "./Icon";
import { APP_UPDATES } from "./appUpdates";
import "./Updates.css";

export default function Updates({ onBack, onMarkAllRead }) {
  useEffect(() => {
    onMarkAllRead?.();
  }, [onMarkAllRead]);

  return (
    <div className="dash updates-page">
      <div className="dash-hero">
        <div className="dash-hero-inner">
          <div>
            <div className="dash-hero-eyebrow">Jurnal aplicație</div>
            <h1>Noutăți și actualizări</h1>
            <p>Vezi pe scurt ce s-a schimbat în aplicația de contracte.</p>
          </div>
          <button type="button" className="dash-hero-cta" onClick={onBack}>
            ← Dashboard
          </button>
        </div>
      </div>

      <div className="section-cap">Istoric actualizări</div>
      <div className="updates-list">
        {APP_UPDATES.map((update) => (
          <article className="panel update-card" key={update.id}>
            <div className="update-card-top">
              <span className="update-category">{update.category}</span>
              <time>{update.date}</time>
            </div>
            <h2>{update.title}</h2>
            <p className="update-summary">{update.summary}</p>
            <ul>
              {update.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
