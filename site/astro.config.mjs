import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Make the compiled lesson length available to list pages without author-maintained totals.
function countSteps() {
  return (tree, file) => {
    function count(node) {
      const isStep = node.type === 'mdxJsxFlowElement' && node.name === 'Step';
      return Number(isStep) + (node.children ?? []).reduce((sum, child) => sum + count(child), 0);
    }
    file.data.astro.frontmatter.stepCount = count(tree);
  };
}

export default defineConfig({
  site: 'https://ddphys.github.io',
  base: '/textbook/',
  trailingSlash: 'always',
  output: 'static',
  integrations: [mdx()],
  markdown: { processor: unified({ remarkPlugins: [remarkMath, countSteps], rehypePlugins: [rehypeKatex] }) },
});
