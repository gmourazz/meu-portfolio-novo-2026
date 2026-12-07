/**
 * Dados estruturados da página, dentro do próprio HTML (o Google aceita JSON-LD no <body>). Assim eles já vêm
 * na página pré-renderizada, sem depender de JavaScript. `<` vira < para o texto não fechar o <script>.
 */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
