import { GraduationCap, BookOpen, CodeXml, Rocket, Trophy, Award, BrainCircuit, Cloud } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { chipsLight, chipsDark, marqueeWords, skills } from '../../data/portfolio';

export function Marquee() {
  const words = [...marqueeWords, ...marqueeWords, ...marqueeWords, ...marqueeWords];
  return (
    <div className="pf-marquee" aria-hidden>
      <div data-pf="marquee" className="pf-marquee-track">
        {words.map((w, i) => <span key={i}>{w}<i /></span>)}
      </div>
    </div>
  );
}

function ChipRow({ items, name, dark }: { items: typeof chipsLight; name: string; dark?: boolean }) {
  return (
    <div data-pf={name} className={`pf-chips ${dark ? 'pf-chips--dark' : ''}`}>
      {[...items, ...items].map((c, i) => (
        <span key={i} className="pf-chip">
          <span data-chip-icon><img src={c.icon} alt="" loading="lazy" /></span>{c.n}
        </span>
      ))}
    </div>
  );
}

export function AboutBento() {
  return (
    <section id="sobre" className="pf-sobre">
      <div className="pf-wrap">
        <div data-reveal className="pf-head">
          <SectionTitle top="Sobre" bottom="mim" />
          <span className="pf-mono">(01) — quem sou</span>
        </div>

        <div className="pf-bento">
          <div data-tilt data-reveal className="pf-card pf-card--ink pf-bento-cell pf-bento-intro pf-span2">
            <div className="pf-glow-blob" />
            <span className="pf-card-label pf-rel">geovanna.about()</span>
            <div className="pf-rel">
              <p>24 anos, Engenheira de Software e apaixonada por criar <span>soluções personalizadas, inovadoras e com identidade.</span></p>
              <p>Na Ctributária desenvolvo sistemas internos usados por várias equipes — apps Android e iOS publicados e sustentados em produção e interfaces web que deixam regras complexas simples. Em paralelo, atendo clientes como freelancer.</p>
            </div>
          </div>

          <div data-tilt data-reveal className="pf-card pf-card--holo pf-bento-cell">
            <span className="pf-card-label">projetos entregues</span>
            <div><div className="pf-big">57+</div><div style={{ fontSize: 14, marginTop: 8 }}>sites, landing pages e apps</div></div>
          </div>

          <div data-tilt data-reveal className="pf-card pf-card--soft pf-bento-cell">
            <span className="pf-card-label">avaliação média</span>
            <div>
              <div className="pf-big">5.0</div>
              <div className="pf-stars" style={{ marginTop: 12, fontSize: 18 }}>★★★★★</div>
            </div>
          </div>

          <div data-tilt data-reveal className="pf-card pf-card--soft pf-bento-cell pf-chips-cell pf-span2">
            <div className="pf-card-label" style={{ display: 'flex', justifyContent: 'space-between', padding: '0 28px' }}>
              <span>stack principal</span><span>20+ tecnologias</span>
            </div>
            <div className="pf-chips-mask">
              <ChipRow items={chipsLight} name="chips" />
              <ChipRow items={chipsDark} name="chips2" dark />
            </div>
          </div>

          <div data-tilt data-reveal className="pf-card pf-card--soft pf-bento-cell">
            <span className="pf-card-label">formação</span>
            <div className="pf-icons">
              <span data-bob><GraduationCap size={26} /></span>
              <span data-bob><BookOpen size={22} /></span>
              <span data-bob><CodeXml size={22} /></span>
              <span data-bob><Rocket size={22} /></span>
            </div>
            <div>
              <div style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.15 }}>Engenharia de Software</div>
              <div className="pf-muted" style={{ fontSize: 14, marginTop: 6 }}>Anhanguera · 2024 — 2028</div>
              <div className="pf-muted" style={{ fontSize: 14, marginTop: 2 }}>+ Formação JavaScript, Rocketseat</div>
            </div>
          </div>

          <div data-tilt data-reveal className="pf-card pf-card--neon pf-bento-cell">
            <span className="pf-card-label">certificações</span>
            <div className="pf-icons pf-icons--neon">
              <span data-bob><Trophy size={26} /></span>
              <span data-bob><Award size={22} /></span>
              <span data-bob><BrainCircuit size={22} /></span>
              <span data-bob><Cloud size={22} /></span>
            </div>
            <div><div className="pf-big">55+</div><div style={{ fontSize: 14, marginTop: 8, color: 'rgba(255,255,255,.85)' }}>200h+ · AWS, ML, Dados</div></div>
          </div>

          <div data-tilt data-reveal data-pf="stats" className="pf-card pf-card--ink pf-bento-cell pf-stats pf-scan pf-span2">
            <div className="pf-row pf-rel">
              <span className="pf-pixel" style={{ fontSize: 10, color: 'var(--neon2)' }}>PLAYER STATS</span>
              <span className="pf-card-label" style={{ fontSize: 12 }}>classe: eng. de software</span>
            </div>
            <div className="pf-rel" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {skills.map(([n, v]) => (
                <div key={n} className="pf-skill">
                  <span>{n}</span>
                  <span className="pf-skill-track"><span data-bar={v} /></span>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'rgba(255,255,255,.6)', textAlign: 'right' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
