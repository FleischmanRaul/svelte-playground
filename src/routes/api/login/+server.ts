import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

interface User {
	password: string;
	name: string;
}

const users: Record<string, User> = {
	'admin@example.com': { password: 'admin123', name: 'Admin User' },
	'user@example.com': { password: 'user123', name: 'Regular User' }
};

export const POST: RequestHandler = async ({ request }) => {
	const { email, password } = await request.json();

	if (!users[email]) {
		return json({ success: false, message: 'User not found' }, { status: 401 });
	}

	if (users[email].password !== password) {
		return json({ success: false, message: 'Invalid password' }, { status: 401 });
	}

	return json({
		success: true,
		message: 'Login successful',
		user: {
			email,
			name: users[email].name
		}
	});
};
