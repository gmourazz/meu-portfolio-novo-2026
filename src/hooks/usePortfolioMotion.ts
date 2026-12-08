import { useEffect, useRef, type RefObject } from 'react';

const EASE = 'cubic-bezier(.16,1,.3,1)';
const BURST_COLORS = ['oklch(0.6 0.27 300)', '#ff8ad8', '#7fdcff', '#fff0a8'];

function burst(root: HTMLElement, x: number, y: number) {
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('span');
    const s = 5 + Math.random() * 6;
    const c = BURST_COLORS[i % 4];
    p.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${c};z-index:70;pointer-events:none;border-radius:2px;box-shadow:0 0 8px ${c}`;
    root.appendChild(p);
    const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.4;
    const d = 40 + Math.random() * 60;
    const anim = p.animate(
      [
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d + 20}px)) scale(0) rotate(180deg)`, opacity: 0 },
      ],
      { duration: 650 + Math.random() * 300, easing: EASE },
    );
    anim.onfinish = () => p.remove();
  }
}

/**
 * Toda a camada de movimento da home: marquees, parallax, tilt, ímãs, scroll horizontal
 * dos projetos, revelação no scroll, barra de progresso/XP e detecção de seção ativa.
 * Elementos são encontrados por `data-pf="..."` e atributos `data-*` dentro do root.
 */
