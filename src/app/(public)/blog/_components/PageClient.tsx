'use client';

import { useState, useTransition, useEffect, useRef, useCallback } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { type IBlogIndexPost, type BlogCategory } from '@/types/blog';
import { getPublishedPostsAction } from '@/server/actions/blog.actions';
import { cn } from '@/lib/utils';
import BlogCard from './BlogCard';

interface IPageClientProps {
    initialPosts: IBlogIndexPost[];
    initialHasMore: boolean;
    totalPosts: number;
    categoryCounts: Record<string, number>;
}

const POSTS_PER_PAGE = 15;

const categoryList = [
    { id: 'all', label: 'All' },
    { id: 'training', label: 'Training' },
    { id: 'nutrition', label: 'Nutrition' },
    { id: 'recovery', label: 'Recovery' },
    { id: 'mindset', label: 'Mindset' },
    { id: 'science', label: 'Science' },
    { id: 'gear', label: 'Gear' },
];

const PageClient = ({ initialPosts, initialHasMore, categoryCounts }: IPageClientProps) => {
    const [posts, setPosts] = useState<IBlogIndexPost[]>(initialPosts);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<BlogCategory | 'all'>('all');
    
    const [hasMore, setHasMore] = useState(initialHasMore);
    const [page, setPage] = useState(1);
    const [isPending, startTransition] = useTransition();

    const sentinelRef = useRef<HTMLDivElement>(null);
    const isInitialMount = useRef(true);
    const prevFilters = useRef({ search: '', category: 'all' as BlogCategory | 'all' });

    const fetchPosts = useCallback(async (pageNum: number, search: string, cat: BlogCategory | 'all', isLoadMore: boolean) => {
        startTransition(async () => {
            const result = await getPublishedPostsAction({
                page: pageNum,
                limit: POSTS_PER_PAGE,
                search: search || undefined,
                category: cat
            });

            if (isLoadMore) {
                setPosts(prev => [...prev, ...result.posts]);
            } else {
                setPosts(result.posts);
            }

            setHasMore(result.hasMore);
            setPage(pageNum);
        });
    }, []);

    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        if (prevFilters.current.search === searchQuery && prevFilters.current.category === selectedCategory) return;
        
        prevFilters.current = { search: searchQuery, category: selectedCategory };
        const timer = setTimeout(() => {
            fetchPosts(1, searchQuery, selectedCategory, false);
        }, 300); // debounce search

        return () => clearTimeout(timer);
    }, [searchQuery, selectedCategory, fetchPosts]);

    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry?.isIntersecting && hasMore && !isPending) {
                    fetchPosts(page + 1, searchQuery, selectedCategory, true);
                }
            },
            { rootMargin: '300px' }
        );

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [hasMore, isPending, page, searchQuery, selectedCategory, fetchPosts]);

    return (
        <div className="flex flex-col gap-8">
            {/* Header & Search */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="max-w-2xl">
                    <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">
                        The Forge <span className="text-forge-orange">Blog</span>
                    </h1>
                    <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
                        Science-backed protocols, training methodologies, and nutrition strategies to build an elite physique and unbreakable discipline.
                    </p>
                </div>
                
                <div className="relative w-full md:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search articles..."
                        className="w-full h-11 pl-10 pr-4 bg-card border border-border rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                    />
                </div>
            </div>

            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide border-b border-border/50">
                {categoryList.map((cat) => {
                    const isSelected = selectedCategory === cat.id;
                    const count = categoryCounts[cat.id] ?? 0;
                    return (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id as BlogCategory | 'all')}
                            className={cn(
                                'flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap border-b-2',
                                isSelected 
                                    ? 'border-primary text-foreground bg-primary/5' 
                                    : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'
                            )}
                        >
                            {cat.label}
                            <span className={cn(
                                'text-[10px] px-1.5 py-0.5 rounded-full font-bold',
                                isSelected ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                            )}>
                                {count}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Posts Grid */}
            {posts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <BlogCard key={post.slug} post={post} />
                    ))}
                </div>
            ) : isPending ? (
                <div className="py-20 flex justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
            ) : (
                <div className="py-20 text-center flex flex-col items-center justify-center">
                    <p className="text-lg font-medium">No articles found</p>
                    <p className="text-muted-foreground mt-2 max-w-sm">We couldn&apos;t find any articles matching your search or selected category.</p>
                </div>
            )}

            {/* Infinite Scroll Sentinel */}
            <div ref={sentinelRef} className="py-8 flex justify-center">
                {isPending && posts.length > 0 ? (
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm">Loading more...</span>
                    </div>
                ) : hasMore ? (
                    <span className="text-sm text-muted-foreground">Scroll for more</span>
                ) : posts.length > POSTS_PER_PAGE ? (
                    <span className="text-sm text-muted-foreground">You&apos;ve reached the end</span>
                ) : null}
            </div>
        </div>
    );
};

export default PageClient;
