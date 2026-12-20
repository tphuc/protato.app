import Link from 'next/link';
import { cn } from '@/lib/utils';
import { formatDate, type Metadata } from '@/lib/blog';
import { resolveBlogCardImage } from '@/lib/blog-card-image';

export function BlogPostCard({
	slug,
	metadata,
	className,
}: {
	slug: string;
	metadata: Metadata;
	className?: string;
}) {
	const card = resolveBlogCardImage(metadata);
	const colors = metadata.colors?.split?.(',') || [];

	return (
		<Link
			className={cn('relative flex flex-col rounded-3xl overflow-hidden', className)}
			href={`/blog/${slug}`}
		>
			<div
				className="absolute inset-0 z-10 h-full w-full rounded-3xl pointer-events-none"
				style={{
					boxShadow: 'inset 0 0 0 1px rgba(150,150,150,0.2)',
				}}
			/>
			<div className={cn('relative flex flex-col w-full bg-secondary overflow-hidden h-full')}>
				<div
					className="w-full bg-secondary aspect-video relative"
					style={
						!card.src && colors[0]
							? {
									background: `linear-gradient(135deg, ${colors[0] || '#1a1a2e'}, ${colors[1] || colors[0] || '#16213e'})`,
								}
							: undefined
					}
				>
					{card.src ? (
						// eslint-disable-next-line @next/next/no-img-element
						<img
							alt={card.alt}
							src={card.src}
							className="aspect-video w-full h-full object-cover"
						/>
					) : (
						<div className="flex aspect-video w-full items-center justify-center px-6 text-center text-sm text-muted-foreground">
							{metadata.title}
						</div>
					)}
				</div>
				<div className="p-4">
					<h2 className="flex flex-col text-xl font-semibold tracking-tight text-left text-secondary-foreground">
						{metadata.title}
					</h2>
					<p className="w-full text-sm text-left text-muted-foreground tabular-nums">
						{formatDate(metadata.publishedAt, false)}
					</p>
					<p className="line-clamp-2 text-muted-foreground">{metadata.summary}</p>
				</div>
			</div>
		</Link>
	);
}