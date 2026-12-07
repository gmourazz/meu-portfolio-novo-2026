import { Link } from 'react-router';
import { LangSwitch } from '@/shared/ui/LangSwitch';

type Props = { back: string; current: string; cta: string; ctaHref: string };

/** Menu em pílula das páginas internas: volta ao portfólio, nome da página atual e um botão de ação. */
export function SubpageHeader({ back, current, cta, ctaHref }: Props) {
  return (
    <header className="pf-header">
      <nav className="pf-nav">
        <Link to="/" data-magnet>{back}</Link>
        <span className="pj-here">{current}</span>
        <Link to={ctaHref} data-magnet className="pf-nav-cta">{cta}</Link>
      </nav>
      <LangSwitch />
    </header>
  );
}
