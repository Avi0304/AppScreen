import { fail, redirect } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({});

export const actions: Actions = {
    default: async ({ request, locals }) => {
        const data = await request.formData();
        const email = data.get('email') as string;
        const password = data.get('password') as string;

        if (!email || !password) {
            console.error('Login attempt failed: Missing email or password');
            return fail(400, { error: 'Email and password are required' });
        }

        try {
            if (!locals.pb) throw new Error('PocketBase is not initialized');

            const authData = await locals.pb
                .collection('users')
                .authWithPassword(email, password);

            if (authData.record.role !== 'Admin') {
                locals.pb.authStore.clear();
                console.warn(`Unauthorized login attempt for user: ${email}`);
                return fail(403, { error: 'Only Admins can login' });
            }

            console.log(`Admin login successful: ${email}`);
            throw redirect(303, '/');
        } catch (err: any) {
          
            if (err?.status && err.status >= 300 && err.status < 400) {
                throw err;
            }

            console.error('Login error:', err);
            return fail(400, { error: err.message || 'Login failed' });
        }
    }
};
