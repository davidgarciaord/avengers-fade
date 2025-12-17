import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";
import Footer from "./Footer";

const linkClass = ({ isActive }: { isActive: boolean }) => (isActive ? "navLink active" : "navLink");

export default function Layout() {
  return (
    <div className="shell">
      <header className="header">
        <div className="container headerInner">
          <div className="brand">
            <div className="logo">BN</div>
            <div>
              <div className="brandTitle">Barbería Nova</div>
              <div className="brandSub">Corte · Barba · Estilo</div>
            </div>
          </div>

          <nav className="nav">
            <NavLink to="/" className={linkClass} end>Inicio</NavLink>
            <NavLink to="/servicios" className={linkClass}>Servicios</NavLink>
            <NavLink to="/equipo" className={linkClass}>Equipo</NavLink>
            <NavLink to="/galeria" className={linkClass}>Galería</NavLink>
            <NavLink to="/reservar" className={linkClass}>Reservar</NavLink>
            <NavLink to="/resenas" className={linkClass}>Reseñas</NavLink>
            <NavLink to="/mi-cita" className={linkClass}>Mi cita</NavLink>

          </nav>
        </div>
      </header>

      <main className="container main">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}
