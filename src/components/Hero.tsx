import { ArrowRight } from "./icons";
import { LOGO_URL } from "../content";

export function Hero() {
  return (
    <section id="hero">
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-eyebrow mono-label fade-in-up">// Automatización con IA</div>
          <h1 className="hero-title fade-in-up delay-1">
            Lleva tu negocio <span>a la cima</span>
          </h1>
          <p className="hero-desc fade-in-up delay-2">
            Automatizamos las tareas que te roban tiempo para que puedas enfocarte en lo que más importa: hacer crecer tu negocio.
          </p>
          <div className="hero-actions fade-in-up delay-3">
            <a href="#contacto" className="btn btn-primary">
              Agenda tu consulta gratis
              <ArrowRight />
            </a>
            <a href="#servicios" className="btn btn-outline">Ver servicios</a>
          </div>
        </div>
        <div className="hero-image fade-in-up delay-4">
          <img src={LOGO_URL} alt="Peak AI" />
        </div>
      </div>
    </section>
  );
}
