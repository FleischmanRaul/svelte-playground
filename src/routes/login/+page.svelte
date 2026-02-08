<script lang="ts">
	let email = '';
	let password = '';
	let error = '';
	let loading = false;

	async function handleLogin() {
		error = '';
		loading = true;

		try {
			const response = await fetch('/api/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ email, password })
			});

			const data = await response.json();

			if (data.success) {
				// Redirect to dashboard
				window.location.href = '/dashboard';
			} else {
				error = data.message;
			}
		} catch (err) {
			error = 'An error occurred. Please try again. Error details: ' + err;
		} finally {
			loading = false;
		}
	}
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-100">
	<div class="w-96 rounded-lg bg-white p-8 shadow-md">
		<h2 class="mb-6 text-center text-2xl font-bold text-gray-800">Login</h2>

		<form on:submit|preventDefault={handleLogin}>
			<div class="mb-4">
				<label for="email" class="mb-2 block text-sm font-bold text-gray-700"> Email </label>
				<input
					id="email"
					type="email"
					bind:value={email}
					required
					class="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
					placeholder="Enter your email"
				/>
			</div>

			<div class="mb-6">
				<label for="password" class="mb-2 block text-sm font-bold text-gray-700"> Password </label>
				<input
					id="password"
					type="password"
					bind:value={password}
					required
					class="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
					placeholder="Enter your password"
				/>
			</div>

			{#if error}
				<div class="mb-4 rounded border border-red-400 bg-red-100 p-3 text-red-700">
					{error}
				</div>
			{/if}

			<button
				type="submit"
				disabled={loading}
				class="focus:shadow-outline w-full rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-600 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
			>
				{loading ? 'Loading...' : 'Login'}
			</button>
		</form>

		<div class="mt-4 text-sm text-gray-600">
			<p class="font-semibold">Test credentials:</p>
			<p>admin@example.com / admin123</p>
			<p>user@example.com / user123</p>
		</div>
	</div>
</div>
