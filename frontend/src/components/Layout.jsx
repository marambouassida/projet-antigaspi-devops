import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import NavBar from "./NavBar";

function Layout() {
  const { isAuthenticated, user, isRestaurant, handleLogout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    handleLogout();
    navigate("/");
  };

  return (
    <NavBar
      isAuthenticated={isAuthenticated}
      username={user?.username}
      isRestaurant={isRestaurant}
      onLogout={onLogout}
    />
  );
}
export default Layout;
