<script lang="ts">
	import { goto } from '$app/navigation';
	import Card from '$lib/components/UI/Card.svelte';
	import Button from '$lib/components/UI/Button.svelte';
	import Input from '$lib/components/UI/Input.svelte';
	import Select from '$lib/components/UI/Select.svelte';
	import Modal from '$lib/components/UI/Modal.svelte';
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let name = $state(data.tournament?.name || '');
	let format = $state(data.tournament?.format || 'single_elim');
	let status = $state(data.tournament?.status || 'registration');
	let team_size = $state(data.tournament?.team_size || 1);
	let best_of = $state(data.tournament?.best_of || 1);
	let max_players = $state<number | ''>(data.tournament?.max_players || '');
	let description = $state(data.tournament?.description || '');

	let loading = $state(false);
	let generating = $state(false);
	let resetting = $state(false);
	let error = $state('');
	let success = $state('');

	// Reset modal state
	let resetModalOpen = $state(false);
	let resetKeepPlayers = $state(true);
	let resetClearSeeds = $state(true);

	async function handleSave() {
		error = '';
		success = '';
		loading = true;

		try {
			const response = await fetch(`/api/tournaments/${data.tournament?.id}`, {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name,
					format,
					status,
					team_size,
					best_of,
					max_players: max_players || null,
					description: description || null
				})
			});

			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Failed to update tournament';
				return;
			}

			success = 'Tournament updated successfully!';
		} catch (err) {
			error = 'An error occurred. Please try again.';
		} finally {
			loading = false;
		}
	}

	async function handleGenerateBracket(regenerate = false) {
		const confirmMessage = regenerate 
			? 'This will DELETE all existing teams and matches, then regenerate the bracket. Continue?'
			: 'This will generate teams and start the tournament. Continue?';
		
		if (!confirm(confirmMessage)) {
			return;
		}

		generating = true;
		error = '';

		try {
			const response = await fetch(`/api/admin/tournaments/${data.tournament?.id}/generate-bracket`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ regenerate })
			});

			const result = await response.json();

			if (!response.ok) {
				// If teams already exist, ask if they want to regenerate
				if (result.error?.includes('Teams already exist') && !regenerate) {
					if (confirm('Teams already exist. Do you want to regenerate the bracket? This will delete existing teams and matches.')) {
						generating = false;
						return handleGenerateBracket(true);
					}
				}
				error = result.error || 'Failed to generate bracket';
				return;
			}

			goto(`/admin/tournaments/${data.tournament?.id}/bracket`);
		} catch (err) {
			error = 'An error occurred. Please try again.';
		} finally {
			generating = false;
		}
	}

	async function handleReset() {
		resetting = true;
		error = '';

		try {
			const response = await fetch(`/api/admin/tournaments/${data.tournament?.id}/reset`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					keepPlayers: resetKeepPlayers,
					resetSeeds: resetClearSeeds
				})
			});

			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Failed to reset tournament';
				return;
			}

			success = result.message || 'Tournament reset successfully!';
			resetModalOpen = false;

			// Refresh page to show updated state
			window.location.reload();
		} catch (err) {
			error = 'An error occurred. Please try again.';
		} finally {
			resetting = false;
		}
	}

	async function handleClearSeeds() {
		if (!confirm('Clear all player and team seeds?')) {
			return;
		}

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

			success = 'Seeds cleared successfully!';
			window.location.reload();
		} catch (err) {
			error = 'An error occurred. Please try again.';
		}
	}

	async function handleDelete() {
		if (!confirm('Are you sure you want to delete this tournament? This cannot be undone.')) {
			return;
		}

		try {
			const response = await fetch(`/api/tournaments/${data.tournament?.id}`, {
				method: 'DELETE'
			});

			if (!response.ok) {
				const result = await response.json();
				error = result.error || 'Failed to delete tournament';
				return;
			}

			goto('/admin/tournaments');
		} catch (err) {
			error = 'An error occurred. Please try again.';
		}
	}
</script>

<svelte:head>
	<title>Edit {data.tournament?.name || 'Tournament'} - Admin</title>
</svelte:head>

