import { useEffect, useState } from "react";
import { api } from "../api";

const EMPTY = {
  restaurant_id: "", titre: "", description: "", prix_original: "",
  prix_reduit: "", quantite: 1, poids_kg: 1, heure_limite: "20:00",
};

function PanierForm({ initial = EMPTY, onSubmit, submitLabel }) {
  const [form, setForm] = useState(initial);
  const [restaurants, setRestaurants] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/restaurants").then(setRestaurants).catch(console.error);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Number(form.prix_reduit) >= Number(form.prix_original)) {
      setError("Le prix réduit doit être inférieur au prix original");
      return;
    }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="col-md-6">
      {error && <div className="alert alert-danger">{error}</div>}

      <select className="form-select mb-3" name="restaurant_id" value={form.restaurant_id}
        onChange={handleChange} required>
        <option value="">-- Choisir le restaurant --</option>
        {restaurants.map((r) => <option key={r.id} value={r.id}>{r.nom}</option>)}
      </select>

      <input className="form-control mb-3" name="titre" placeholder="Titre du panier"
        value={form.titre} onChange={handleChange} required />
      <input className="form-control mb-3" name="description" placeholder="Description"
        value={form.description || ""} onChange={handleChange} />

      <div className="row">
        <div className="col"><label>Prix original (DT)</label>
          <input className="form-control mb-3" type="number" step="0.01" name="prix_original"
            value={form.prix_original} onChange={handleChange} required /></div>
        <div className="col"><label>Prix réduit (DT)</label>
          <input className="form-control mb-3" type="number" step="0.01" name="prix_reduit"
            value={form.prix_reduit} onChange={handleChange} required /></div>
      </div>

      <div className="row">
        <div className="col"><label>Quantité</label>
          <input className="form-control mb-3" type="number" min="0" name="quantite"
            value={form.quantite} onChange={handleChange} required /></div>
        <div className="col"><label>Poids (kg)</label>
          <input className="form-control mb-3" type="number" step="0.1" name="poids_kg"
            value={form.poids_kg} onChange={handleChange} required /></div>
        <div className="col"><label>Avant</label>
          <input className="form-control mb-3" type="time" name="heure_limite"
            value={form.heure_limite} onChange={handleChange} required /></div>
      </div>

      <button className="btn btn-success">{submitLabel}</button>
    </form>
  );
}
export default PanierForm;
