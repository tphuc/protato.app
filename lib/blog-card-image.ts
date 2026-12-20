import fs from 'fs';
import path from 'path';
import type { Metadata } from '@/lib/blog';

type PreviewCacheFile = {
	version: number;
	entries: Record<
		string,
		{
			image?: string;
			title?: string;
			description?: string;
			fetchedAt?: string;
			/** Protato-owned URL after webp + Cloudinary (preferred on site) */
			cardImage?: string;
		}
	>;
};

const CACHE_PATH = path.join(
	process.cwd(),
	'marketing/blog-pipeline/link-previews.json'
);

let cacheMemo: PreviewCacheFile | null = null;

function loadPreviewCache(): PreviewCacheFile {
	if (cacheMemo) return cacheMemo;
	if (!fs.existsSync(CACHE_PATH)) {
		cacheMemo = { version: 1, entries: {} };
		return cacheMemo;
	}
	try {
		cacheMemo = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf-8')) as PreviewCacheFile;
	} catch {
		cacheMemo = { version: 1, entries: {} };
	}
	return cacheMemo;
}

export type BlogCardImage = {
	src?: string;
	alt: string;
	source: 'image' | 'preview-cache' | 'preview-remote' | 'none';
	previewUrl?: string;
};

/** Hero for blog index: owned `image`, then cached preview card, then remote og:image. */
export function resolveBlogCardImage(metadata: Metadata): BlogCardImage {
	const alt = metadata.title;
	if (metadata.image) {
		return { src: metadata.image, alt, source: 'image' };
	}
	const previewUrl = metadata.previewUrl?.trim();
	if (!previewUrl) {
		return { alt, source: 'none' };
	}
	const entry = loadPreviewCache().entries[previewUrl];
	if (entry?.cardImage) {
		return {
			src: entry.cardImage,
			alt: entry.title || alt,
			source: 'preview-cache',
			previewUrl,
		};
	}
	if (entry?.image) {
		return {
			src: entry.image,
			alt: entry.title || alt,
			source: 'preview-remote',
			previewUrl,
		};
	}
	return { alt, source: 'none', previewUrl };
}

export function getPreviewCachePath(): string {
	return CACHE_PATH;
}