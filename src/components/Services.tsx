import { Reveal } from "./Reveal";
import { SERVICES } from "../content";

export function Services() {
  return (
    <section id="servicios">
      <div className="container">
        <div className="section-header">
          <span className="mono-label">// Servicios</span>
          <h2>Todo lo que tu negocio necesita para crecer</h2>
          <p>Tres módulos diseñados para negocios locales que quieren competir con las grandes marcas sin perder su esencia.</p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <Reveal key={s.title} className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24">{s.icon}</svg>
              </div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <ul className="service-features">
                {s.features.map((f) => (
                  <li key={f}>
                    <span className="feature-dot" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
