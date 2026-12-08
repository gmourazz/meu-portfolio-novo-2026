import { useEffect, useRef, useState } from 'react';
import { stackGroups, certTabs, homeCertificates, type CertTab } from '../../data/portfolio';

const INITIAL_CERTS = 5;

function Certificates() {
  const [tab, setTab] = useState<CertTab>('Todos');
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const filtered = tab === 'Todos' ? homeCertificates : homeCertificates.filter(c => c.cat === tab);
  const visible = open ? filtered : filtered.slice(0, INITIAL_CERTS);

  // Reentrada em cascata ao trocar de aba ou expandir
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    listRef.current?.querySelectorAll('.pf-cert').forEach((el, i) => {
      el.animate([{ opacity: 0, transform: 'translateY(14px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: i * 50, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
    });
  }, [tab, open]);

  return (
    <div data-reveal className="pf-card pf-card--ink pf-box pf-certs pf-scan">
      <div className="pf-glow-blob" />
      <div className="pf-box-head">
        <div>
          <span className="pf-pixel" style={{ fontSize: 9, color: 'var(--neon2)', letterSpacing: 0 }}>TROFÉUS</span>
          <h3>Certificados</h3>
        </div>
        <span className="pf-badge">55+</span>
      </div>
      <div className="pf-grid3">
        <div className="pf-glass"><strong>55+</strong><small>desbloqueados</small></div>
        <div className="pf-glass"><strong>200h+</strong><small>de estudo</small></div>
        <div className="pf-glass"><strong>AZ-900</strong><small>Microsoft</small></div>
      </div>
      <div className="pf-tabs" role="tablist">
        {certTabs.map(l => (
          <button key={l} role="tab" aria-selected={tab === l} className={tab === l ? 'is-active' : undefined} onClick={() => { setTab(l); setOpen(false); }}>{l}</button>
        ))}
      </div>
      <div ref={listRef} className="pf-cert-list">
        {visible.map(c => (
          <a key={c.title} href={c.link} target="_blank" rel="noopener noreferrer" className="pf-cert">
            <span className="pf-cert-badge"><img src={c.icon} alt="" loading="lazy" /></span>
            <div style={{ minWidth: 0 }}>
              <div className="pf-cert-title">{c.title}</div>
              <div className="pf-cert-meta">
                <span><span style={{ width: c.bar }} /></span>
                <span>{c.org} · {c.hours}</span>
              </div>
            </div>
            <span className="pf-cert-xp">+{c.xp} XP</span>
          </a>
        ))}
      </div>
      {filtered.length > INITIAL_CERTS && (
        <button className="pf-btn-outline" onClick={() => setOpen(o => !o)}>
          {open ? 'Mostrar menos' : 'Ver todos os troféus →'}
        </button>
      )}
    </div>
  );
}

export function StackAndCerts() {
  const total = stackGroups.reduce((n, g) => n + g.items.length, 0);
  return (
    <section id="stack" className="pf-stack">
      <div className="pf-wrap">
        <div data-reveal className="pf-card pf-card--soft pf-box">
          <div style={{ position: 'absolute', top: -120, right: -120, width: 360, height: 360, borderRadius: '50%', background: 'var(--holo)', filter: 'blur(70px)', opacity: 0.55, pointerEvents: 'none' }} />
          <div className="pf-box-head">
            <div>
              <span className="pf-pixel" style={{ fontSize: 9, color: 'var(--neon)', letterSpacing: 0 }}>INVENTÁRIO</span>
              <h3>Stack</h3>
            </div>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 12, padding: '7px 12px', borderRadius: 999, background: '#fff' }}>(07) · {total} itens</span>
          </div>
          <div className="pf-stack-groups">
            {stackGroups.map(g => (
              <div key={g.title}>
                <div className="pf-stack-title">{g.title}</div>
                <div className="pf-stack-grid">
                  {g.items.map(it => (
                    <div key={it.n} data-stack-chip className="pf-stack-chip">
                      <span data-stack-icon className="pf-stack-icon">
                        {it.icon ? <img src={it.icon} alt="" loading="lazy" /> : <span>{it.glyph}</span>}
                      </span>
                      <span>{it.n}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <Certificates />
      </div>
    </section>
  );
}
