'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CldImage } from 'next-cloudinary';
import { type IBlogIndexPost } from '@/types/blog';
import { formatDate } from '@/utils/formatters/dateFormatter';
import { ROUTES } from '@/constants/appConstants';

const BlogCard = ({ post }: { post: IBlogIndexPost }) => {
    // If cover is unsplash or external url, we just use img, otherwise CldImage.
    // We'll use a standard Next image or img tag for external URLs.
    const isCloudinary = !post.coverImage.startsWith('http');

    return (
        <article className="group flex flex-col bg-card rounded-xl border border-border hover:border-primary/50 hover:shadow-sm transition-all overflow-hidden">
            {/* Image */}
            <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                <Link
                    href={`${ROUTES.BLOG}/${post.slug}`}
                    aria-label={`Open ${post.title}`}
                    className="absolute inset-0 z-10"
                />
                {isCloudinary ? (
                    <CldImage 
                        src={post.coverImage} 
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                        src={post.coverImage} 
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                )}

                {/* Category Badge */}
                <span className="absolute top-3 left-3 inline-flex items-center px-2 py-1 text-[10px] uppercase tracking-wide font-bold bg-background/80 backdrop-blur-md text-foreground rounded border border-border">
                    {post.category}
                </span>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Content */}
            <div className="flex flex-col p-4 gap-3 flex-1 pb-5">
                {/* Meta */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{formatDate(new Date(post.publishedAt))}</span>
                    <span>·</span>
                    <span>{post.readingTime} min read</span>
                </div>

                {/* Title & Summary */}
                <div className="flex flex-col gap-1.5 flex-1 mt-1">
                    <Link href={`${ROUTES.BLOG}/${post.slug}`} className="block">
                        <h3 className="font-bold text-lg text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                            {post.title}
                        </h3>
                    </Link>
                    {post.summary ? (
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mt-1">
                            {post.summary}
                        </p>
                    ) : null}
                </div>

                {/* Read More */}
                <Link
                    href={`${ROUTES.BLOG}/${post.slug}`}
                    className="flex items-center gap-1 text-sm font-medium text-primary mt-auto pt-4 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    Read article
                    <ArrowUpRight className="w-4 h-4" />
                </Link>
            </div>
        </article>
    );
};

export default BlogCard;
