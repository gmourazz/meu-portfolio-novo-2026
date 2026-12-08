import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router';

/** Converte o texto dos guias: [texto](/rota) vira link interno e **texto** vira negrito. */
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    if (m[1]) {
      const [path, hash] = m[2].split('#');
      out.push(<Link key={i} to={{ pathname: path, hash: hash ? `#${hash}` : '' }}>{m[1]}</Link>);
    } else {
      out.push(<strong key={i}>{m[3]}</strong>);
    }
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out.map((n, i) => <Fragment key={i}>{n}</Fragment>)}</>;
}
