<script lang="ts">
	interface Props {
		type?: 'text' | 'password' | 'email' | 'number' | 'search';
		name?: string;
		placeholder?: string;
		value?: string;
		disabled?: boolean;
		required?: boolean;
		label?: string;
		error?: string;
		class?: string;
		oninput?: (e: Event) => void;
	}

	let {
		type = 'text',
		name = '',
		placeholder = '',
		value = $bindable(''),
		disabled = false,
		required = false,
		label = '',
		error = '',
		class: className = '',
		oninput
	}: Props = $props();
</script>

<div class="w-full {className}">
	{#if label}
		<label for={name} class="block text-sm font-medium text-text-muted mb-1">
			{label}
			{#if required}<span class="text-red-500">*</span>{/if}
		</label>
	{/if}
	<input
		{type}
		{name}
		id={name}
		{placeholder}
		{disabled}
		{required}
		bind:value
		{oninput}
		class="w-full px-3 py-2 bg-background border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent {error
			? 'border-red-500'
			: 'border-surface-light'}"
	/>
	{#if error}
		<p class="mt-1 text-sm text-red-500">{error}</p>
	{/if}
</div>
