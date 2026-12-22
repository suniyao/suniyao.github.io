import { postMetadata } from '@/lib/postMetadata';
import PostPage from '../page';

export async function generateMetadata({ params }: { params: Promise<{ slug: string; lang: string }> }) {
  const { slug, lang } = await params;
  return postMetadata(slug, lang);
}

export function generateStaticParams({ params }: { params: { slug: string } }) { return params.slug === 'endless-rain' ? [{ lang: 'en' }, { lang: 'trch' }] : []; }

export default async function TranslatedPostPage({ params }: { params: Promise<{ lang: string }> }) { const { lang } = await params; return <>{lang === 'en' && <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Spectral:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&display=swap" />}<PostPage /></>; }
