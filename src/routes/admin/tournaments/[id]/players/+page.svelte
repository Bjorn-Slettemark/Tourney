<script lang="ts">
	import Card from '$lib/components/UI/Card.svelte';
	import Button from '$lib/components/UI/Button.svelte';
	import Input from '$lib/components/UI/Input.svelte';
	import Modal from '$lib/components/UI/Modal.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let addPlayerOpen = $state(false);
	let searchQuery = $state('');
	let searchResults = $state<{ id: number; name: string; nickname: string }[]>([]);
	let searching = $state(false);
	let error = $state('');
	let success = $state('');

	// Track seed edits
	let editingSeeds = $state(false);
	let seedEdits = $state<Record<number, number | null>>({});

	async function searchPlayers() {
		if (searchQuery.length < 2) {
			searchResults = [];
			return;
		}

		searching = true;
		try {
			const response = await fetch(`/api/players?search=${encodeURIComponent(searchQuery)}`);
			const data = await response.json();
			searchResults = data.players || [];
		} catch (err) {
			console.error('Search error:', err);
		} finally {
			searching = false;
		}
	}

	async function addPlayer(playerId: number) {
		error = '';
		try {
			const response = await fetch(`/api/tournaments/${data.tournament?.id}/signup`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ player_id: playerId })
			});

			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Failed to add player';
				return;
			}

			window.location.reload();
		} catch (err) {
			error = 'An error occurred. Please try again.';
		}
	}

	async function removePlayer(playerId: number) {
		if (!confirm('Remove this player from the tournament?')) return;

		try {
			const response = await fetch(`/api/tournaments/${data.tournament?.id}/signup`, {
				method: 'DELETE',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ player_id: playerId })
			});

			if (!response.ok) {
				const result = await response.json();
				error = result.error || 'Failed to remove player';
				return;
			}

			window.location.reload();
		} catch (err) {
			error = 'An error occurred. Please try again.';
		}
	}

	function startEditingSeeds() {
		editingSeeds = true;
		seedEdits = {};
		// Initialize with current seeds
		for (const player of data.players || []) {
			seedEdits[player.player_id] = player.seed || null;
		}
	}

	function cancelEditingSeeds() {
		editingSeeds = false;
		seedEdits = {};
	}

	async function saveSeeds() {
		error = '';
		
		const playerSeeds = Object.entries(seedEdits)
			.filter(([_, seed]) => seed !== null)
			.map(([playerId, seed]) => ({
				playerId: parseInt(playerId),
				seed: seed
			}));

		try {
			const response = await fetch(`/api/admin/tournaments/${data.tournament?.id}/seeds`, {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ playerSeeds })
			});

			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Failed to save seeds';
				return;
			}

			success = 'Seeds saved successfully!';
			editingSeeds = false;
			window.location.reload();
		} catch (err) {
			error = 'An error occurred. Please try again.';
		}
	}

	async function clearAllSeeds() {
		if (!confirm('Clear all player seeds?')) return;

		error = '';
		try {
			const response = await fetch(`/api/admin/tournaments/${data.tournament?.id}/seeds`, {
				method: 'DELETE'
			});

			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Failed to clear seeds';
				return;
			}

			success = 'Seeds cleared!';
			window.location.reload();
		} catch (err) {
			error = 'An error occurred. Please try again.';
		}
	}

	function autoSeedByRegistration() {
		// Auto-assign seeds based on registration order
		const players = data.players || [];
		seedEdits = {};
		players.forEach((player, index) => {
			seedEdits[player.player_id] = index + 1;
		});
	}
</script>

<svelte:head>
	<title>Players - {data.tournament?.name || 'Tournament'} - Admin</title>
</svelte:head>

