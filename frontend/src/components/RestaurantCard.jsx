import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RestaurantCard({ id, nom, type, adresse, lat, lng, distance, canEdit, onDelete }) {
  const navigate = useNavigate();
  const [showMap, setShowMap] = useState(false);

  const d = 0.008; // taille de la zone affichée autour du point
  const mapUrl =
    `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d}%2C${lat - d}%2C${lng + d}%2C${lat + d}` +
    `&layer=mapnik&marker=${lat}%2C${lng}`;

  const handleDeleteClick = () => {
    if (window.confirm(`Supprimer ${nom} et tous ses paniers ?`)) onDelete(id);
  };

  return (
    <div className="col-md-6">
      <div className="card shadow-sm">
        <div className="card-body">
          <span className="badge bg-secondary">{type}</span>
          <h5 className="card-title mt-2">{nom}</h5>
          <p className="text-muted mb-2">
            📍 {adresse} {distance !== null && `· ${distance.toFixed(1)} km de vous`}
          </p>

          <button className="btn btn-outline-secondary btn-sm me-2" onClick={() => setShowMap(!showMap)}>
            {showMap ? "Cacher la carte" : "Voir sur la carte"}
          </button>
          <a className="btn btn-outline-success btn-sm"
            href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`}
            target="_blank" rel="noreferrer">
            Itinéraire
          </a>

          {showMap && (
            <iframe title={nom} src={mapUrl} className="w-100 mt-3 border rounded" height="250" />
          )}

          {canEdit && (
            <div className="mt-3">
              <button className="btn btn-warning btn-sm me-2" onClick={() => navigate("/restaurants/edit/" + id)}>
                Modifier
              </button>
              <button className="btn btn-danger btn-sm" onClick={handleDeleteClick}>Supprimer</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default RestaurantCard;
