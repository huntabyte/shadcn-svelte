<script lang="ts">
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";
	const options = [
		{ value: "system", label: "System" },
		{ value: "light", label: "Light" },
		{ value: "dark", label: "Dark" },
	];
</script>

<div class="flex flex-wrap gap-4">
	{#each [true, false] as aligned (aligned)}
		<Select.Root items={options} defaultValue="system">
			<Select.Trigger
				aria-label={aligned ? "Align selected item" : "Place below trigger"}
				class="min-w-32"><Select.Value /></Select.Trigger
			>
			<Select.Content alignItemWithTrigger={aligned} align="start">
				{#each options as option (option.value)}
					<Select.Item value={option.value} label={option.label}>{option.label}</Select.Item>
				{/each}
			</Select.Content>
		</Select.Root>
	{/each}
</div>
