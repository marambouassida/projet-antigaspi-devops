import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../AuthContext";
import { useUserPosition, distanceKm } from "../hooks";
import PanierCard from "./PanierCard";

function ListPaniers() {
  const { isRestaurant } = useAuth();
  const [paniers, setPaniers] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const position = useUserPosition();

  const load = () => api("/paniers").then(setPaniers).catch(console.error);

  // Rechargement automatique toutes les 5 s => quantité "en temps réel"
  useEffect(() => {
    load();
    const id = setInterval(load, 5000);
    return () => clearInterval(id);
  }, []);

  const handleDelete = async (id) => {
    await api(`/paniers/${id}`, { method: "DELETE" });
    load();
  };

  // Ajoute la distance, filtre, puis trie du plus proche au plus loin
  const shown = paniers
    .map((p) => ({ ...p, distance: position && p.lat ? distanceKm(position, p) : null }))
    .filter((p) =>
      [p.titre, p.restaurant_nom, p.restaurant_type, p.description]
        .join(" ").toLowerCase().includes(search.trim().toLowerCase()))
    .filter((p) => type === "" || p.restaurant_type === type)
    .sort((a, b) => (a.distance ?? 9999) - (b.distance ?? 9999));

  return (
    <>
      <div className="section-head">
        <h2>À sauver près de toi</h2>
      </div>

      <div className="filters">
        <input className="search" placeholder="Une envie ? pain, brunch, goûter…"
          aria-label="Rechercher un panier"
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="filter" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Tous les paniers</option>
          <option>Restaurant</option>
          <option>Boulangerie</option>
          <option>Pâtisserie</option>
        </select>
      </div>

      <div className="cards">
        {shown.map((p) => (
          <PanierCard key={p.id} {...p} canEdit={isRestaurant} onDelete={handleDelete} />
        ))}
      </div>
      {shown.length === 0 && <p className="intro">Aucun panier disponible.</p>}
    </>
  );
}
export default ListPaniers;