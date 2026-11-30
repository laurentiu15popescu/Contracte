import { useEffect } from "react";
import Icon from "./Icon";
import { APP_UPDATES } from "./appUpdates";
import "./Updates.css";

export default function Updates({ onBack, onMarkAllRead }) {
  useEffect(() => {
    onMarkAllRead?.();
  }, [onMarkAllRead]);

  return (
    <div className="updates-page">
      <div className="updates-header">
        <button type="button" className="updates-back" onClick={onBack}>
          ← Înapoi la Dashboard
        </button>
        <div className="updates-title-row">
          <div>
            <div className="updates-eyebrow">Jurnal aplicație</div>
            <h1>Noutăți și actualizări</h1>
            <p>Vezi pe scurt ce s-a schimbat în aplicația de contracte.</p>
          </div>
          <div className="updates-title-icon"><Icon name="refresh" /></div>
        </div>
      </div>

      <div className="updates-list">
        {APP_UPDATES.map((update) => (
          <article className="update-card" key={update.id}>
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
