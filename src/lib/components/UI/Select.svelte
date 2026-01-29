<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		name?: string;
		value?: string | number;
		disabled?: boolean;
		required?: boolean;
		label?: string;
		error?: string;
		class?: string;
		onchange?: (e: Event) => void;
		children: Snippet;
	}

	let {
		name = '',
		value = $bindable(''),
		disabled = false,
		required = false,
		label = '',
		error = '',
		class: className = '',
		onchange,
		children
	}: Props = $props();
</script>

<div class="w-full {className}">
	{#if label}
		<label for={name} class="block text-sm font-medium text-text-muted mb-1">
			{label}
			{#if required}<span class="text-red-500">*</span>{/if}
		</label>
	{/if}
	<select
		{name}
		id={name}
		{disabled}
		{required}
		bind:value
		{onchange}
		class="w-full px-3 py-2 bg-background border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent {error
			? 'border-red-500'
			: 'border-surface-light'}"
	>
		{@render children()}
	</select>
	{#if error}
		<p class="mt-1 text-sm text-red-500">{error}</p>
	{/if}
</div>
