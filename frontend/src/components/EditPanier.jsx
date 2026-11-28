import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import PanierForm from "./PanierForm";

function EditPanier() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [panier, setPanier] = useState(null);

  useEffect(() => {
    api(`/paniers/${id}`).then(setPanier).catch(console.error);
  }, [id]);

  const handleEdit = async (data) => {
    await api(`/paniers/${id}`, { method: "PUT", body: data });
    navigate("/paniers");
  };

  if (!panier) return <p>Chargement...</p>;

  return (
    <>
      <h2>Modifier le panier</h2>
      <PanierForm initial={panier} onSubmit={handleEdit} submitLabel="Enregistrer" />
    </>
  );
}
export default EditPanier;