export function usePortfolioMotion(
  rootRef: RefObject<HTMLElement>,
  motion: boolean,
  onSection: (id: string) => void,
) {
  const onSectionRef = useRef(onSection);
  onSectionRef.current = onSection;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const $ = <T extends HTMLElement = HTMLElement>(name: string) => root.querySelector<T>(`[data-pf="${name}"]`);
    const $$ = (sel: string) => Array.from(root.querySelectorAll<HTMLElement>(sel));
    const anims: Animation[] = [];
    const cleanups: (() => void)[] = [];
    const add = (el: Element | null, kf: Keyframe[], o: KeyframeAnimationOptions) => {
      if (!el) return null;
      const a = el.animate(kf, o);
      anims.push(a);
      return a;
    };
    const listen = (t: EventTarget, ev: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn, opts);
      cleanups.push(() => t.removeEventListener(ev, fn));
    };

    // ---- relógio (sempre) ----
    const clock = $('clock');
    const tick = () => {
      if (clock) clock.textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
    };
    tick();
    const clockT = window.setInterval(tick, 15000);

    // ---- loops decorativos ----
    if (motion) {
      add($('dot'), [{ opacity: 1 }, { opacity: 0.35 }, { opacity: 1 }], { duration: 1600, iterations: Infinity });
      add($('marquee'), [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: 36000, iterations: Infinity });
      add($('chips'), [{ transform: 'translateX(-50%)' }, { transform: 'translateX(0)' }], { duration: 30000, iterations: Infinity });
      add($('chips2'), [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: 34000, iterations: Infinity });
      $$('[data-chip-icon]').forEach((el, i) => add(el, [{ transform: 'rotate(0deg) scale(1)' }, { transform: 'rotate(-10deg) scale(1.12)' }, { transform: 'rotate(8deg) scale(1)' }, { transform: 'rotate(0deg) scale(1)' }], { duration: 2400 + (i % 4) * 400, iterations: Infinity, easing: 'ease-in-out', delay: -i * 310 }));

      const r1 = add($('reviews'), [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: 70000, iterations: Infinity });
      const r2 = add($('reviews2'), [{ transform: 'translateX(-50%)' }, { transform: 'translateX(0)' }], { duration: 80000, iterations: Infinity });
      const wrap = $('reviewsWrap');
      if (wrap) {
        listen(wrap, 'mouseenter', () => { r1?.pause(); r2?.pause(); });
        listen(wrap, 'mouseleave', () => { r1?.play(); r2?.play(); });
      }

      $$('[data-bob]').forEach((el, i) => {
        const base = el.style.transform || '';
        add(el, [{ transform: `${base} translateY(0)` }, { transform: `${base} translateY(-18px)` }, { transform: `${base} translateY(0)` }], { duration: 4200 + i * 700, iterations: Infinity, easing: 'ease-in-out', delay: -i * 900 });
      });
      $$('[data-spin]').forEach(el => add(el, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 22000, iterations: Infinity }));
      $$('[data-stack-icon]').forEach((el, i) => add(el, [{ transform: 'translateY(0) rotate(0deg)' }, { transform: 'translateY(-4px) rotate(-4deg)' }, { transform: 'translateY(0) rotate(0deg)' }], { duration: 2600 + (i % 5) * 300, iterations: Infinity, easing: 'ease-in-out', delay: -i * 230 }));
      $$('[data-stack-chip]').forEach(chip => listen(chip, 'mouseenter', () => {
        const icon = chip.querySelector('[data-stack-icon]');
        const target = icon?.firstElementChild ?? icon;
        target?.animate([{ transform: 'scale(1) rotate(0)' }, { transform: 'scale(1.35) rotate(-14deg) translateY(-6px)', offset: 0.35 }, { transform: 'scale(.92) rotate(8deg)', offset: 0.65 }, { transform: 'scale(1) rotate(0)' }], { duration: 650, easing: 'cubic-bezier(.34,1.56,.64,1)' });
      }));
      $$('[data-proc-line]').forEach((el, i) => add(el, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)', offset: 0.6 }, { transform: 'scaleX(1)' }], { duration: 2400, iterations: Infinity, delay: i * 600, easing: EASE }));
      $$('[data-proc-icon]').forEach((el, i) => add(el, [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(-5px) rotate(-6deg)' }, { transform: 'translateY(0) rotate(0)' }], { duration: 3000, iterations: Infinity, delay: -i * 700, easing: 'ease-in-out' }));
      add($('nextDot'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 8000, iterations: Infinity });
    }

    // ---- scroll ----
    const progress = $('progress'), xp = $('xp'), hud = $('hud'), stats = $('stats');
    const name1 = $('name1'), name2 = $('name2'), manifesto = $('manifesto');
    const pipe = $('pipe'), pipeFill = $('pipeFill');
    const hsec = $('hsec'), sticky = $('sticky'), track = $('track'), hbar = $('hbar');
    const words = $$('[data-word]');
    const depths = $$('[data-depth]').map(el => ({ el, d: parseFloat(el.dataset.depth!), base: el.style.transform || '' }));
    const magnets = $$('[data-magnet]');
    magnets.forEach(m => { m.style.transition = `transform .5s ${EASE}`; });
    let barsOn = false;
    let hExtra = 0;
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY, vh = window.innerHeight;
        const docH = document.documentElement.scrollHeight - vh;
        const prog = docH > 0 ? Math.min(1, y / docH) : 0;
        if (progress) progress.style.transform = `scaleX(${prog})`;
        if (xp) xp.style.transform = `scaleX(${prog})`;
        hud?.classList.toggle('is-on', y > vh * 0.6);
        if (!barsOn && stats && stats.getBoundingClientRect().top < vh * 0.9) {
          barsOn = true;
          $$('[data-bar]').forEach(b => { b.style.width = b.dataset.bar + '%'; });
        }
        if (!motion) return;
        if (y < vh * 1.2) {
          if (name1) name1.style.transform = `translateX(${-y * 0.35}px)`;
          if (name2) name2.style.transform = `translateX(${y * 0.25}px)`;
        }
        depths.forEach(({ el, d, base }) => {
          const r = el.parentElement!.getBoundingClientRect();
          const c = r.top + r.height / 2 - vh / 2;
          el.style.transform = `${base} translateY(${-c * d}px)`;
        });
        if (manifesto && words.length) {
          const r = manifesto.getBoundingClientRect();
          const lit = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height * 0.75))) * words.length;
          words.forEach((w, i) => { w.style.opacity = i < lit ? '1' : '0.14'; });
        }
        if (pipe && pipeFill) {
          const r = pipe.getBoundingClientRect();
          pipeFill.style.transform = `scaleY(${Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height))})`;
        }
        if (hsec && track && hExtra) {
          const r = hsec.getBoundingClientRect();
          const p = Math.max(0, Math.min(1, -r.top / (r.height - vh)));
          track.style.transform = `translateX(${-p * hExtra}px)`;
          if (hbar) hbar.style.transform = `scaleX(${0.08 + p * 0.92})`;
        }
      });
    };

    // Projetos: no desktop a seção ganha altura extra e o scroll vertical move o trilho na horizontal
    const onResize = () => {
      const iw = window.innerWidth;
      if (hsec && sticky && track) {
        if (iw >= 900 && motion) {
          hExtra = Math.max(0, track.scrollWidth - iw);
          hsec.style.height = `${hExtra + window.innerHeight}px`;
          sticky.style.overflowX = 'hidden';
          sticky.style.height = '100vh';
        } else {
          hExtra = 0;
          hsec.style.height = '';
          sticky.style.overflowX = 'auto';
          sticky.style.height = '';
          track.style.transform = '';
        }
      }
      onScroll();
    };

    // ---- ponteiro: tilt 3D, botões magnéticos, partículas ----
    let curTilt: HTMLElement | null = null;
    const onMove = (e: Event) => {
      const ev = e as MouseEvent;
      const t = (ev.target as Element).closest<HTMLElement>('[data-tilt]');
      if (curTilt && curTilt !== t) { curTilt.style.transform = ''; curTilt = null; }
      if (t) {
        const r = t.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5, yv = (ev.clientY - r.top) / r.height - 0.5;
        t.style.transform = `perspective(1000px) rotateX(${(-yv * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) scale(1.015)`;
        curTilt = t;
      }
      magnets.forEach(mg => {
        const r = mg.getBoundingClientRect();
        const dx = ev.clientX - (r.left + r.width / 2), dy = ev.clientY - (r.top + r.height / 2);
        const R = Math.max(r.width, r.height) * 0.9 + 40;
        mg.style.transform = Math.hypot(dx, dy) < R ? `translate(${dx * 0.28}px,${dy * 0.35}px)` : '';
      });
    };
    const onLeave = () => {
      if (curTilt) { curTilt.style.transform = ''; curTilt = null; }
      magnets.forEach(mg => { mg.style.transform = ''; });
    };

    listen(window, 'scroll', onScroll, { passive: true });
    listen(window, 'resize', onResize);
    if (motion) {
      listen(root, 'mousemove', onMove);
      listen(root, 'mouseleave', onLeave);
      listen(root, 'pointerdown', e => burst(root, (e as PointerEvent).clientX, (e as PointerEvent).clientY));
    }
    onResize();
    const lateResize = window.setTimeout(onResize, 800);

    // ---- revelação no scroll (só o que começa abaixo da dobra) ----
    let revealObs: IntersectionObserver | undefined;
    if (motion) {
      const vh = window.innerHeight;
      revealObs = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        revealObs!.unobserve(en.target);
        en.target.animate([{ opacity: 0, transform: 'translateY(60px)', filter: 'blur(10px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 1000, easing: EASE });
      }), { threshold: 0.06 });
      $$('[data-reveal]').filter(el => el.getBoundingClientRect().top > vh).forEach(el => revealObs!.observe(el));
    }

    // ---- seção ativa ----
    const secObs = new IntersectionObserver(
      entries => entries.forEach(en => { if (en.isIntersecting) onSectionRef.current(en.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    $$('section[id]').forEach(s => secObs.observe(s));

    return () => {
      anims.forEach(a => a.cancel());
      cleanups.forEach(fn => fn());
      clearInterval(clockT);
      clearTimeout(lateResize);
      cancelAnimationFrame(raf);
      revealObs?.disconnect();
      secObs.disconnect();
    };
  }, [rootRef, motion]);
}
