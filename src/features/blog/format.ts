/** "2026-12-07" -> "7 de dezembro de 2026" (fixo em UTC para o build e o navegador escreverem igual). */
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Âncora de um título: "1. Defina o objetivo" -> "defina-o-objetivo". */
export const anchorOf = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^\d+\.\s*/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
