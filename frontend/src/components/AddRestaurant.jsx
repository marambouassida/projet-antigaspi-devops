import { useNavigate } from "react-router-dom";
import { api } from "../api";
import RestaurantForm from "./RestaurantForm";

function AddRestaurant() {
  const navigate = useNavigate();

  const handleAdd = async (data) => {
    await api("/restaurants", { method: "POST", body: data });
    navigate("/restaurants");
  };

  return (
    <>
      <h2>Ajouter un restaurant</h2>
      <RestaurantForm onSubmit={handleAdd} submitLabel="Ajouter" />
    </>
  );
}
export default AddRestaurant;
