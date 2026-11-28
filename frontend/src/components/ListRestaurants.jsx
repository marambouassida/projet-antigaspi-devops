import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";
import { useUserPosition, distanceKm } from "../hooks";
import RestaurantCard from "./RestaurantCard";

function ListRestaurants() {
  const { isRestaurant } = useAuth();
  const [restaurants, setRestaurants] = useState([]);
  const position = useUserPosition();

  const load = () => api("/restaurants").then(setRestaurants).catch(console.error);
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    await api(`/restaurants/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <>
      <div className="d-flex justify-content-between mb-3">
        <h2>Restaurants partenaires</h2>
        {isRestaurant && <Link className="btn btn-success" to="/restaurants/add">+ Ajouter</Link>}
      </div>
      <div className="row g-3">
        {restaurants.map((r) => (
          <RestaurantCard key={r.id} {...r} canEdit={isRestaurant} onDelete={handleDelete}
            distance={position && r.lat ? distanceKm(position, r) : null} />
        ))}
      </div>
    </>
  );
}
export default ListRestaurants;
