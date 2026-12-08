import { Check, Plus } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { quests, pipeline } from '../../data/portfolio';

export function Process() {
  return (
    <section id="processo" className="pf-processo">
      <div className="pf-wrap">
        <div data-reveal className="pf-head">
          <SectionTitle top="Como eu" bottom="trabalho" />
          <p className="pf-muted" style={{ maxWidth: 360, fontSize: 16, lineHeight: 1.6, textWrap: 'pretty' }}>
            Um processo simples em 4 etapas, com você acompanhando tudo — do primeiro papo ao lançamento.
          </p>
        </div>
        <div className="pf-quests">
          {quests.map((q, i) => {
            const last = i === quests.length - 1;
            const Icon = q.icon;
            return (
              <div key={q.n} data-reveal data-tilt className={`pf-card pf-quest ${last ? 'pf-card--neon' : 'pf-card--soft'}`}>
                <div className="pf-quest-top">
                  <span data-proc-icon className="pf-quest-icon"><Icon size={28} /></span>
                  <span className="pf-quest-line"><span data-proc-line /></span>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 13, opacity: 0.55 }}>{q.n}</span>
                </div>
                <div>
                  <div className="pf-eyebrow">etapa {q.n}</div>
                  <h3>{q.t}</h3>
                  <p>{q.d}</p>
                </div>
                <div className="pf-quest-items">
                  {q.items.map(it => (
                    <div key={it}><span className="pf-check"><Check size={12} strokeWidth={3} /></span>{it}</div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Evolution() {
  return (
    <section id="experiencia" className="pf-exp">
      <div className="pf-wrap">
        <div data-reveal className="pf-exp-aside">
          <SectionTitle top="Minha" bottom="evolução" />
          <p>De suporte técnico a engenheira de software com apps em produção — cada fase desbloqueou uma habilidade nova.</p>
          <div className="pf-mini">
            <div><strong>5</strong><small>fases</small></div>
            <div><strong>2</strong><small>atuais</small></div>
            <div className="is-ink"><strong>2024</strong><small>início</small></div>
          </div>
        </div>

        <div data-pf="pipe" className="pf-pipe">
          <div className="pf-pipe-line" />
          <div data-pf="pipeFill" className="pf-pipe-fill" />
          <div className="pf-pipe-list">
            {pipeline.map(e => {
              const Icon = e.icon;
              return (
                <div key={e.label} data-reveal className={`pf-node ${e.current ? 'is-current' : ''}`}>
                  <span className="pf-node-dot"><Icon size={24} /></span>
                  <div data-tilt className="pf-node-card">
                    <div className="pf-node-top">
                      <span className="pf-node-label">{e.label}</span>
                      <span className="pf-node-period">{e.period}</span>
                    </div>
                    <h3>{e.role}</h3>
                    <div className="pf-node-company">{e.company}</div>
                    <p>{e.desc}</p>
                    <div className="pf-node-tags">{e.tags.map(t => <span key={t}>{t}</span>)}</div>
                  </div>
                </div>
              );
            })}
            <div data-reveal className="pf-node">
              <span data-pf="nextDot" className="pf-node-next"><Plus size={22} /></span>
              <a href="#contato" className="pf-next-link">
                <div>
                  <div className="pf-eyebrow" style={{ color: 'var(--neon)', opacity: 1 }}>próxima fase</div>
                  <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.03em', marginTop: 4 }}>Seu projeto?</div>
                </div>
                <span style={{ fontSize: 20, color: 'var(--neon)' }}>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
