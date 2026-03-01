import { Metadata } from 'next';
import { getPublishedPostsAction, getCategoryCountsAction } from '@/server/actions/blog.actions';
import PageClient from './_components/PageClient';
import { APP_NAME } from '@/constants/appConstants';

export const metadata: Metadata = {
    title: `Blog | ${APP_NAME}`,
    description: 'Science-backed insights on training, nutrition, and recovery.',
};

const page = async () => {
    const [postsResult, categoryCountsResult] = await Promise.all([
        getPublishedPostsAction({ page: 1, limit: 15, category: 'all' }),
        getCategoryCountsAction(),
    ]);

    return (
        <main className="min-h-screen pt-24 pb-16 px-6 max-w-6xl mx-auto">
            <PageClient 
                initialPosts={postsResult.posts}
                initialHasMore={postsResult.hasMore}
                totalPosts={postsResult.total}
                categoryCounts={categoryCountsResult}
            />
        </main>
    );
};

export default page;
