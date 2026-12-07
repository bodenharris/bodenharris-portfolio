<script lang="ts">
	import { dev } from '$app/env';
	import { photography } from '#lib/content.js';
	import { hikingPhotos } from '#lib/photos.js';
	import { reveal } from '#lib/reveal.js';

	// Until real photos are listed, the dev server shows empty frames so the layout can be judged.
	const placeholders = dev && hikingPhotos.length === 0 ? 3 : 0;
</script>

<p class="mb-10 max-w-2xl leading-relaxed text-muted-foreground" {@attach reveal()}>{photography.intro}</p>

<ul class="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
	{#each hikingPhotos as photo, index (photo.file)}
		<li {@attach reveal((index % 3) * 70)}>
			<figure>
				<!-- the photo itself is shown as-is: never pixelated -->
				<div class="pixel-box aspect-4/3 overflow-hidden bg-card p-1">
					<enhanced:img
						src={photo.src}
						alt={photo.alt}
						sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
						loading="lazy"
						class="size-full object-cover"
					/>
				</div>
				{#if photo.place || photo.date}
					<figcaption class="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
						{#if photo.place}<span class="font-display text-[0.7rem] leading-normal">{photo.place}</span>{/if}
						{#if photo.date}<span class="label-mono text-[1.2rem]">{photo.date}</span>{/if}
					</figcaption>
				{/if}
			</figure>
		</li>
	{/each}

	{#each { length: placeholders }, index (index)}
		<li {@attach reveal((index % 3) * 70)}>
			<div class="pixel-box flex aspect-4/3 flex-col items-center justify-center gap-4 bg-card p-6 text-center">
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
