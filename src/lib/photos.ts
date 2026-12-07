import { dev } from '$app/env';
import type { Picture } from '@sveltejs/enhanced-img';
import { fun, type FunGroup, type FunPhoto } from './content';

// Every image under assets/photos, processed by enhanced-img (resized, modern formats, EXIF stripped).
const modules = import.meta.glob<Picture>('./assets/photos/**/*.{avif,jpeg,jpg,png,webp,AVIF,JPEG,JPG,PNG,WEBP}', {
	eager: true,
	import: 'default',
	query: { enhanced: true }
});

const byPath = new Map(Object.entries(modules).map(([path, picture]) => [path.slice('./assets/photos/'.length), picture]));

function picture(file: string): Picture {
	const found = byPath.get(file);
	if (!found) throw new Error(`No photo at src/lib/assets/photos/${file} (named in content.ts).`);
	return found;
}

/** A bunch holds up to three photos. */
export const BUNCH_SIZE = 3;

export type LoadedGroup = Omit<FunGroup, 'photos'> & { photos: (FunPhoto & { src: Picture })[] };

export const photoGroups: LoadedGroup[] = fun.groups.map((group) => ({
	...group,
	photos: group.photos.slice(0, BUNCH_SIZE).map((photo) => ({ ...photo, src: picture(photo.file) }))
}));

function backdropFrom(choice: string | string[]): Picture[] {
	if (Array.isArray(choice)) return choice.map(picture);
	const group = photoGroups.find((g) => g.id === choice);
	if (!group) throw new Error(`fun.backdrop names a group "${choice}" that isn't in content.ts.`);
	return group.photos.map((photo) => photo.src);
}

/** The background photos, in order. Empty means a plain background. */
export const backdropPhotos = backdropFrom(fun.backdrop);

/** The section shows once any group has photos; the dev server always shows it, with placeholders. */
export const showPhotoSection = photoGroups.some((group) => group.photos.length > 0) || dev;
