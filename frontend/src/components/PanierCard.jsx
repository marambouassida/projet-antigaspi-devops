import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Couleur de fond + emoji selon le type de commerce
const ART = {
  Boulangerie: ["bread", "🥐"],
  Pâtisserie: ["yellow", "🍰"],
  Restaurant: ["pink", "🥪"],
};

function PanierCard({
  id, titre, description, prix_original, prix_reduit, quantite, poids_kg,
  heure_limite, restaurant_nom, restaurant_type, distance, canEdit, onDelete,
}) {
  const navigate = useNavigate();
  const [showDetails, setShowDetails] = useState(false);

  const reduction = Math.round((1 - prix_reduit / prix_original) * 100);
  const epuise = quantite === 0;
  const [artClass, emoji] = ART[restaurant_type] || ["green", "🥑"];

  const handleDeleteClick = () => {
    if (window.confirm(`Supprimer le panier "${titre}" ?`)) onDelete(id);
  };

  return (
    <article className={`basket ${epuise ? "sold-out" : ""}`}>
      <div className={`food-art ${artClass}`}>
        <span aria-hidden="true">{emoji}</span>
        <small className="remaining">
          {epuise ? "Épuisé" : `● ${quantite} panier${quantite > 1 ? "s" : ""} restant${quantite > 1 ? "s" : ""}`}
        </small>
        <small className="badge-off">-{reduction}%</small>
      </div>

      <div className="basket-content">
        <div className="merchant">
          <span>{restaurant_type?.toUpperCase()} · {restaurant_nom?.toUpperCase()}</span>
          <span>{distance !== null ? `${distance.toFixed(1)} km` : `⏰ ${heure_limite}`}</span>
        </div>
        <h3>{titre}</h3>
        <div className="merchant">{description}</div>

        {showDetails && (
          <ul className="details">
            <li>⚖️ {poids_kg} kg de nourriture sauvée</li>
            <li>⏰ À récupérer avant {heure_limite}</li>
          </ul>
        )}

        <div className="basket-foot">
          <div className="price">
            <strong>{prix_reduit} DT</strong>
            <del>{prix_original} DT</del>
          </div>
          <button className="add" disabled={epuise} onClick={() => navigate("/reserver/" + id)}>
            Réserver
          </button>
        </div>

        <div className="card-actions">
          <button className="text-btn" onClick={() => setShowDetails(!showDetails)}>
            {showDetails ? "Cacher détails" : "Afficher détails"}
          </button>
          {canEdit && (
            <>
              <button className="text-btn" onClick={() => navigate("/paniers/edit/" + id)}>Modifier</button>
              <button className="text-btn danger" onClick={handleDeleteClick}>Supprimer</button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
export default PanierCard;