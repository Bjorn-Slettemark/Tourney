<script lang="ts">
	import { goto } from '$app/navigation';
	import Card from '$lib/components/UI/Card.svelte';
	import Input from '$lib/components/UI/Input.svelte';
	import Button from '$lib/components/UI/Button.svelte';
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let name = $state('');
	let nickname = $state('');
	let selectedTournaments = $state<number[]>([]);
	let loading = $state(false);
	let error = $state('');

	function toggleTournament(id: number) {
		if (selectedTournaments.includes(id)) {
			selectedTournaments = selectedTournaments.filter((t) => t !== id);
		} else {
			selectedTournaments = [...selectedTournaments, id];
		}
	}

	// Get tournament names for selected IDs
	function getSelectedTournamentNames(): string[] {
		return selectedTournaments
			.map((id) => data.tournaments?.find((t) => t.id === id)?.name)
			.filter((name): name is string => !!name);
	}

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		error = '';

		if (!name || !nickname) {
			error = 'Please enter your name and nickname';
			return;
		}

		if (selectedTournaments.length === 0) {
			error = 'Please select at least one tournament';
			return;
		}

		loading = true;

		try {
			// Create or get player
			const playerResponse = await fetch('/api/players', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, nickname })
			});

			const playerData = await playerResponse.json();

			if (!playerResponse.ok) {
				error = playerData.error || 'Failed to register player';
				return;
			}

			const playerId = playerData.player.id;

			// Sign up for each selected tournament
			const results = await Promise.all(
				selectedTournaments.map(async (tournamentId) => {
					const response = await fetch(`/api/tournaments/${tournamentId}/signup`, {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify({ player_id: playerId })
					});
					return { tournamentId, response, data: await response.json() };
				})
			);

			const successful = results.filter((r) => r.response.ok);
			const failed = results.filter((r) => !r.response.ok);

			if (successful.length > 0) {
				// Get names of successfully registered tournaments
				const successfulNames = successful
					.map((r) => data.tournaments?.find((t) => t.id === r.tournamentId)?.name)
					.filter((name): name is string => !!name);

				// Redirect to success page with player info
				const params = new URLSearchParams({
					name: name,
					nickname: nickname,
					tournaments: successfulNames.join(',')
				});

				goto(`/signup/success?${params.toString()}`);
				return;
			}

			// All registrations failed
			if (failed.length > 0) {
				const errors = failed.map((f) => f.data.error).join(', ');
				error = errors;
			}
		} catch (err) {
			error = 'An error occurred. Please try again.';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Sign Up - Tournament Brackets</title>
</svelte:head>

<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
	<h1 class="text-3xl font-bold mb-6">Tournament Sign Up</h1>

	<form onsubmit={handleSubmit}>
		<Card class="mb-6">
			<h2 class="text-xl font-semibold mb-4">Your Information</h2>

			{#if error}
				<div class="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4">
					{error}
				</div>
			{/if}

			<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
				<Input label="Full Name" name="name" placeholder="Your full name" bind:value={name} required />

				<Input
					label="Nickname"
					name="nickname"
					placeholder="Display name on brackets"
					bind:value={nickname}
					required
				/>
			</div>
		</Card>

		<Card class="mb-6">
			<h2 class="text-xl font-semibold mb-4">Select Tournament(s)</h2>

			{#if data.tournaments && data.tournaments.length > 0}
				<div class="space-y-3">
					{#each data.tournaments as tournament}
						{@const isFull =
							tournament.max_players && tournament.player_count >= tournament.max_players}
						<button
							type="button"
							onclick={() => !isFull && toggleTournament(tournament.id)}
							disabled={isFull}
							class="w-full text-left p-4 rounded-lg border-2 transition-all {selectedTournaments.includes(
								tournament.id
							)
								? 'border-primary bg-primary/10'
								: 'border-surface-light hover:border-text-muted'} {isFull
								? 'opacity-50 cursor-not-allowed'
								: ''}"
						>
							<div class="flex items-start justify-between">
								<div>
									<div class="font-semibold">{tournament.name}</div>
									<div class="text-sm text-text-muted">
										{tournament.game_name} • {tournament.format.replace('_', ' ')} • Best of
										{tournament.best_of}
									</div>
									<div class="text-sm text-text-muted mt-1">
										{tournament.player_count}/{tournament.max_players || '∞'} players
									</div>
								</div>
								<div class="flex items-center gap-2">
									{#if isFull}
										<span class="text-red-400 text-sm">FULL</span>
									{:else}
										<StatusBadge status="registration" size="sm" />
									{/if}
									{#if selectedTournaments.includes(tournament.id)}
										<span class="text-primary">✓</span>
									{/if}
								</div>
							</div>
						</button>
					{/each}
				</div>
			{:else}
				<p class="text-text-muted text-center py-8">
					No tournaments are currently accepting registrations
				</p>
			{/if}
		</Card>

		<Button type="submit" class="w-full" size="lg" {loading} disabled={loading}>
			{loading ? 'Registering...' : 'Register for Selected Tournaments'}
		</Button>
	</form>
</div>
