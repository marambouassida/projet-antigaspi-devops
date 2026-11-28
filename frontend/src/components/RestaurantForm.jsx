import { useState } from "react";

const EMPTY = { nom: "", type: "Restaurant", adresse: "", lat: "", lng: "" };

function RestaurantForm({ initial = EMPTY, onSubmit, submitLabel }) {
  const [form, setForm] = useState(initial);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Remplit lat/lng avec la position actuelle (pratique pour la démo)
  const fillMyPosition = () => {
    navigator.geolocation.getCurrentPosition((p) =>
      setForm({ ...form, lat: p.coords.latitude, lng: p.coords.longitude })
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="col-md-6">
      <input className="form-control mb-3" name="nom" placeholder="Nom"
        value={form.nom} onChange={handleChange} required />
      <select className="form-select mb-3" name="type" value={form.type} onChange={handleChange}>
        <option>Restaurant</option>
        <option>Boulangerie</option>
        <option>Pâtisserie</option>
      </select>
      <input className="form-control mb-3" name="adresse" placeholder="Adresse"
        value={form.adresse || ""} onChange={handleChange} required />

      <div className="row">
        <div className="col"><input className="form-control mb-3" type="number" step="any"
          name="lat" placeholder="Latitude" value={form.lat} onChange={handleChange} required /></div>
        <div className="col"><input className="form-control mb-3" type="number" step="any"
          name="lng" placeholder="Longitude" value={form.lng} onChange={handleChange} required /></div>
      </div>
      <button type="button" className="btn btn-outline-secondary btn-sm mb-3" onClick={fillMyPosition}>
        📍 Utiliser ma position
      </button>
      <br />
      <button className="btn btn-success">{submitLabel}</button>
    </form>
  );
}
export default RestaurantForm;
