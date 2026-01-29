<script lang="ts">
	import Card from '$lib/components/UI/Card.svelte';
	import Button from '$lib/components/UI/Button.svelte';
	import Input from '$lib/components/UI/Input.svelte';
	import Modal from '$lib/components/UI/Modal.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let addStationOpen = $state(false);
	let newName = $state('');
	let newLocation = $state('');
	let newGameTypes = $state('');
	let error = $state('');
	let success = $state('');

	async function handleAddStation() {
		if (!newName) {
			error = 'Station name is required';
			return;
		}

		error = '';

		try {
			const gameTypesArray = newGameTypes
				.split(',')
				.map((s) => s.trim())
				.filter((s) => s);

			const response = await fetch('/api/stations', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: newName,
					location: newLocation || null,
					game_types: gameTypesArray.length > 0 ? gameTypesArray : null
				})
			});

			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Failed to add station';
				return;
			}

			window.location.reload();
		} catch (err) {
			error = 'An error occurred. Please try again.';
		}
	}

	async function handleDeleteStation(stationId: number, stationName: string) {
		if (!confirm(`Delete station "${stationName}"? This cannot be undone.`)) {
			return;
		}

		error = '';
		success = '';

		try {
			const response = await fetch(`/api/stations/${stationId}`, {
				method: 'DELETE'
			});

			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Failed to delete station';
				return;
			}

			success = `Station "${stationName}" deleted`;
			window.location.reload();
		} catch (err) {
			error = 'An error occurred. Please try again.';
		}
	}
</script>

<svelte:head>
	<title>Stations - Admin</title>
</svelte:head>

<div>
	<div class="flex items-center justify-between mb-6">
		<h1 class="text-3xl font-bold">Stations</h1>
		<Button onclick={() => (addStationOpen = true)}>+ Add Station</Button>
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

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
		{#each data.stations as station}
			<Card>
				<div class="flex items-start justify-between mb-2">
					<div>
						<h3 class="font-semibold">{station.name}</h3>
						{#if station.location}
							<p class="text-sm text-text-muted">{station.location}</p>
						{/if}
					</div>
					<div class="flex items-center gap-2">
						<div
							class="w-3 h-3 rounded-full {station.is_available
								? 'bg-completed'
								: 'bg-red-500'}"
							title={station.is_available ? 'Available' : 'In Use'}
						></div>
					</div>
				</div>
				{#if station.game_types_parsed && station.game_types_parsed.length > 0}
					<div class="flex flex-wrap gap-1 mb-3">
						{#each station.game_types_parsed as gameType}
							<span class="px-2 py-1 bg-background rounded text-xs text-text-muted">
								{gameType}
							</span>
						{/each}
					</div>
				{/if}
				<div class="pt-2 border-t border-surface-light">
					<Button
						variant="danger"
						size="sm"
						onclick={() => handleDeleteStation(station.id, station.name)}
					>
						Delete
					</Button>
				</div>
			</Card>
		{/each}
	</div>

	{#if data.stations.length === 0}
		<Card class="text-center py-12">
			<p class="text-text-muted">No stations configured</p>
		</Card>
	{/if}

	<!-- Add station modal -->
	<Modal bind:open={addStationOpen} title="Add Station">
		<div class="space-y-4">
			<Input label="Station Name" placeholder="e.g., PC-1" bind:value={newName} required />
			<Input label="Location" placeholder="e.g., Computer Lab" bind:value={newLocation} />
			<Input
				label="Game Types (comma-separated slugs)"
				placeholder="e.g., cs2, fifa"
				bind:value={newGameTypes}
			/>
			<div class="flex justify-end gap-3">
				<Button variant="secondary" onclick={() => (addStationOpen = false)}>Cancel</Button>
				<Button onclick={handleAddStation}>Add Station</Button>
			</div>
		</div>
	</Modal>
</div>
