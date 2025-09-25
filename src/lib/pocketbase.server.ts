import type { RequestEvent } from '@sveltejs/kit';
import PocketBase from 'pocketbase';

export async function getPocketBase(event: RequestEvent) {
	const pb = new PocketBase('http://127.0.0.1:8090');

	pb.authStore.loadFromCookie(event.request.headers.get('cookie') || '');

	// Refresh if valid
	if (pb.authStore.isValid) {
		try {
			await pb.collection('users').authRefresh();
		} catch {
			pb.authStore.clear();
		}
	}

	return pb;
}
