import { Reveal } from "./Reveal";
import { REASONS } from "../content";

export function WhyPeak() {
  return (
    <section id="porque">
      <div className="divider" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="container">
        <div className="why-header">
          <span className="mono-label">// Por qué Peak</span>
          <h2>La agencia que entiende tu negocio</h2>
        </div>
        <div className="why-grid">
          {REASONS.map((r) => (
            <Reveal key={r.title} className="why-card">
              <div className="why-icon">
                <svg viewBox="0 0 24 24">{r.icon}</svg>
              </div>
              <h3>{r.title}</h3>
              <p>{r.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="divider" style={{ position: "absolute", bottom: 0, left: 0, right: 0 }} />
    </section>
  );
}
