import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../AuthContext";

function MesEconomies() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ kg: 0, economie: 0, nb: 0 });
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    api(`/stats/user/${user.id}`).then(setStats).catch(console.error);
    api(`/reservations/user/${user.id}`).then(setReservations).catch(console.error);
  }, [user.id]);

  const kg = Number(stats.kg) || 0;
  const economie = Number(stats.economie) || 0;
  const goal = Math.floor(kg / 10) * 10 + 10;        // prochain palier : 10, 20, 30 kg...
  const manque = (goal - kg).toFixed(1).replace(".", ",");
  const progress = Math.round((kg % 10) * 10);

  return (
    <div className="layout">
      <div>
        <div className="screen-title">
          <div className="eyebrow">TON HISTOIRE ANTI-GASPI</div>
          <h1>Chaque petit geste<br /><em>pèse dans la balance.</em></h1>
          <p className="intro">Tes réservations font du bien à ton budget et au quartier.</p>
        </div>

        <div className="saving-panel">
          <div>
            <span>ÉCONOMIES AU TOTAL</span><br />
            <strong>{economie.toFixed(2)} DT</strong>
          </div>
          <span>{stats.nb} réservation(s)</span>
        </div>

        <div className="saving-grid">
          <div className="saving-box">🌿<b>{kg.toFixed(1)} kg</b><small>de nourriture sauvée</small></div>
          <div className="saving-box">☁️<b>{(kg * 2.5).toFixed(1)} kg</b><small>de CO₂ évité (estim.)</small></div>
          <div className="saving-box">🧺<b>{stats.nb} paniers</b><small>récupérés</small></div>
        </div>

        <div className="history">
          <div className="section-head"><h2>Ton carnet de sauvetage</h2></div>
          {reservations.map((r) => (
            <div className="history-row" key={r.id}>
              <span>
                🧺 {r.titre}
                <small>
                  {new Date(r.created_at).toLocaleDateString("fr-FR")} · quantité {r.quantite} · payé {r.total} DT
                </small>
              </span>
              <b>+{r.economie} DT</b>
            </div>
          ))}
          {reservations.length === 0 && <p className="intro">Pas encore de réservation.</p>}
        </div>
      </div>

      <aside className="sidebar">
        <div className="impact">
          <div className="eyebrow">TON PROCHAIN CAP</div>
          <h2>{goal} kg sauvés.<br />Il ne t’en manque que {manque}.</h2>
          <p>Encore un panier ou deux, et tu y es. Le quartier compte sur toi.</p>
          <div className="impact-num"><span>PROGRESSION</span><b>{progress}%</b></div>
        </div>
      </aside>
    </div>
  );
}
export default MesEconomies;