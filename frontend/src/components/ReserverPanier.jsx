import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";

function ReserverPanier() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [panier, setPanier] = useState(null);
  const [quantite, setQuantite] = useState(1);
  const [carte, setCarte] = useState("");
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/paniers/${id}`).then(setPanier).catch((e) => setError(e.message));
  }, [id]);

  if (!panier) return <p>{error || "Chargement..."}</p>;

  const total = panier.prix_reduit * quantite;
  const economie = (panier.prix_original - panier.prix_reduit) * quantite;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setPaying(true);
    try {
      // Paiement SIMULÉ : on attend 1,5 s comme si une banque répondait
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await api("/reservations", {
        method: "POST",
        body: { user_id: user.id, panier_id: panier.id, quantite },
      });
      navigate("/economies");
    } catch (err) {
      setError(err.message);
      setPaying(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h2>Réserver : {panier.titre}</h2>
        <p className="text-muted">{panier.restaurant_nom} · à récupérer avant {panier.heure_limite}</p>
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label className="form-label">Quantité (max {panier.quantite})</label>
          <input className="form-control mb-3" type="number" min="1" max={panier.quantite}
            value={quantite} onChange={(e) => setQuantite(Number(e.target.value))} required />

          <label className="form-label">Carte bancaire (simulation)</label>
          <input className="form-control mb-3" placeholder="1234 5678 9012 3456" maxLength={19}
            value={carte} onChange={(e) => setCarte(e.target.value)} required />

          <div className="alert alert-success">
            Total : <strong>{total.toFixed(2)} DT</strong> · Vous économisez{" "}
            <strong>{economie.toFixed(2)} DT</strong> 🎉
          </div>

          <button className="btn btn-success w-100" disabled={paying}>
            {paying ? "Paiement en cours..." : `Payer ${total.toFixed(2)} DT`}
          </button>
        </form>
      </div>
    </div>
  );
}
export default ReserverPanier;
