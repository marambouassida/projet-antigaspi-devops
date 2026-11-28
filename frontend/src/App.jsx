import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "./AuthContext";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import ListPaniers from "./components/ListPaniers";
import AddPanier from "./components/AddPanier";
import EditPanier from "./components/EditPanier";
import ReserverPanier from "./components/ReserverPanier";
import MesEconomies from "./components/MesEconomies";
import ListRestaurants from "./components/ListRestaurants";
import AddRestaurant from "./components/AddRestaurant";
import EditRestaurant from "./components/EditRestaurant";

// Le routeur est créé EN DEHORS de App (comme demandé dans le TP7)
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Login /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "home", element: <ProtectedRoute element={<Home />} /> },
      { path: "paniers", element: <ProtectedRoute element={<ListPaniers />} /> },
      { path: "reserver/:id", element: <ProtectedRoute element={<ReserverPanier />} /> },
      { path: "economies", element: <ProtectedRoute element={<MesEconomies />} /> },
      { path: "restaurants", element: <ProtectedRoute element={<ListRestaurants />} /> },
      // Pages réservées aux comptes "restaurant"
      { path: "paniers/add", element: <ProtectedRoute role="restaurant" element={<AddPanier />} /> },
      { path: "paniers/edit/:id", element: <ProtectedRoute role="restaurant" element={<EditPanier />} /> },
      { path: "restaurants/add", element: <ProtectedRoute role="restaurant" element={<AddRestaurant />} /> },
      { path: "restaurants/edit/:id", element: <ProtectedRoute role="restaurant" element={<EditRestaurant />} /> },
    ],
  },
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
