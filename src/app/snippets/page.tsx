import type { Metadata } from 'next';
import Categories from '@/components/Categories';
import Typography from '@/components/Typography';
import { getAllPosts } from '@/lib/api';
import SnippetArticles from './_components/SnippetArticles';

export const metadata: Metadata = {
  title: 'Snippets',
  description: 'Useful code snippets from work and personal projects',
};

export default async function SnippetsPage() {
  const posts = await getAllPosts();

  const allCategories = posts
    .map((post) => post.category)
    .filter((category): category is string => !!category);
  const categories = [...new Set(allCategories)];

  return (
    <>
      <Typography variant="headline" component="h1" margin={[0, 0, '4rem', 0]}>
        Snippets
      </Typography>
      <Typography variant="body" component="p" margin={[0, 0, '2rem', 0]}>
        I&#39;m putting together some useful snippets that I&#39;ve used in my work and personal
        projects, either because I can&#39;t remember them myself or because I&#39;ve left notes in
        various places.
      </Typography>
      <Categories categories={categories} />
      <SnippetArticles posts={posts} />
    </>
  );
}
