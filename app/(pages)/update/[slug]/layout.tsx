import { postMetadata } from '@/lib/postMetadata';
import { getSortedPostsData } from '@/lib/posts';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return postMetadata((await params).slug);
}

export function generateStaticParams() {
  return getSortedPostsData().map(({ id }: { id: string }) => ({ slug: id }));
}

export default function PostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
