<script lang="ts">
	import { backdrop } from '#lib/photos.js';
</script>

<!-- The page is a plain colour; if content.ts names a backdrop photo, it sits behind everything, softened by --veil. -->
{#if backdrop}
	<div class="pointer-events-none fixed inset-0" aria-hidden="true">
		<enhanced:img src={backdrop} alt="" sizes="100vw" class="size-full object-cover" />
		<div class="absolute inset-0 bg-(--veil)"></div>
	</div>
{/if}
