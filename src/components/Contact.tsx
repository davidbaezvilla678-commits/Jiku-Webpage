import { ArrowRight } from "./icons";

export function Contact() {
  return (
    <section id="contacto">
      <div className="container">
        <div className="contact-inner">
          <span className="mono-label">// Contacto</span>
          <h2>
            ¿Listo para llevar tu negocio
            <br />a la cima?
          </h2>
          <p>
            Agenda una consulta gratuita de 30 minutos. Analizamos tu negocio y te mostramos exactamente cómo la automatización puede ahorrarte tiempo y dinero.
          </p>
          <a href="mailto:hola@peakai.com" className="btn btn-primary">
            Contáctanos para una consulta gratis
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
