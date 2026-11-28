import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";
import { useUserPosition, distanceKm } from "../hooks";
import StatCard from "./StatCard";
import ListPaniers from "./ListPaniers";

const ICONS = { Boulangerie: "🥖", Pâtisserie: "🍰", Restaurant: "🍽️" };

function Home() {
  const { user, isRestaurant } = useAuth();
  const position = useUserPosition();
  const [mine, setMine] = useState({ kg: 0, economie: 0, nb: 0 });
  const [community, setCommunity] = useState({ kg: 0, economie: 0, nb: 0 });
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    api(`/stats/user/${user.id}`).then(setMine).catch(console.error);
    api("/restaurants").then(setRestaurants).catch(console.error);
    // Compteur communautaire : mis à jour toutes les 5 s
    const load = () => api("/stats").then(setCommunity).catch(console.error);
    load();
    const id = setInterval(load, 5000);
    return () => clearInterval(id);
  }, [user.id]);

  const now = new Date();
  const today = now.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  const hour = now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="layout">
      <div>
        <div className="welcome">
          <div>
            <div className="eyebrow">{today} · TUNIS</div>
            <h1>Bonjour {user.username},<br /><em>on sauve quoi</em> ce soir ?</h1>
            <p className="intro">
              Les bons paniers du quartier ne restent pas longtemps. À toi de jouer avant la fermeture.
            </p>
          </div>
          <div className="date">{hour} / CENTRE-VILLE</div>
        </div>

        <div className="stats">
          <StatCard label="Ton impact" value={mine.kg} suffix="kg sauvés" decimals={1} />
          <StatCard label="Ton portefeuille" value={mine.economie} suffix="DT économisés" decimals={2} />
          <StatCard label="Ta série" value={mine.nb} suffix="paniers sauvés" />
        </div>

        <ListPaniers />
      </div>

      <aside className="sidebar">
        <div className="impact">
          <div className="eyebrow">LE COMPTEUR DU QUARTIER</div>
          <h2>Ensemble, on fait du bon avec du trop.</h2>
          <p>Chaque panier récupéré est un repas qui ne finit pas à la poubelle.</p>
          <div className="impact-num">
            <span>{community.nb} PANIERS</span>
            <b>{Math.round(community.kg).toLocaleString("fr-FR")} kg sauvés</b>
          </div>
        </div>

        <div className="nearby">
          <h3>Les voisins engagés</h3>
          {restaurants.slice(0, 3).map((r) => (
            <div className="place" key={r.id}>
              <div className="place-icon">{ICONS[r.type] || "🥬"}</div>
              <div>
                <b>{r.nom}</b>
                <small>{r.type}</small>
              </div>
              {position && r.lat && (
                <span className="km">{distanceKm(position, r).toFixed(1)} km</span>
              )}
            </div>
          ))}
        </div>

        <div className="callout">
          <b>{isRestaurant ? "Des invendus ce soir ?" : "Tu as un resto ?"}</b>
          <p>Donne une seconde vie à tes invendus et fais découvrir ta cuisine.</p>
          {isRestaurant
            ? <Link to="/paniers/add">Publier un panier →</Link>
            : <Link to="/register">Devenir partenaire →</Link>}
        </div>
      </aside>
    </div>
  );
}
export default Home;