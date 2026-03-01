// Blog Types - CMS Configuration System

// ================================
// FAQ TYPES
// ================================

export interface IFaqItem {
    question: string;
    answer: string;
}

// ================================
// CATEGORY TYPES
// ================================

export type BlogCategory =
    | 'training'
    | 'nutrition'
    | 'recovery'
    | 'mindset'
    | 'science'
    | 'gear';

// ================================
// AUTHOR TYPES
// ================================

export interface IBlogAuthor {
    name: string;
    role: string;
    avatar?: string;
}

// ================================
// SEO CONFIGURATION
// ================================

export interface IBlogSEO {
    title: string;
    description: string;
    keywords: Array<string>;
    canonical?: string;
    ogImage?: string;
    ogType?: 'article' | 'website';
    twitterCard?: 'summary' | 'summary_large_image';
    noIndex?: boolean;
}

// ================================
// CONTENT BLOCKS (CMS Components)
// ================================

export type ContentBlockType =
    | 'paragraph'
    | 'heading'
    | 'quote'
    | 'callout'
    | 'bulletList'
    | 'numberList'
    | 'actionBox'
    | 'divider'
    | 'codeBlock'
    | 'image'
    | 'table';

export interface IBaseContentBlock {
    type: ContentBlockType;
    id?: string;
}

export interface IParagraphBlock extends IBaseContentBlock {
    type: 'paragraph';
    content: string;
}

export interface IHeadingBlock extends IBaseContentBlock {
    type: 'heading';
    level: 2 | 3 | 4;
    text: string;
    id?: string;
}

export interface IQuoteBlock extends IBaseContentBlock {
    type: 'quote';
    content: string;
    author?: string;
    source?: string;
}

export interface ICalloutBlock extends IBaseContentBlock {
    type: 'callout';
    variant: 'info' | 'tip' | 'warning';
    content: string;
}

export interface IBulletListBlock extends IBaseContentBlock {
    type: 'bulletList';
    items: Array<string>;
}

export interface INumberListBlock extends IBaseContentBlock {
    type: 'numberList';
    items: Array<string>;
}

export interface IActionBoxBlock extends IBaseContentBlock {
    type: 'actionBox';
    title: string;
    items: Array<string>;
}

export interface IDividerBlock extends IBaseContentBlock {
    type: 'divider';
}

export interface ICodeBlock extends IBaseContentBlock {
    type: 'codeBlock';
    language?: string;
    code: string;
    filename?: string;
}

export interface IImageBlock extends IBaseContentBlock {
    type: 'image';
    src: string;
    alt: string;
    caption?: string;
    width?: number;
    height?: number;
}

export interface ITableBlock extends IBaseContentBlock {
    type: 'table';
    headers: Array<string>;
    rows: Array<Array<string>>;
}

export type ContentBlock =
    | IParagraphBlock
    | IHeadingBlock
    | IQuoteBlock
    | ICalloutBlock
    | IBulletListBlock
    | INumberListBlock
    | IActionBoxBlock
    | IDividerBlock
    | ICodeBlock
    | IImageBlock
    | ITableBlock;

// ================================
// SECTION CONFIGURATION
// ================================

export interface IBlogSection {
    id: string;
    title: string;
    blocks: Array<ContentBlock>;
}

// ================================
// COMPLETE BLOG POST CONFIG
// ================================

export interface IBlogPostConfig {
    slug: string;
    status: 'draft' | 'published' | 'archived';
    seo: IBlogSEO;
    title: string;
    summary: string;
    coverImage: string;
    category: BlogCategory;
    tags: Array<string>;
    author: IBlogAuthor;
    publishedAt: string;
    updatedAt?: string;
    readingTime: number;
    showTableOfContents?: boolean;
    showRelatedPosts?: boolean;
    relatedPostSlugs?: Array<string>;
    sections: Array<IBlogSection>;
    faq?: Array<IFaqItem>;
}

// ================================
// INDEX TYPES (For Listings)
// ================================

export interface IBlogIndexPost {
    slug: string;
    title: string;
    summary: string;
    coverImage: string;
    category: BlogCategory;
    tags: Array<string>;
    author: IBlogAuthor;
    publishedAt: string;
    updatedAt?: string;
    readingTime: number;
    status: 'draft' | 'published' | 'archived';
}

export interface IBlogIndex {
    version: string;
    lastUpdated: string;
    defaultAuthor: IBlogAuthor;
    categories: Record<BlogCategory, { label: string; description: string }>;
    posts: Array<IBlogIndexPost>;
}
