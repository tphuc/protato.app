import { NextResponse } from 'next/server';
import { getLastNBlogPosts } from '@/lib/blog';
import { resolveBlogCardImage } from '@/lib/blog-card-image';

export async function GET() {
  try {
    const posts = getLastNBlogPosts(20);
    
    const formattedPosts = posts?.map?.(post => {
      const card = resolveBlogCardImage(post.metadata);
      return {
        title: post.metadata.title,
        summary: post.metadata.summary,
        keywords: post.metadata.keywords,
        publishedAt: post.metadata.publishedAt,
        slug: post.slug,
        image: card.src,
        previewUrl: post.metadata.previewUrl,
      };
    });

    return NextResponse.json(formattedPosts);
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch blog posts' },
      { status: 500 }
    );
  }
}