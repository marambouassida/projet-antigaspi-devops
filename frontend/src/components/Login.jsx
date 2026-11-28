import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";

function Login() {
  const { isAuthenticated, handleLogin } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const location = useLocation();
  const redirectPath = location.state?.from || "/home";

  if (isAuthenticated) return <Navigate to={redirectPath} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await api("/auth/login", { method: "POST", body: { username, password } });
      handleLogin(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <h2 className="mb-3">Connexion</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input className="form-control mb-3" placeholder="Nom d'utilisateur"
            value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input className="form-control mb-3" type="password" placeholder="Mot de passe"
            value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button className="btn btn-success w-100">Se connecter</button>
        </form>
        <p className="mt-3">Pas de compte ? <Link to="/register">Créer un compte</Link></p>
      </div>
    </div>
  );
}
export default Login;
