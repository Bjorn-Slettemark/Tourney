<script lang="ts">
	import { goto } from '$app/navigation';
	import Button from '$lib/components/UI/Button.svelte';
	import Input from '$lib/components/UI/Input.svelte';
	import Card from '$lib/components/UI/Card.svelte';

	let username = $state('');
	let password = $state('');
	let error = $state('');
	let loading = $state(false);

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		error = '';
		loading = true;

		try {
			const response = await fetch('/api/admin/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ username, password })
			});

			const data = await response.json();

			if (!response.ok) {
				error = data.error || 'Login failed';
				return;
			}

			goto('/admin');
		} catch (err) {
			error = 'An error occurred. Please try again.';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Admin Login - Tournament Brackets</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center bg-background p-4">
	<Card class="w-full max-w-md">
		<div class="text-center mb-6">
			<span class="text-4xl">🎮</span>
			<h1 class="text-2xl font-bold mt-2">Admin Login</h1>
			<p class="text-text-muted mt-1">Tournament Bracket System</p>
		</div>

		<form onsubmit={handleSubmit} class="space-y-4">
			{#if error}
				<div class="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg">
					{error}
				</div>
			{/if}

			<Input
				label="Username"
				name="username"
				placeholder="Enter username"
				bind:value={username}
				required
			/>

			<Input
				type="password"
				label="Password"
				name="password"
				placeholder="Enter password"
				bind:value={password}
				required
			/>

			<Button type="submit" class="w-full" {loading} disabled={loading}>
				{loading ? 'Logging in...' : 'Login'}
			</Button>
		</form>

		<div class="mt-6 text-center">
			<a href="/" class="text-primary hover:underline text-sm">← Back to Home</a>
		</div>
	</Card>
</div>
