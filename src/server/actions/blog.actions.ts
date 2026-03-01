'use server';

import { readFile } from 'fs/promises';
import path from 'path';
import { type IBlogIndex, type IBlogPostConfig, type BlogCategory, type IBlogIndexPost } from '@/types/blog';

// ================================
// FILE PATHS
// ================================

const CONTENT_DIR = path.join(process.cwd(), 'src/content');
const BLOG_INDEX_PATH = path.join(CONTENT_DIR, 'blog-index.json');
const BLOGS_DIR = path.join(CONTENT_DIR, 'blogs');

// ================================
// INDEX OPERATIONS
// ================================

const readBlogIndex = async (): Promise<IBlogIndex | null> => {
    try {
        const content = await readFile(BLOG_INDEX_PATH, 'utf-8');
        return JSON.parse(content) as IBlogIndex;
    } catch (error) {
        console.error('Failed to read blog-index.json:', error);
        return null;
    }
};

// ================================
// CONTENT FILE OPERATIONS
// ================================

const readBlogContent = async (slug: string): Promise<Omit<IBlogPostConfig, keyof IBlogIndexPost> | null> => {
    try {
        const filePath = path.join(BLOGS_DIR, `${slug}.json`);
        const content = await readFile(filePath, 'utf-8');
        return JSON.parse(content);
    } catch (error) {
        console.error(`Failed to read blog content: ${slug}`, error);
        return null;
    }
};

// ================================
// GET SINGLE POST 
// ================================

export const getPostBySlugAction = async (slug: string): Promise<IBlogPostConfig | null> => {
    try {
        const index = await readBlogIndex();
        if (!index) return null;

        const indexPost = index.posts.find((p) => p.slug === slug);
        if (!indexPost || indexPost.status !== 'published') return null;

        const content = await readBlogContent(slug);
        if (!content) return null;

        const post: IBlogPostConfig = { ...indexPost, ...content } as IBlogPostConfig;
        return post;
    } catch (error) {
        console.error('Failed to get blog post:', error);
        return null;
    }
};

// ================================
// PAGINATED POSTS
// ================================

export interface IPaginatedPostsParams {
    page?: number;
    limit?: number;
    search?: string;
    category?: BlogCategory | 'all';
}

export interface IPaginatedPostsResult {
    posts: Array<IBlogIndexPost>;
    hasMore: boolean;
    total: number;
    page: number;
}

export const getPublishedPostsAction = async (params: IPaginatedPostsParams = {}): Promise<IPaginatedPostsResult> => {
    try {
        const index = await readBlogIndex();
        if (!index) return { posts: [], hasMore: false, total: 0, page: 1 };

        const { page = 1, limit = 15, search = '', category = 'all' } = params;

        // Get all published posts
        let posts = index.posts.filter((p) => p.status === 'published');

        // Apply category filter
        if (category && category !== 'all') {
            posts = posts.filter((p) => p.category === category);
        }

        // Apply search filter
        if (search.trim()) {
            const q = search.toLowerCase().trim();
            posts = posts.filter((p) =>
                p.title.toLowerCase().includes(q) ||
                p.summary.toLowerCase().includes(q) ||
                p.tags.some((t) => t.toLowerCase().includes(q))
            );
        }

        const total = posts.length;
        const offset = (page - 1) * limit;
        const paginatedPosts = posts.slice(offset, offset + limit);
        const hasMore = offset + paginatedPosts.length < total;

        return {
            posts: paginatedPosts,
            hasMore,
            total,
            page
        };
    } catch (error) {
        console.error('Error in getPublishedPostsAction:', error);
        return { posts: [], hasMore: false, total: 0, page: 1 };
    }
};

// ================================
// CATEGORY CONFIG (for UI)
// ================================

export const getCategoryCountsAction = async (): Promise<Record<string, number>> => {
    try {
        const index = await readBlogIndex();
        if (!index) return { all: 0 };

        const publishedPosts = index.posts.filter((p) => p.status === 'published');
        const counts: Record<string, number> = { all: publishedPosts.length };

        publishedPosts.forEach((post) => {
            counts[post.category] = (counts[post.category] ?? 0) + 1;
        });

        return counts;
    } catch (error) {
        console.error('Error fetching category counts:', error);
        return { all: 0 };
    }
};

export const getCategoriesAction = async () => {
    try {
        const index = await readBlogIndex();
        if (!index) return null;
        return index.categories;
    } catch {
        return null;
    }
};
