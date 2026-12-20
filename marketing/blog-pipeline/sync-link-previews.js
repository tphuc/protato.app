#!/usr/bin/env node
/**
 * Scan blog MDX for previewUrl, fetch OG metadata, update link-previews.json.
 *
 * Usage (from repo root):
 *   node marketing/blog-pipeline/sync-link-previews.js
 *   node marketing/blog-pipeline/sync-link-previews.js --force
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.join(__dirname, '../..');
const MDX_DIR = path.join(REPO_ROOT, 'app/blog/markdown');
const CACHE_PATH = path.join(__dirname, 'link-previews.json');

const force = process.argv.includes('--force');

function decodeEntities(value) {
	return value
		.replace(/&amp;/g, '&')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>');
}

function readMetaContent(html, key, attr) {
	const patterns = [
		new RegExp(`<meta[^>]+${attr}=["']${key}["'][^>]+content=["']([^"']+)["']`, 'i'),
		new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+${attr}=["']${key}["']`, 'i'),
	];
	for (const re of patterns) {
		const m = re.exec(html);
		if (m?.[1]) return decodeEntities(m[1].trim());
	}
	return undefined;
}

function parseLinkPreviewFromHtml(html, url) {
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
		fetchedAt: new Date().toISOString().slice(0, 10),
	};
}

async function fetchLinkPreview(url) {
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
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const html = await res.text();
		return parseLinkPreviewFromHtml(html, url);
	} finally {
		clearTimeout(timeout);
	}
}

function loadCache() {
	if (!fs.existsSync(CACHE_PATH)) {
		return { version: 1, entries: {} };
	}
	return JSON.parse(fs.readFileSync(CACHE_PATH, 'utf-8'));
}

function saveCache(cache) {
	fs.writeFileSync(CACHE_PATH, `${JSON.stringify(cache, null, 2)}\n`);
}

function collectPreviewUrls() {
	const urls = new Set();
	for (const file of fs.readdirSync(MDX_DIR).filter((f) => f.endsWith('.mdx'))) {
		const raw = fs.readFileSync(path.join(MDX_DIR, file), 'utf-8');
		const match = /^---\s*([\s\S]*?)\s*---/.exec(raw);
		if (!match) continue;
		const meta = yaml.load(match[1]);
		if (meta?.previewUrl && typeof meta.previewUrl === 'string') {
			urls.add(meta.previewUrl.trim());
		}
	}
	return [...urls];
}

async function main() {
	const cache = loadCache();
	const urls = collectPreviewUrls();
	let updated = 0;

	for (const url of urls) {
		const existing = cache.entries[url];
		if (existing?.image && !force) {
			console.log(`skip (cached): ${url}`);
			continue;
		}
		try {
			console.log(`fetch: ${url}`);
			const preview = await fetchLinkPreview(url);
			cache.entries[url] = {
				...cache.entries[url],
				image: preview.image,
				title: preview.title,
				description: preview.description,
				fetchedAt: preview.fetchedAt,
			};
			updated++;
		} catch (err) {
			console.error(`fail: ${url}`, err.message);
		}
	}

	saveCache(cache);
	console.log(`Done. ${updated} updated, ${urls.length} url(s) in frontmatter.`);
}

main();