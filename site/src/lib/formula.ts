import katex from 'katex';

const ekran = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Строка с формулами в $…$ → HTML: формулы через KaTeX, остальное экранируется.
export function sFormulami(s: string): string {
  return s
    .split(/(\$[^$]+\$)/)
    .map((kusok) =>
      kusok.startsWith('$') && kusok.endsWith('$') && kusok.length > 2
        ? katex.renderToString(kusok.slice(1, -1), { throwOnError: false })
        : ekran(kusok),
    )
    .join('');
}
