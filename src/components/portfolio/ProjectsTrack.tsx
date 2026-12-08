import { Link } from 'react-router';
import { SectionTitle } from './SectionTitle';
import { homeProjects } from '../../data/portfolio';

/** Carrossel horizontal guiado pelo scroll vertical (desktop) — ver usePortfolioMotion. */
export function ProjectsTrack() {
  return (
    <section id="projetos" data-pf="hsec" className="pf-projetos">
      <div data-pf="sticky" className="pf-sticky">
        <div className="pf-head">
          <SectionTitle top="Projetos" bottom="selecionados" />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 14 }}>
            <span className="pf-mono">(04) — role para explorar →</span>
            <div className="pf-hbar"><div data-pf="hbar" /></div>
          </div>
        </div>

        <div data-pf="track" className="pf-track">
          {homeProjects.map((p, i) => (
            <a
              key={p.image}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              data-tilt
              className={`pf-proj ${i % 2 === 0 ? 'pf-card--ink' : 'pf-card--soft'}`}
            >
              <div className="pf-proj-shot">
                <img src={p.image} alt={`Print do projeto ${p.title}`} loading="lazy" />
                <span className="pf-proj-type">{p.type}</span>
              </div>
              <div className="pf-proj-body">
                <div className="pf-row" style={{ alignItems: 'flex-start', gap: 16 }}>
                  <div>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: 12, opacity: 0.6 }}>{String(i + 1).padStart(2, '0')} / {p.niche}</div>
                    <h3>{p.title}</h3>
                  </div>
                  <span className="pf-proj-arrow">↗</span>
                </div>
                <p>{p.desc}</p>
                <div className="pf-proj-tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
              </div>
            </a>
          ))}
          <Link to="/projects" data-tilt className="pf-proj-all">
            <span className="pf-pixel" style={{ fontSize: 9 }}>ALL STAGES</span>
            <div>Ver todos os projetos ↗</div>
          </Link>
        </div>
      </div>
    </section>
  );
}
