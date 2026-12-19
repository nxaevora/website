import type { CollectionEntry } from 'astro:content';

const excerpts: Record<string, string> = {
  'site-launch': 'We will share progress updates, a quick start guide and blog posts here.',
};

export const postExcerpt = (post: CollectionEntry<'blog'>): string => excerpts[post.id] ?? post.data.description;
