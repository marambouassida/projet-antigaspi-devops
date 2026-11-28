import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";

function Register() {
  const { handleLogin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "", confirm: "", role: "client" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError("Les mots de passe ne sont pas identiques");
      return;
    }
    try {
      const data = await api("/auth/register", {
        method: "POST",
        body: { username: form.username, password: form.password, role: form.role },
      });
      handleLogin(data); // connecté directement
      navigate("/home");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <h2 className="mb-3">Créer un compte</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input className="form-control mb-3" name="username" placeholder="Nom d'utilisateur"
            value={form.username} onChange={handleChange} required />
          <input className="form-control mb-3" type="password" name="password" placeholder="Mot de passe"
            value={form.password} onChange={handleChange} required />
          <input className="form-control mb-3" type="password" name="confirm" placeholder="Confirmer le mot de passe"
            value={form.confirm} onChange={handleChange} required />
          <select className="form-select mb-3" name="role" value={form.role} onChange={handleChange}>
            <option value="client">Je suis un client</option>
            <option value="restaurant">Je suis un restaurant / boulangerie partenaire</option>
          </select>
          <button className="btn btn-success w-100">S'inscrire</button>
        </form>
      </div>
    </div>
  );
}
export default Register;
