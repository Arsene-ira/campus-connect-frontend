import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <div>
      <header>
        <h1>Campus Connect</h1>
        <nav className="menu">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/students">Students</NavLink>
          <NavLink to="/vendors">Vendors</NavLink>
          <NavLink to="/service-types">Service types</NavLink>
          <NavLink to="/kiosks">Kiosks</NavLink>
          <NavLink to="/service-orders">Service orders</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
