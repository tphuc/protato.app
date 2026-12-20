export type LinkPreview = {
	url: string;
	title?: string;
	description?: string;
	image?: string;
	siteName?: string;
	fetchedAt: string;
};

function decodeEntities(value: string): string {
	return value
		.replace(/&amp;/g, '&')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>');
}

function readMetaContent(html: string, key: string, attr: 'property' | 'name'): string | undefined {
	const patterns = [
		new RegExp(
			`<meta[^>]+${attr}=["']${key}["'][^>]+content=["']([^"']+)["']`,
			'i'
		),
		new RegExp(
			`<meta[^>]+content=["']([^"']+)["'][^>]+${attr}=["']${key}["']`,
			'i'
		),
	];
	for (const re of patterns) {
		const match = re.exec(html);
		if (match?.[1]) return decodeEntities(match[1].trim());
	}
	return undefined;
}

export function parseLinkPreviewFromHtml(html: string, url: string): Omit<LinkPreview, 'fetchedAt'> {
	const titleMatch = /<title[^>]*>([^<]+)<\/title>/i.exec(html);
	const image =
		readMetaContent(html, 'og:image', 'property') ||
		readMetaContent(html, 'og:image:secure_url', 'property') ||
		readMetaContent(html, 'twitter:image', 'name') ||
		readMetaContent(html, 'twitter:image:src', 'name');

	return {
		url,
		title:
			readMetaContent(html, 'og:title', 'property') ||
			(titleMatch?.[1] ? decodeEntities(titleMatch[1].trim()) : undefined),
		description:
			readMetaContent(html, 'og:description', 'property') ||
			readMetaContent(html, 'description', 'name'),
		image: image ? new URL(image, url).href : undefined,
		siteName: readMetaContent(html, 'og:site_name', 'property'),
	};
}

export async function fetchLinkPreview(url: string): Promise<LinkPreview> {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 12_000);
	try {
		const res = await fetch(url, {
			signal: controller.signal,
			headers: {
				'User-Agent':
					'ProtatoBlogPreview/1.0 (+https://protato.app; editorial link preview)',
				Accept: 'text/html,application/xhtml+xml',
			},
			redirect: 'follow',
		});
		if (!res.ok) {
			throw new Error(`HTTP ${res.status}`);
		}
		const html = await res.text();
		const parsed = parseLinkPreviewFromHtml(html, url);
		return { ...parsed, fetchedAt: new Date().toISOString().slice(0, 10) };
	} finally {
		clearTimeout(timeout);
	}
}