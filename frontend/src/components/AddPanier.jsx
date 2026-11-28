import { useNavigate } from "react-router-dom";
import { api } from "../api";
import PanierForm from "./PanierForm";

function AddPanier() {
  const navigate = useNavigate();

  const handleAdd = async (data) => {
    await api("/paniers", { method: "POST", body: data });
    navigate("/paniers");
  };

  return (
    <>
      <h2>Publier un panier</h2>
      <PanierForm onSubmit={handleAdd} submitLabel="Publier" />
    </>
  );
}
export default AddPanier;
