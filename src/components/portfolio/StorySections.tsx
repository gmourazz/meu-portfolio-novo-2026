import { SectionTitle } from './SectionTitle';
import { manifesto, playerInfo, story, mobileFeats, phoneScreens } from '../../data/portfolio';

export function Manifesto() {
  return (
    <section data-pf="manifesto" className="pf-manifesto">
      <p>
        {manifesto.text.split(' ').map((t, i) => (
          <span key={i} data-word className={manifesto.highlight.has(t) ? 'is-hi' : undefined}>{t}</span>
        ))}
      </p>
    </section>
  );
}

export function StoryMode() {
  return (
    <section id="historia" className="pf-historia">
      <div className="pf-wrap">
        <div data-reveal className="pf-head">
          <SectionTitle top="Minha" bottom="história" />
          <span className="pf-mono">(02) — modo história</span>
        </div>

        <div className="pf-two">
          <div data-tilt data-reveal className="pf-card pf-card--ink pf-player pf-scan">
            <div className="pf-glow-blob" />
            <div className="pf-row pf-rel">
              <span className="pf-pixel" style={{ fontSize: 10, color: 'var(--neon2)', letterSpacing: 0 }}>PLAYER CARD</span>
              <span className="pf-badge">LVL 24</span>
            </div>
            <div className="pf-player-id pf-rel">
              <span className="pf-player-avatar"><span><img src="/eu.webp" alt="Geovanna" className="pf-portrait" loading="lazy" /></span></span>
              <div>
                <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.05em', lineHeight: 1 }}>Geovanna Moura</div>
                <div style={{ fontSize: 14, color: 'rgba(255,255,255,.6)', marginTop: 6 }}>Engenheira de Software · Uberlândia, MG</div>
              </div>
            </div>
            <div className="pf-grid2 pf-rel">
              {playerInfo.map(pi => (
                <div key={pi.k} className="pf-glass"><small>{pi.k}</small><strong>{pi.v}</strong></div>
              ))}
            </div>
            <p className="pf-rel" style={{ fontSize: 16, lineHeight: 1.65, color: 'rgba(255,255,255,.72)', textWrap: 'pretty' }}>
              Gosto de criar soluções <span style={{ color: '#fff', fontWeight: 500 }}>personalizáveis e inovadoras</span> — nada de template genérico. Cada projeto ganha identidade própria, pensada para quem vai usar.
            </p>
          </div>

          <div className="pf-story">
            {story.map((st, i) => (
              <div key={st.n} data-tilt data-reveal className={`pf-card pf-story-card ${i === story.length - 1 ? 'pf-card--neon' : 'pf-card--soft'}`}>
                <span className="pf-story-num">{st.n}</span>
                <div>
                  <div className="pf-pixel" style={{ fontSize: 9, opacity: 0.6 }}>{st.stage}</div>
                  <h3>{st.t}</h3>
                  <p>{st.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Phone({ src, label, glow }: { src: string | null; label: string; glow?: boolean }) {
  return (
    <div data-tilt className={`pf-phone ${glow ? 'pf-phone--glow' : ''}`}>
      <div className="pf-phone-screen">
        {src ? <img src={src} alt={label} loading="lazy" /> : <div className="pf-phone-ph">{label}</div>}
      </div>
    </div>
  );
}

export function MobileShowcase() {
  return (
    <section id="mobile" className="pf-mobile">
      <div className="pf-panel">
        <div className="pf-glow-blob" style={{ top: '10%', right: '5%', width: 700, height: 700 }} />
        <div className="pf-panel-grid" />
        <div data-reveal className="pf-rel">
          <span className="pf-mono" style={{ color: 'rgba(255,255,255,.55)' }}>(03) — mobile</span>
          <SectionTitle top="Apps no" bottom="seu bolso." light className="pf-mobile-title" />
          <p style={{ fontSize: 17, lineHeight: 1.65, color: 'rgba(255,255,255,.66)', marginTop: 28, maxWidth: 460, textWrap: 'pretty' }}>
            Desenvolvo, publico e mantenho apps Android e iOS com React Native e TypeScript — com testes end-to-end automatizados e CI/CD mobile.
          </p>
          <div className="pf-grid2" style={{ marginTop: 36, maxWidth: 460 }}>
            {mobileFeats.map(m => (
              <div key={m.t} className="pf-glass" style={{ padding: '16px 18px', borderRadius: 22, backdropFilter: 'blur(10px)' }}>
                <div style={{ fontSize: 15, fontWeight: 500 }}>{m.t}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,.55)', marginTop: 4 }}>{m.d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="pf-phones">
          <div data-depth="-0.08" style={{ position: 'absolute', transform: 'translateX(-30%) rotate(-8deg)' }}>
            <Phone src={phoneScreens[0]} label="Print do app (tela 1)" />
          </div>
          <div data-depth="0.08" style={{ position: 'absolute', transform: 'translateX(30%) translateY(30px) rotate(6deg)' }}>
            <Phone src={phoneScreens[1]} label="Print do app (tela 2)" glow />
          </div>
          <div data-depth="0.3" className="pf-float" style={{ top: '4%', right: '4%' }}>
            <div data-bob className="pf-float-pill" style={{ background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.18)', backdropFilter: 'blur(12px)' }}> iOS</div>
          </div>
          <div data-depth="0.4" className="pf-float" style={{ bottom: '8%', left: '2%' }}>
            <div data-bob className="pf-float-pill" style={{ background: 'var(--neon)', boxShadow: '0 0 30px var(--neon)' }}>React Native ✦</div>
          </div>
        </div>
      </div>
    </section>
  );
}
