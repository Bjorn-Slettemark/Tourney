<script lang="ts">
	import Card from '$lib/components/UI/Card.svelte';
	import Button from '$lib/components/UI/Button.svelte';
	import StatusBadge from '$lib/components/UI/StatusBadge.svelte';
	import { page } from '$app/stores';

	// Get data from URL params
	const playerName = $derived($page.url.searchParams.get('name') || '');
	const playerNickname = $derived($page.url.searchParams.get('nickname') || '');
	const tournamentNames = $derived(
		$page.url.searchParams.get('tournaments')?.split(',').filter(Boolean) || []
	);
</script>

<svelte:head>
	<title>Registration Complete - Tournament Brackets</title>
</svelte:head>

<div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<!-- Success animation -->
	<div class="text-center mb-8">
		<div class="inline-flex items-center justify-center w-24 h-24 bg-completed/20 rounded-full mb-6">
			<svg
				class="w-12 h-12 text-completed"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="3"
					d="M5 13l4 4L19 7"
				/>
			</svg>
		</div>
		<h1 class="text-4xl font-bold text-completed mb-2">Registration Complete!</h1>
		<p class="text-xl text-text-muted">You're all set for the tournament</p>
	</div>

	<!-- Player info card -->
	<Card class="mb-6">
		<h2 class="text-lg font-semibold mb-4">Your Information</h2>
		<div class="bg-background rounded-lg p-4">
			<div class="grid grid-cols-2 gap-4">
				<div>
					<p class="text-sm text-text-muted">Full Name</p>
					<p class="font-medium text-lg">{playerName}</p>
				</div>
				<div>
					<p class="text-sm text-text-muted">Display Name</p>
					<p class="font-medium text-lg text-primary">{playerNickname}</p>
				</div>
			</div>
		</div>
	</Card>

	<!-- Registered tournaments -->
	<Card class="mb-8">
		<h2 class="text-lg font-semibold mb-4">
			Registered Tournaments ({tournamentNames.length})
		</h2>
		{#if tournamentNames.length > 0}
			<div class="space-y-2">
				{#each tournamentNames as tournament}
					<div class="flex items-center gap-3 bg-background rounded-lg p-3">
						<div class="w-8 h-8 bg-completed/20 rounded-full flex items-center justify-center">
							<svg class="w-4 h-4 text-completed" fill="currentColor" viewBox="0 0 20 20">
								<path
									fill-rule="evenodd"
									d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
									clip-rule="evenodd"
								/>
							</svg>
						</div>
						<span class="font-medium">{tournament}</span>
						<StatusBadge status="registration" size="sm" />
					</div>
				{/each}
			</div>
		{:else}
			<p class="text-text-muted">No tournaments registered</p>
		{/if}
	</Card>

	<!-- What's next section -->
	<Card class="mb-8 border-2 border-primary/30 bg-primary/5">
		<h2 class="text-lg font-semibold mb-3">What's Next?</h2>
		<ul class="space-y-2 text-text-muted">
			<li class="flex items-start gap-2">
				<span class="text-primary mt-1">1.</span>
				<span>Wait for the tournament to start - you'll see it on the main display</span>
			</li>
			<li class="flex items-start gap-2">
				<span class="text-primary mt-1">2.</span>
				<span>
					Check your schedule anytime using your nickname: 
					<span class="text-primary font-medium">{playerNickname}</span>
				</span>
			</li>
			<li class="flex items-start gap-2">
				<span class="text-primary mt-1">3.</span>
				<span>When your match is called, head to the assigned station</span>
			</li>
		</ul>
	</Card>

	<!-- Action buttons -->
	<div class="flex flex-col sm:flex-row gap-4 justify-center">
		<a href="/schedule?nickname={encodeURIComponent(playerNickname)}">
			<Button size="lg" class="w-full sm:w-auto">
				View My Schedule
			</Button>
		</a>
		<a href="/tournaments">
			<Button variant="secondary" size="lg" class="w-full sm:w-auto">
				Browse Tournaments
			</Button>
		</a>
		<a href="/signup">
			<Button variant="secondary" size="lg" class="w-full sm:w-auto">
				Register for More
			</Button>
		</a>
	</div>

	<!-- Reminder -->
	<p class="text-center text-sm text-text-muted mt-8">
		Remember your nickname: <span class="font-bold text-primary">{playerNickname}</span> - 
		you'll need it to check your schedule!
	</p>
</div>
