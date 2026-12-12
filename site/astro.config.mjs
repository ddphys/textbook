import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Make the compiled lesson length available to list pages without author-maintained totals.
function countSteps() {
  return (tree, file) => {
    const titles = new Map();
    const tasks = new Set();
    const fields = new Set();
    function count(node) {
      if (node.type === 'mdxJsxFlowElement') {
        const attr = name => node.attributes.find(a => a.name === name)?.value;
        const id = attr('id');
        if (node.name === 'h3' && typeof id === 'string' && id.startsWith('task-')) {
          titles.set(id.slice(5), node.children.map(c => c.value).join(''));
        }
        if (node.name === 'Answer') {
          if (typeof id !== 'string' || !id || fields.has(id)) file.fail('Проверьте id ответа', node);
          fields.add(id);
          tasks.add(attr('task') ?? id);
        }
      }
      const isStep = node.type === 'mdxJsxFlowElement' && node.name === 'Step';
      return Number(isStep) + (node.children ?? []).reduce((sum, child) => sum + count(child), 0);
    }
    file.data.astro.frontmatter.stepCount = count(tree);
    file.data.astro.frontmatter.tasks = Array.from(tasks, id => ({
      id, title: titles.get(id), anchor: titles.has(id) ? 'task-' + id : id,
    }));
  };
}

// Keep a trailing comma or full stop on the same line as its inline formula.
// Leave the punctuation outside KaTeX so the original TeX and MathML stay intact.
function mathPunctuation() {
  function visit(node) {
    const children = node.children ?? [];
    for (const [i, child] of children.entries()) {
      if (!child.properties?.className?.includes('katex')) {
        visit(child);
        continue;
      }
      const next = children[i + 1];
      const marks = next?.type === 'text' && /^[.,!?:;)»…]+/.exec(next.value)?.[0];
      if (!marks) continue;
      children[i] = {
        type: 'element', tagName: 'span', properties: { className: ['math-with-mark'] },
        children: [child, { type: 'text', value: marks }],
      };
      next.value = next.value.slice(marks.length);
    }
  }
  return visit;
}

export default defineConfig({
  site: 'https://ddphys.github.io',
  base: '/textbook/',
  trailingSlash: 'always',
  output: 'static',
  integrations: [mdx()],
  markdown: { processor: unified({ remarkPlugins: [remarkMath, countSteps], rehypePlugins: [rehypeKatex, mathPunctuation] }) },
});
