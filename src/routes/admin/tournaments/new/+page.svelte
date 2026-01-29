<script lang="ts">
	import { goto } from '$app/navigation';
	import Card from '$lib/components/UI/Card.svelte';
	import Button from '$lib/components/UI/Button.svelte';
	import Input from '$lib/components/UI/Input.svelte';
	import Select from '$lib/components/UI/Select.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let name = $state('');
	let game_id = $state('');
	let format = $state('single_elim');
	let team_size = $state(1);
	let best_of = $state(1);
	let max_players = $state<number | ''>('');
	let description = $state('');
	let rules = $state('');
	let scheduled_start = $state('');

	let loading = $state(false);
	let error = $state('');

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		error = '';
		loading = true;

		try {
			const response = await fetch('/api/tournaments', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name,
					game_id: parseInt(game_id),
					format,
					team_size,
					best_of,
					max_players: max_players || null,
					description: description || null,
					rules: rules || null,
					scheduled_start: scheduled_start || null
				})
			});

			const data = await response.json();

			if (!response.ok) {
				error = data.error || 'Failed to create tournament';
				return;
			}

			goto(`/admin/tournaments/${data.tournament.id}`);
		} catch (err) {
			error = 'An error occurred. Please try again.';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Create Tournament - Admin</title>
</svelte:head>

<div class="max-w-2xl">
	<h1 class="text-3xl font-bold mb-6">Create Tournament</h1>

	<form onsubmit={handleSubmit}>
		<Card class="space-y-4">
			{#if error}
				<div class="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg">
					{error}
				</div>
			{/if}

			<Input label="Tournament Name" name="name" bind:value={name} required />

			<Select label="Game" name="game_id" bind:value={game_id} required>
				<option value="">Select a game...</option>
				{#each data.games as game}
					<option value={game.id}>{game.name}</option>
				{/each}
			</Select>

			<Select label="Format" name="format" bind:value={format} required>
				<option value="single_elim">Single Elimination</option>
				<option value="double_elim">Double Elimination</option>
				<option value="round_robin">Round Robin</option>
				<option value="swiss">Swiss System</option>
			</Select>

			<div class="grid grid-cols-2 gap-4">
				<Input
					type="number"
					label="Team Size"
					name="team_size"
					bind:value={team_size}
					required
				/>

				<Select label="Best Of" name="best_of" bind:value={best_of}>
					<option value={1}>Best of 1</option>
					<option value={3}>Best of 3</option>
					<option value={5}>Best of 5</option>
					<option value={7}>Best of 7</option>
				</Select>
			</div>

			<Input
				type="number"
				label="Max Players (optional)"
				name="max_players"
				placeholder="Leave empty for unlimited"
				bind:value={max_players}
			/>

			<Input
				type="datetime-local"
				label="Scheduled Start (optional)"
				name="scheduled_start"
				bind:value={scheduled_start}
			/>

			<div>
				<label for="description" class="block text-sm font-medium text-text-muted mb-1">
					Description (optional)
				</label>
				<textarea
					id="description"
					name="description"
					bind:value={description}
					rows="3"
					class="input"
					placeholder="Tournament description..."
				></textarea>
			</div>

			<div>
				<label for="rules" class="block text-sm font-medium text-text-muted mb-1">
					Rules (optional)
				</label>
				<textarea
					id="rules"
					name="rules"
					bind:value={rules}
					rows="3"
					class="input"
					placeholder="Tournament rules..."
				></textarea>
			</div>

			<div class="flex justify-end gap-3 pt-4">
				<a href="/admin/tournaments">
					<Button type="button" variant="secondary">Cancel</Button>
				</a>
				<Button type="submit" {loading}>Create Tournament</Button>
			</div>
		</Card>
	</form>
</div>
