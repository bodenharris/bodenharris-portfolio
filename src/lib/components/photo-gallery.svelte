<script lang="ts">
	import { dev } from '$app/env';
	import { hikingPhotos } from '#lib/photos.js';
	import { reveal } from '#lib/reveal.js';

	// Until real photos are listed, the dev server shows empty frames so the layout can be judged.
	const placeholders = dev && hikingPhotos.length === 0 ? 4 : 0;

	// Photos are scattered like prints tossed on a table: staggered columns, and each print gets a width,
	// a sideways nudge, a drop and a tilt from this repeating pattern, so the layout is the same on every visit.
	const pattern = [
		{ w: '92%', x: '0%', y: '0rem', r: '-3deg' },
		{ w: '78%', x: '18%', y: '2.5rem', r: '2.5deg' },
		{ w: '100%', x: '0%', y: '4rem', r: '-1.5deg' },
		{ w: '84%', x: '12%', y: '1rem', r: '3.5deg' },
		{ w: '88%', x: '4%', y: '3rem', r: '-2.5deg' },
		{ w: '80%', x: '14%', y: '0.5rem', r: '1.5deg' }
	];

	function scatter(index: number) {
		const { w, x, y, r } = pattern[index % pattern.length];
		return `--w: ${w}; --x: ${x}; --y: ${y}; --r: ${r}`;
	}
</script>

<ul class="gap-x-10 py-4 sm:columns-2 lg:columns-3">
	{#each hikingPhotos as photo, index (photo.file)}
		<li
			class="relative mb-12 break-inside-avoid pt-(--y) max-sm:pt-0"
			style={scatter(index)}
			{@attach reveal((index % 3) * 70)}
		>
			<!-- a print: the photo in a pixel frame, captioned on its bottom margin. The photo is never pixelated. -->
			<figure
				class="pixel-box ml-(--x) w-(--w) rotate-(--r) bg-card p-2 pb-3 transition-[rotate,scale] duration-150 ease-[steps(3)] hover:relative hover:z-10 hover:rotate-0 hover:scale-105 max-sm:ml-0 max-sm:w-full"
			>
				<enhanced:img
					src={photo.src}
					alt={photo.alt}
					sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
					loading="lazy"
					class="block h-auto w-full"
				/>
				{#if photo.place || photo.date}
					<figcaption class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1 pt-3">
						{#if photo.place}<span class="font-display text-[0.62rem] leading-normal">{photo.place}</span>{/if}
						{#if photo.date}<span class="label-mono text-[1.1rem]">{photo.date}</span>{/if}
					</figcaption>
				{/if}
			</figure>
		</li>
	{/each}

	{#each { length: placeholders }, index (index)}
		<li
			class="relative mb-12 break-inside-avoid pt-(--y) max-sm:pt-0"
			style={scatter(index)}
			{@attach reveal((index % 3) * 70)}
		>
			<div class="pixel-box ml-(--x) flex aspect-4/3 w-(--w) rotate-(--r) max-sm:ml-0 max-sm:w-full flex-col items-center justify-center gap-4 bg-card p-6 text-center">
				<!-- a two-peak ridge, drawn in hard pixel steps -->
				<svg viewBox="0 0 24 10" class="w-24 text-line" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">
					<path d="M0 10V9h1V8h1V7h1V6h1V5h1V4h1V3h1V2h1v1h1v1h1v1h1V4h1V3h1V2h1V1h1V0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1z" />
				</svg>
				<p class="label-mono text-[1.2rem]">Photo slot {index + 1}</p>
				<p class="font-mono text-[1.05rem] leading-tight text-muted-foreground">
					Add images to src/lib/assets/hiking and list them in content.ts (dev only)
				</p>
			</div>
		</li>
	{/each}
</ul>
