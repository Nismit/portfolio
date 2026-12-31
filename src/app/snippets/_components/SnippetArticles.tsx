import * as production from 'react/jsx-runtime';
import rehypeParse from 'rehype-parse';
import rehypeReact, { type Options } from 'rehype-react';
import { unified } from 'unified';
import Article from '@/components/Article';
import type { Post } from '@/lib/api';
import { markdownToHtml } from '@/lib/transpiler';

const rehypeReactOptions: Options = {
  passNode: true,
  Fragment: production.Fragment,
  jsx: production.jsx,
  jsxs: production.jsxs,
  components: {},
};

const processor = unified()
  .use(rehypeParse, { fragment: true })
  .use(rehypeReact, rehypeReactOptions);

type Props = {
  posts: Post[];
};

export default async function SnippetArticles({ posts }: Props) {
  const contents = await Promise.all(posts.map((post) => markdownToHtml(post.content)));

  return posts.map((post, index) => (
    <Article key={post.slug} post={post}>
      {processor.processSync(contents[index]).result}
    </Article>
  ));
}
