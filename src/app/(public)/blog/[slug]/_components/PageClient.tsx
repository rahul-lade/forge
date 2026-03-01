'use client';

import Link from 'next/link';
import { CldImage } from 'next-cloudinary';
import { ArrowLeft, Share2, Calendar, Clock, ChevronRight } from 'lucide-react';

import { type IBlogPostConfig, type ContentBlock } from '@/types/blog';
import { formatDate } from '@/utils/formatters/dateFormatter';
import { ROUTES } from '@/constants/appConstants';
import { Button } from '@/components/ui/button';

interface IPageClientProps {
    post: IBlogPostConfig;
}

const BlockRenderer = ({ block }: { block: ContentBlock }) => {
    switch (block.type) {
        case 'paragraph':
            // In a real app we'd use a markdown parser for `bold`, `italics`, and `links`
            // For now, we'll just render it as text, or simple replacement.
            return <p className="text-muted-foreground leading-relaxed mb-6">{block.content}</p>;
            
        case 'heading':
            if (block.level === 2)
                return <h2 id={block.id} className="text-3xl font-bold mt-12 mb-6 text-foreground">{block.text}</h2>;
            if (block.level === 3)
                return <h3 id={block.id} className="text-2xl font-bold mt-8 mb-4 text-foreground">{block.text}</h3>;
            return <h4 id={block.id} className="text-xl font-bold mt-6 mb-4 text-foreground">{block.text}</h4>;
            
        case 'quote':
            return (
                <blockquote className="border-l-4 border-forge-orange pl-6 py-2 my-8 bg-card rounded-r-lg">
                    <p className="text-xl font-medium italic text-foreground leading-snug">&quot;{block.content}&quot;</p>
                    {(block.author || block.source) ? (
                        <footer className="mt-3 text-sm text-muted-foreground font-medium">
                            &mdash; {block.author} {block.source ? <cite className="opacity-80">({block.source})</cite> : null}
                        </footer>
                    ) : null}
                </blockquote>
            );
            
        case 'callout':
            const bgConfig = {
                info: 'bg-blue-500/10 border-blue-500/20 text-blue-500',
                tip: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500',
                warning: 'bg-amber-500/10 border-amber-500/20 text-amber-500'
            };
            const variantColor = bgConfig[block.variant || 'info'];
            return (
                <div className={`p-4 rounded-lg border ${variantColor} my-6 flex items-start gap-3`}>
                    <div className="flex-1 text-sm font-medium leading-relaxed">{block.content}</div>
                </div>
            );
            
        case 'bulletList':
            return (
                <ul className="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
                    {block.items.map((item, i) => (
                        <li key={i} className="leading-relaxed">{item}</li>
                    ))}
                </ul>
            );
            
        case 'numberList':
            return (
                <ol className="list-decimal pl-6 space-y-2 mb-6 text-muted-foreground">
                    {block.items.map((item, i) => (
                        <li key={i} className="leading-relaxed">{item}</li>
                    ))}
                </ol>
            );

        case 'actionBox':
            return (
                <div className="bg-card border border-border rounded-xl p-6 my-8 shadow-sm">
                    <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                        {block.title}
                    </h4>
                    <ul className="space-y-3">
                        {block.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-muted-foreground">
                                <div className="mt-1 bg-forge-orange/20 text-forge-orange p-1 rounded-full"><ChevronRight className="w-3 h-3" /></div>
                                <span className="leading-relaxed">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            );
            
        case 'divider':
            return <hr className="my-10 border-border" />;

        case 'image':
            return (
                <figure className="my-8 flex flex-col items-center">
                    <div className="relative w-full rounded-xl overflow-hidden bg-muted aspect-video">
                        {!block.src.startsWith('http') ? (
                            <CldImage src={block.src} alt={block.alt} fill className="object-cover" />
                        ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={block.src} alt={block.alt} className="w-full h-full object-cover" loading="lazy" />
                        )}
                    </div>
                    {block.caption ? <figcaption className="mt-3 text-sm text-center text-muted-foreground">{block.caption}</figcaption> : null}
                </figure>
            );
            
        default:
            return null;
    }
};

const PageClient = ({ post }: IPageClientProps) => {
    const isCloudinary = !post.coverImage.startsWith('http');

    return (
        <article className="max-w-4xl mx-auto px-6">
            {/* Breadcrumb */}
            <div className="mb-8">
                <Link href={ROUTES.BLOG} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Blog
                </Link>
            </div>

            {/* Header */}
            <header className="mb-10 text-center sm:text-left">
                <div className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary uppercase tracking-wider text-xs font-bold rounded-full mb-6">
                    {post.category}
                </div>
                
                <h1 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight mb-6">
                    {post.title}
                </h1>
                
                <p className="text-xl text-muted-foreground leading-relaxed mb-8 max-w-3xl">
                    {post.summary}
                </p>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 pt-6 border-t border-border">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-bold border border-border">
                            {post.author.name.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold">{post.author.name}</span>
                            <span className="text-xs text-muted-foreground">{post.author.role}</span>
                        </div>
                    </div>
                    
                    <div className="hidden sm:block w-px h-8 bg-border" />
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground font-medium">
                        <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {formatDate(new Date(post.publishedAt))}</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readingTime} min read</span>
                    </div>

                    <div className="sm:ml-auto">
                        <Button variant="outline" size="sm" className="gap-2" onClick={() => {
                            if (navigator.share) navigator.share({ title: post.title, url: window.location.href });
                            else navigator.clipboard.writeText(window.location.href);
                        }}>
                            <Share2 className="w-4 h-4" /> Share
                        </Button>
                    </div>
                </div>
            </header>

            {/* Hero Image */}
            <div className="relative w-full aspect-[21/9] bg-muted rounded-2xl overflow-hidden mb-12 shadow-md">
                {isCloudinary ? (
                    <CldImage src={post.coverImage} alt={post.title} fill className="object-cover" priority />
                ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
                )}
            </div>

            {/* Content Body */}
            <div className="max-w-3xl mx-auto space-y-4">
                {post.sections.map((section) => (
                    <section key={section.id} id={section.id} className="scroll-mt-24">
                        {section.blocks.map((block, idx) => (
                            <BlockRenderer key={`${section.id}-${idx}`} block={block} />
                        ))}
                    </section>
                ))}

                {/* FAQ Section */}
                {post.faq && post.faq.length > 0 && (
                    <section className="mt-16 pt-10 border-t border-border">
                        <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
                        <div className="space-y-6">
                            {post.faq.map((faq, i) => (
                                <div key={i} className="bg-card border border-border rounded-xl p-6">
                                    <h3 className="text-lg font-bold mb-2">{faq.question}</h3>
                                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* Footer Tags */}
            <div className="max-w-3xl mx-auto mt-12 pt-8 border-t border-border flex flex-wrap gap-2">
                {post.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-muted text-muted-foreground text-xs font-semibold rounded-md border border-border">
                        #{tag}
                    </span>
                ))}
            </div>
        </article>
    );
};

export default PageClient;
