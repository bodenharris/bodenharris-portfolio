<script lang="ts">
	import { dev } from '$app/env';
	import { BUNCH_SIZE, photoGroups } from '#lib/photos.js';
	import { reveal } from '#lib/reveal.js';

	// Groups without photos are hidden, except on the dev server, which fills empty spots with placeholder prints.
	const groups = photoGroups.filter((group) => dev || group.photos.length > 0);

	// Where each print lands in its bunch (as a share of the bunch's box), and its tilt. The last one sits on top.
	const spots = [
		{ x: '0%', y: '6%', r: '-7deg' },
		{ x: '32%', y: '0%', r: '5deg' },
		{ x: '15%', y: '30%', r: '-2deg' }
	];

	const spot = (index: number) => {
		const { x, y, r } = spots[index];
		return `left: ${x}; top: ${y}; --r: ${r}`;
	};
</script>

<!-- the photo itself is shown as-is: never pixelated -->
{#snippet frame(index: number, content: import('svelte').Snippet)}
	<li
		class="absolute w-[68%] rotate-(--r) transition-[rotate,scale] duration-150 ease-[steps(3)] hover:z-10 hover:rotate-0 hover:scale-110"
		style={spot(index)}
	>
		<div class="pixel-box bg-card p-1.5">
			<div class="aspect-4/3 overflow-hidden">
				{@render content()}
			</div>
		</div>
	</li>
{/snippet}

<div class="grid gap-x-10 gap-y-14 md:grid-cols-3">
	{#each groups as group, groupIndex (group.id)}
		<section aria-labelledby="fun-{group.id}" {@attach reveal(groupIndex * 70)}>
			<h3 id="fun-{group.id}" class="mb-8 text-center text-[clamp(0.8rem,1.2vw,0.95rem)] leading-normal">{group.label}</h3>

			<ul class="relative mx-auto aspect-5/4 w-full max-w-[24rem]">
				{#each group.photos as photo, index (photo.file)}
					{#snippet image()}
						<enhanced:img
							src={photo.src}
							alt={photo.alt}
							sizes="(min-width: 768px) 260px, 70vw"
							loading="lazy"
							class="size-full object-cover"
						/>
					{/snippet}
					{@render frame(index, image)}
				{/each}

				{#if dev}
					{#each { length: BUNCH_SIZE - group.photos.length }, n (n)}
						{#snippet placeholder()}
							<div class="flex size-full flex-col items-center justify-center gap-1 bg-muted p-3 text-center">
								<p class="label-mono text-[1.1rem]">{group.label} photo {group.photos.length + n + 1}</p>
								<p class="font-mono text-[0.95rem] leading-tight text-muted-foreground">
									assets/photos/{group.id}/ (dev only)
								</p>
							</div>
						{/snippet}
						{@render frame(group.photos.length + n, placeholder)}
					{/each}
				{/if}
			</ul>
		</section>
	{/each}
</div>
