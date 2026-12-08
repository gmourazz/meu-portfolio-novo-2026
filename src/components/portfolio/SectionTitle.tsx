type Props = { top: string; bottom: string; light?: boolean; className?: string };

/** Título em escada: `top` na primeira linha, `bottom` deslocado e em neon abaixo. */
export function SectionTitle({ top, bottom, light, className = '' }: Props) {
  return (
    <h2 className={`pf-h2 ${light ? 'pf-h2--light' : ''} ${className}`}>
      <span>
        <span className="pf-h2-a">{top}</span>
        <span className="pf-h2-b">{bottom}</span>
      </span>
    </h2>
  );
}
