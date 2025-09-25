import type { Handle } from '@sveltejs/kit';
import { getPocketBase } from '$lib/pocketbase.server';

export const handle: Handle = async ({ event, resolve }) => {
	const pb = await getPocketBase(event);

	event.locals.pb = pb;
	event.locals.user = pb.authStore.model;

	const response = await resolve(event);

	response.headers.set('set-cookie', pb.authStore.exportToCookie({ httpOnly: true }));

	return response;
};
