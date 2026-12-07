<script lang="ts">
	import { photography } from '#lib/content.js';
	import { backdropPhotos } from '#lib/photos.js';

	let current = $state(0);

	// Steps to the next photo on a timer; holds still with reduced motion, a single photo, or a hidden tab.
	function cycle() {
		if (backdropPhotos.length < 2) return;
		const reduced = matchMedia('(prefers-reduced-motion: reduce)');
		const timer = setInterval(() => {
			if (reduced.matches || document.hidden) return;
			current = (current + 1) % backdropPhotos.length;
		}, photography.backdropSeconds * 1000);
		return () => clearInterval(timer);
	}
</script>

<!--
	The hiking photos behind the page, softened by --veil so the panels stay readable.
	They fade in frame by frame, like the rest of the site. With no photos the page is a plain colour.
-->
{#if backdropPhotos.length}
	<div class="pointer-events-none fixed inset-0" aria-hidden="true" {@attach cycle}>
		{#each backdropPhotos as src, index (index)}
			<enhanced:img
				{src}
				alt=""
				sizes="100vw"
				fetchpriority={index === 0 ? 'high' : 'low'}
				class={[
					'absolute inset-0 size-full object-cover transition-opacity duration-1200 ease-[steps(6)]',
					index === current ? 'opacity-100' : 'opacity-0'
				]}
			/>
		{/each}
		<div class="absolute inset-0 bg-(--veil)"></div>
	</div>
{/if}
