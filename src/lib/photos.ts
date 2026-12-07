import { dev } from '$app/env';
import type { Picture } from '@sveltejs/enhanced-img';
import { photography, type HikingPhoto } from './content';

// Every image in assets/hiking, processed by enhanced-img (resized, modern formats, EXIF stripped).
const modules = import.meta.glob<Picture>('./assets/hiking/*.{avif,jpeg,jpg,png,webp,AVIF,JPEG,JPG,PNG,WEBP}', {
	eager: true,
	import: 'default',
	query: { enhanced: true }
});

const byName = new Map(Object.entries(modules).map(([path, picture]) => [path.split('/').pop()!, picture]));

function picture(file: string): Picture {
	const found = byName.get(file);
	if (!found) throw new Error(`No photo named "${file}" in src/lib/assets/hiking/ (named in content.ts).`);
	return found;
}

export const hikingPhotos: (HikingPhoto & { src: Picture })[] = photography.photos.map((photo) => ({
	...photo,
	src: picture(photo.file)
}));

/** The background photos, in order. Empty means a plain background. */
export const backdropPhotos: Picture[] =
	photography.backdrop === 'all' ? hikingPhotos.map((photo) => photo.src) : photography.backdrop.map(picture);

/** The photo section shows once there are photos; the dev server always shows it, with placeholders. */
export const showPhotoSection = hikingPhotos.length > 0 || dev;
