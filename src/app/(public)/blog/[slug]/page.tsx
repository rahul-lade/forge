import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { APP_NAME, ROUTES } from '@/constants/appConstants';
import { getPostBySlugAction } from '@/server/actions/blog.actions';
import PageClient from './_components/PageClient';

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const p = await params;
    const post = await getPostBySlugAction(p.slug);
    
    if (!post) {
        return {
            title: `Not Found | ${APP_NAME}`,
        };
    }

    const seoUrl = `${process.env.NEXT_PUBLIC_APP_URL || ''}${ROUTES.BLOG}/${post.slug}`;

    return {
        title: post.seo.title,
        description: post.seo.description,
        keywords: post.seo.keywords.join(', '),
        alternates: {
            canonical: post.seo.canonical || seoUrl,
        },
        openGraph: {
            title: post.seo.title,
            description: post.seo.description,
            type: post.seo.ogType || 'article',
            url: seoUrl,
            images: [
                {
                    url: post.seo.ogImage || post.coverImage,
                    width: 1200,
                    height: 630,
                    alt: post.seo.title,
                }
            ],
            siteName: APP_NAME,
        },
        twitter: {
            card: post.seo.twitterCard || 'summary_large_image',
            title: post.seo.title,
            description: post.seo.description,
            images: [post.seo.ogImage || post.coverImage],
        },
        robots: {
            index: post.seo.noIndex ? false : true,
            follow: post.seo.noIndex ? false : true,
        }
    };
}

const page = async ({ params }: Props) => {
    const p = await params;
    const post = await getPostBySlugAction(p.slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="min-h-screen pt-24 pb-20">
            <PageClient post={post} />
        </main>
    );
};

export default page;
