<script lang="ts">
	import Card from '$lib/components/UI/Card.svelte';
	import Input from '$lib/components/UI/Input.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let searchQuery = $state('');

	const filteredPlayers = $derived(
		searchQuery
			? data.players?.filter(
					(p) =>
						p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
						p.nickname.toLowerCase().includes(searchQuery.toLowerCase())
				)
			: data.players
	);
</script>

<svelte:head>
	<title>Players - Admin</title>
</svelte:head>

<div>
	<h1 class="text-3xl font-bold mb-6">All Players</h1>

	<Card class="mb-6">
		<Input placeholder="Search players..." bind:value={searchQuery} />
	</Card>

	<Card>
		{#if filteredPlayers && filteredPlayers.length > 0}
			<div class="overflow-x-auto">
				<table class="w-full">
					<thead>
						<tr class="border-b border-surface-light">
							<th class="text-left py-3 px-4 text-text-muted font-medium">Nickname</th>
							<th class="text-left py-3 px-4 text-text-muted font-medium">Full Name</th>
							<th class="text-left py-3 px-4 text-text-muted font-medium">Registered</th>
							<th class="text-left py-3 px-4 text-text-muted font-medium">Tournaments</th>
						</tr>
					</thead>
					<tbody>
						{#each filteredPlayers as player}
							<tr class="border-b border-surface-light/50 hover:bg-surface-light/50">
								<td class="py-3 px-4 font-medium">{player.nickname}</td>
								<td class="py-3 px-4 text-text-muted">{player.name}</td>
								<td class="py-3 px-4 text-text-muted">
									{new Date(player.created_at).toLocaleDateString()}
								</td>
								<td class="py-3 px-4 text-text-muted">{player.tournament_count}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{:else}
			<p class="text-text-muted text-center py-8">No players found</p>
		{/if}
	</Card>
</div>
