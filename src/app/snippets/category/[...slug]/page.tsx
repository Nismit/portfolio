import type { Metadata } from 'next';
import Typography from '@/components/Typography';
import { getAllCategories, getPostsFromCategory } from '@/lib/api';
import SnippetArticles from '../../_components/SnippetArticles';

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateStaticParams() {
  const allCategories = await getAllCategories();
  return allCategories.map((category) => ({
    slug: [category],
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `Snippets: ${slug[0]}`,
    description: `Code snippets about ${slug[0]}`,
  };
}

export default async function SnippetsCategoryPage({ params }: Props) {
  const { slug } = await params;
  const tag = slug?.[0] ?? '';

  const posts = await getPostsFromCategory(tag);

  return (
    <>
      <Typography variant="headline" component="h1" margin={[0, 0, '4rem', 0]}>
        Snippets
      </Typography>
      <Typography variant="body" component="p" margin={[0, 0, '2rem', 0]}>
        Tag: {tag}
      </Typography>
      <SnippetArticles posts={posts} />
    </>
  );
}
