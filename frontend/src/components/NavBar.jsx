import { Link, NavLink, Outlet } from "react-router-dom";

function NavBar({ isAuthenticated, username, isRestaurant, onLogout }) {
  const links = isAuthenticated
    ? [
        { to: "/home", label: "Explorer", short: "⌂ Explorer" },
        { to: "/paniers", label: "Paniers", short: "🧺 Paniers", end: true },
        { to: "/restaurants", label: "Restaurants", short: "🍽 Restos" },
        { to: "/economies", label: "Mes économies", short: "↗ Économies" },
        ...(isRestaurant
          ? [{ to: "/paniers/add", label: "+ Publier un panier", short: "+ Publier" }]
          : []),
      ]
    : [
        { to: "/login", label: "Login", short: "→ Login" },
        { to: "/register", label: "Créer un compte", short: "✎ Créer un compte" },
      ];

  return (
    <div className="shell">
      <header className="top">
        <Link to={isAuthenticated ? "/home" : "/"} className="brand">
          <div className="logo-mark" aria-hidden="true">↗</div>
          <div>
            dernière tournée
            <small>ANTI-GASPI · TUNISIE</small>
          </div>
        </Link>

        <nav className="topnav" aria-label="Navigation principale">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end}>{l.label}</NavLink>
          ))}
        </nav>

        {isAuthenticated && (
          <div className="userbox">
            <span className="avatar">{username?.[0]?.toUpperCase()}</span>
            <span>{username}</span>
            <button className="logout" onClick={onLogout}>Déconnexion</button>
          </div>
        )}
      </header>

      <main className="page">
        <Outlet />
      </main>

      <footer className="foot">
        <span>LA DERNIÈRE TOURNÉE · ANTI-GASPI</span>
        <span>MOINS DE GASPILLAGE, PLUS DE GOÛT.</span>
      </footer>

      <nav className="mobile-nav" aria-label="Navigation mobile">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end}>{l.short}</NavLink>
        ))}
      </nav>
    </div>
  );
}
export default NavBar;