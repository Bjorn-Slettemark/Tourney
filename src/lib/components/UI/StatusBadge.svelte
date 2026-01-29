<script lang="ts">
	interface Props {
		status: 'live' | 'upcoming' | 'completed' | 'pending' | 'registration' | 'in_progress' | 'cancelled';
		size?: 'sm' | 'md';
		class?: string;
	}

	let { status, size = 'md', class: className = '' }: Props = $props();

	const statusConfig: Record<
		string,
		{ bg: string; text: string; label: string; pulse?: boolean }
	> = {
		live: { bg: 'bg-live', text: 'text-white', label: 'LIVE', pulse: true },
		in_progress: { bg: 'bg-live', text: 'text-white', label: 'LIVE', pulse: true },
		upcoming: { bg: 'bg-upcoming', text: 'text-white', label: 'Upcoming' },
		registration: { bg: 'bg-upcoming', text: 'text-white', label: 'Registration' },
		completed: { bg: 'bg-completed', text: 'text-white', label: 'Completed' },
		pending: { bg: 'bg-pending', text: 'text-white', label: 'Pending' },
		cancelled: { bg: 'bg-red-800', text: 'text-white', label: 'Cancelled' }
	};

	const sizeClasses = {
		sm: 'px-2 py-0.5 text-xs',
		md: 'px-2.5 py-1 text-sm'
	};

	const config = $derived(statusConfig[status] || statusConfig.pending);
</script>

<span
	class="inline-flex items-center gap-1.5 font-medium rounded {config.bg} {config.text} {sizeClasses[size]} {className}"
>
	{#if config.pulse}
		<span class="relative flex h-2 w-2">
			<span
				class="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"
			></span>
			<span class="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
		</span>
	{/if}
	{config.label}
</span>
