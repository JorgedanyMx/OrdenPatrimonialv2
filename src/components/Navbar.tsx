import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Scale, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../hooks/useTheme";
import { SITE } from "../data/site";

const links = [
  { to: "/", label: "Inicio", end: true },
  { to: "/servicios", label: "Servicios", end: false },
  { to: "/preguntas-frecuentes", label: "Preguntas frecuentes", end: false },
  { to: "/contacto", label: "Contacto", end: false },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Cierra el menú móvil al navegar.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label={`${SITE.name}, ir al inicio`}>
          <Scale size={26} aria-hidden="true" />
          <span>{SITE.name}</span>
        </Link>

        <div className="nav-area">
          {/* El botón de tema va ANTES de "Inicio" (a su izquierda). */}
          <ThemeToggle theme={theme} onToggle={toggle} />

          <nav aria-label="Principal">
            <ul id="main-menu" className={`nav-list${open ? " is-open" : ""}`}>
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.end} className="nav-link">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="main-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
