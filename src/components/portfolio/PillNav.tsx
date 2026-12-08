import { navItems } from '../../data/portfolio';

export function PillNav({ active }: { active: string }) {
  return (
    <header className="pf-header">
      <nav className="pf-nav" aria-label="Seções">
        {navItems.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'is-active' : undefined}>{label}</a>
        ))}
        <a href="#contato" data-magnet className="pf-nav-cta">Contato</a>
      </nav>
    </header>
  );
}
