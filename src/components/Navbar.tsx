import { useState } from "react";
import { MenuIcon } from "./icons";
import { LOGO_URL } from "../content";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav>
      <div className="container nav-inner">
        <a href="#hero" className="nav-logo">
          <img src={LOGO_URL} alt="Peak AI Logo" />
          <span className="nav-logo-text">
            PEAK <span>AI</span>
          </span>
        </a>
        <ul className={`nav-links${open ? " is-open" : ""}`}>
          <li><a href="#servicios" onClick={close}>Servicios</a></li>
          <li><a href="#porque" onClick={close}>Por qué Peak</a></li>
          <li><a href="#contacto" onClick={close}>Contacto</a></li>
        </ul>
        <a href="#contacto" className="btn btn-primary nav-cta">Agenda una consulta</a>
        <button className="nav-mobile-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <MenuIcon />
        </button>
      </div>
    </nav>
  );
}
