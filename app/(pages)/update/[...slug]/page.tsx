import { postMetadata } from '@/lib/postMetadata';
import { getSortedPostsData, getTranslations } from '@/lib/posts';
import BlogPostPage from './BlogPostPage';

type Props = { params: Promise<{ slug: string[] }> };

// Keep translations on the same static route so an archive with no
// translated posts still has valid paths to export.
export function generateStaticParams() {
  return getSortedPostsData().flatMap(({ id }) => [
    { slug: [id] },
    ...getTranslations(id).map(lang => ({ slug: [id, lang] })),
  ]);
}

export async function generateMetadata({ params }: Props) {
  const { slug: [id, lang] } = await params;
  return postMetadata(id, lang);
}

export default async function PostPage({ params }: Props) {
  const { slug: [id, lang] } = await params;
  return <BlogPostPage slug={id} lang={lang} translations={getTranslations(id)} />;
}