{#if data.tournament}
	<div class="max-w-2xl">
		<div class="flex items-center justify-between mb-6">
			<div class="flex items-center gap-3">
				<h1 class="text-3xl font-bold">{data.tournament.name}</h1>
				<StatusBadge status={data.tournament.status} />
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

		<!-- Quick actions -->
		{#if data.tournament.status === 'registration'}
			<Card class="mb-6">
				<h2 class="text-lg font-semibold mb-3">Quick Actions</h2>
				<div class="flex flex-wrap gap-3">
					<Button onclick={handleGenerateBracket} loading={generating}>
						Generate Bracket & Start
					</Button>
					<a href="/admin/tournaments/{data.tournament.id}/players">
						<Button variant="secondary">
							Manage Players ({data.tournament.player_count})
						</Button>
					</a>
					<Button variant="secondary" onclick={handleClearSeeds}>
						Clear Seeds
					</Button>
				</div>
				<p class="text-sm text-text-muted mt-3">
					Generating the bracket will form teams and start the tournament.
				</p>
			</Card>
		{:else}
			<Card class="mb-6">
				<h2 class="text-lg font-semibold mb-3">Tournament Actions</h2>
				<div class="flex flex-wrap gap-3">
					<a href="/admin/tournaments/{data.tournament.id}/bracket">
						<Button>Manage Bracket</Button>
					</a>
					<a href="/admin/tournaments/{data.tournament.id}/players">
						<Button variant="secondary">Manage Players</Button>
					</a>
					<Button variant="danger" onclick={() => (resetModalOpen = true)}>
						Reset Tournament
					</Button>
				</div>
				<p class="text-sm text-text-muted mt-3">
					Resetting will delete all matches and teams, returning to registration status.
				</p>
			</Card>
		{/if}

		<!-- Edit form -->
		<Card class="space-y-4">
			<h2 class="text-lg font-semibold">Tournament Details</h2>

			<Input label="Tournament Name" bind:value={name} />

			<Select label="Status" bind:value={status}>
				<option value="registration">Registration</option>
				<option value="in_progress">In Progress</option>
				<option value="completed">Completed</option>
				<option value="cancelled">Cancelled</option>
			</Select>

			<Select label="Format" bind:value={format}>
				<option value="single_elim">Single Elimination</option>
				<option value="double_elim">Double Elimination</option>
				<option value="round_robin">Round Robin</option>
				<option value="swiss">Swiss System</option>
			</Select>

			<div class="grid grid-cols-2 gap-4">
				<Input type="number" label="Team Size" bind:value={team_size} />
				<Select label="Best Of" bind:value={best_of}>
					<option value={1}>Best of 1</option>
					<option value={3}>Best of 3</option>
					<option value={5}>Best of 5</option>
					<option value={7}>Best of 7</option>
				</Select>
			</div>

			<Input
				type="number"
				label="Max Players"
				placeholder="Leave empty for unlimited"
				bind:value={max_players}
			/>

			<div>
				<label class="block text-sm font-medium text-text-muted mb-1">Description</label>
				<textarea bind:value={description} rows="3" class="input"></textarea>
			</div>

			<div class="flex justify-between pt-4">
				<Button variant="danger" onclick={handleDelete}>Delete Tournament</Button>
				<Button onclick={handleSave} {loading}>Save Changes</Button>
			</div>
		</Card>
	</div>

	<!-- Reset Tournament Modal -->
	<Modal bind:open={resetModalOpen} title="Reset Tournament">
		<div class="space-y-4">
			<div class="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg">
				<p class="font-medium">Warning: This action will:</p>
				<ul class="list-disc list-inside mt-2 text-sm">
					<li>Delete all matches and bracket data</li>
					<li>Delete all teams</li>
					<li>Return the tournament to registration status</li>
				</ul>
			</div>

			<div class="space-y-3">
				<label class="flex items-center gap-3 cursor-pointer">
					<input
						type="checkbox"
						bind:checked={resetKeepPlayers}
						class="w-5 h-5 rounded bg-background border-surface-light"
					/>
					<div>
						<span class="font-medium">Keep registered players</span>
						<p class="text-sm text-text-muted">Players stay registered but team assignments are removed</p>
					</div>
				</label>

				<label class="flex items-center gap-3 cursor-pointer">
					<input
						type="checkbox"
						bind:checked={resetClearSeeds}
						class="w-5 h-5 rounded bg-background border-surface-light"
					/>
					<div>
						<span class="font-medium">Clear all seeds</span>
						<p class="text-sm text-text-muted">Remove seed numbers from all players</p>
					</div>
				</label>
			</div>

			<div class="flex justify-end gap-3 pt-4 border-t border-surface-light">
				<Button variant="secondary" onclick={() => (resetModalOpen = false)}>
					Cancel
				</Button>
				<Button variant="danger" onclick={handleReset} loading={resetting}>
					Reset Tournament
				</Button>
			</div>
		</div>
	</Modal>
{:else}
	<Card class="text-center py-12">
		<p class="text-text-muted">Tournament not found</p>
	</Card>
{/if}
