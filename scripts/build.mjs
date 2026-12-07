// Build completo: bundle do navegador (dist/), bundle de pré-renderização (dist-ssr/) e o postbuild,
// que usa o segundo para escrever o HTML de cada rota. Os dois builds recebem a mesma hora (BUILD_TIME),
// usada pelas regras de data (ex.: fim da promoção) para o HTML gerado e o navegador concordarem.
import { build } from 'vite';

process.env.BUILD_TIME ||= String(Date.now());

await build();
await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: 'dist-ssr', emptyOutDir: true } });
await import('./postbuild.mjs');
