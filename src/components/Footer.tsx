export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <h3>PEAK <span>AI</span></h3>
            <p>Agencia de automatización con inteligencia artificial para negocios locales que quieren crecer sin complicaciones.</p>
          </div>
          <div className="footer-links">
            <h4>Navegación</h4>
            <ul>
              <li><a href="#servicios">Servicios</a></li>
              <li><a href="#porque">Por qué Peak</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contacto</h4>
            <a href="mailto:hola@peakai.com">hola@peakai.com</a>
            <a href="mailto:peakaiservices@gmail.com">peakaiservices@gmail.com</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Peak AI. Todos los derechos reservados.</p>
          <span className="footer-tagline">Automatización para el mundo real.</span>
        </div>
      </div>
    </footer>
  );
}
