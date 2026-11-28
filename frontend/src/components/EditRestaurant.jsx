import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import RestaurantForm from "./RestaurantForm";

function EditRestaurant() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    api(`/restaurants/${id}`).then(setRestaurant).catch(console.error);
  }, [id]);

  const handleEdit = async (data) => {
    await api(`/restaurants/${id}`, { method: "PUT", body: data });
    navigate("/restaurants");
  };

  if (!restaurant) return <p>Chargement...</p>;

  return (
    <>
      <h2>Modifier le restaurant</h2>
      <RestaurantForm initial={restaurant} onSubmit={handleEdit} submitLabel="Enregistrer" />
    </>
  );
}
export default EditRestaurant;
