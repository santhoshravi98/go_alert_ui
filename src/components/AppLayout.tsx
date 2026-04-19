import { NavLink, Outlet } from "react-router-dom";

export function AppLayout() {
  return (
    <div className="shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">G</span>
          <div>
            <strong>GoAlert</strong>
            <span>Verified openings, fast redirects</span>
          </div>
        </NavLink>
        <nav className="nav">
          <NavLink to="/">Movies</NavLink>
          <NavLink to="/alerts">Alerts Feed</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