{#if data.tournament}
	<div>
		<div class="flex items-center justify-between mb-6">
			<div>
				<h1 class="text-3xl font-bold">{data.tournament.name}</h1>
				<p class="text-text-muted">Player Management</p>
			</div>
			<div class="flex gap-2">
				<a href="/admin/tournaments/{data.tournament.id}">
					<Button variant="secondary">Back to Tournament</Button>
				</a>
				{#if data.tournament.status === 'registration'}
					<Button onclick={() => (addPlayerOpen = true)}>+ Add Player</Button>
				{/if}
			</div>
		</div>

		{#if error}
			<div class="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4">
				{error}
			</div>
		{/if}

		{#if success}
			<div class="bg-green-900/20 border border-green-500 text-green-400 px-4 py-3 rounded-lg mb-4">
				{success}
			</div>
		{/if}

		<!-- Teams (if formed) -->
		{#if data.teams && data.teams.length > 0}
			<Card class="mb-6">
				<h2 class="text-lg font-semibold mb-4">Teams ({data.teams.length})</h2>
				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					{#each data.teams as team}
						<div class="bg-background rounded-lg p-4">
							<div class="flex items-center justify-between mb-2">
								<span class="font-medium">{team.name}</span>
								{#if team.seed}
									<span class="text-sm text-text-muted">Seed #{team.seed}</span>
								{/if}
							</div>
							{#if team.member_names}
								<p class="text-sm text-text-muted">{team.member_names}</p>
							{/if}
						</div>
					{/each}
				</div>
			</Card>
		{/if}

		<!-- Registered players -->
		<Card>
			<div class="flex items-center justify-between mb-4">
				<h2 class="text-lg font-semibold">
					Registered Players ({data.players?.length || 0})
				</h2>
				{#if data.players && data.players.length > 0 && data.tournament.status === 'registration'}
					<div class="flex gap-2">
						{#if editingSeeds}
							<Button size="sm" variant="secondary" onclick={autoSeedByRegistration}>
								Auto-Seed
							</Button>
							<Button size="sm" variant="secondary" onclick={cancelEditingSeeds}>
								Cancel
							</Button>
							<Button size="sm" onclick={saveSeeds}>
								Save Seeds
							</Button>
						{:else}
							<Button size="sm" variant="secondary" onclick={startEditingSeeds}>
								Edit Seeds
							</Button>
							<Button size="sm" variant="secondary" onclick={clearAllSeeds}>
								Clear Seeds
							</Button>
						{/if}
					</div>
				{/if}
			</div>

			{#if data.players && data.players.length > 0}
				<div class="space-y-2">
					{#each data.players as player}
						<div class="flex items-center justify-between bg-background rounded-lg p-3">
							<div class="flex items-center gap-3">
								{#if editingSeeds}
									<input
										type="number"
										min="1"
										placeholder="#"
										value={seedEdits[player.player_id] || ''}
										oninput={(e) => {
											const val = (e.target as HTMLInputElement).value;
											seedEdits[player.player_id] = val ? parseInt(val) : null;
										}}
										class="w-16 px-2 py-1 bg-surface border border-surface-light rounded text-center text-sm"
									/>
								{:else if player.seed}
									<span class="w-8 h-8 flex items-center justify-center bg-primary/20 text-primary rounded-full text-sm font-bold">
										{player.seed}
									</span>
								{:else}
									<span class="w-8 h-8 flex items-center justify-center bg-surface-light text-text-muted rounded-full text-sm">
										-
									</span>
								{/if}
								<div>
									<span class="font-medium">{player.player_nickname}</span>
									<span class="text-sm text-text-muted ml-2">({player.player_name})</span>
									{#if player.team_name}
										<span class="text-sm text-primary ml-2">• {player.team_name}</span>
									{/if}
								</div>
							</div>
							<div class="flex items-center gap-2">
								{#if data.tournament.status === 'registration' && !editingSeeds}
									<Button
										variant="danger"
										size="sm"
										onclick={() => removePlayer(player.player_id)}
									>
										Remove
									</Button>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			{:else}
				<p class="text-text-muted text-center py-8">No players registered yet</p>
			{/if}
		</Card>

		<!-- Add player modal -->
		<Modal bind:open={addPlayerOpen} title="Add Player">
			<div class="space-y-4">
				<Input
					placeholder="Search by name or nickname..."
					bind:value={searchQuery}
					oninput={searchPlayers}
				/>

				{#if searching}
					<p class="text-text-muted text-center">Searching...</p>
				{:else if searchResults.length > 0}
					<div class="space-y-2 max-h-64 overflow-y-auto">
						{#each searchResults as player}
							{@const alreadyAdded = data.players?.some(
								(p) => p.player_id === player.id
							)}
							<div class="flex items-center justify-between bg-background rounded-lg p-3">
								<div>
									<span class="font-medium">{player.nickname}</span>
									<span class="text-sm text-text-muted ml-2">({player.name})</span>
								</div>
								{#if alreadyAdded}
									<span class="text-sm text-text-muted">Already added</span>
								{:else}
									<Button size="sm" onclick={() => addPlayer(player.id)}>Add</Button>
								{/if}
							</div>
						{/each}
					</div>
				{:else if searchQuery.length >= 2}
					<p class="text-text-muted text-center">No players found</p>
				{:else}
					<p class="text-text-muted text-center">Type at least 2 characters to search</p>
				{/if}
			</div>
		</Modal>
	</div>
{:else}
	<Card class="text-center py-12">
		<p class="text-text-muted">Tournament not found</p>
	</Card>
{/if}
