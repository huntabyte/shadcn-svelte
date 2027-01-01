<script lang="ts">
	import IconCheck from "@tabler/icons-svelte/icons/check";
	import IconCopy from "@tabler/icons-svelte/icons/copy";
	import IconInfoCircle from "@tabler/icons-svelte/icons/info-circle";
	import IconStar from "@tabler/icons-svelte/icons/star";
	import * as InputGroup from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { UseClipboard } from "$lib/hooks/use-clipboard.svelte.js";

	let isFavorite = $state(false);

	const clipboard = new UseClipboard();
</script>

<div class="grid w-full max-w-sm gap-6">
	<InputGroup.Root>
		<InputGroup.Input aria-label="Profile URL" placeholder="https://x.com/shadcn" readonly />
		<InputGroup.Addon align="inline-end">
			<InputGroup.Button
				aria-label="Copy"
				title="Copy"
				size="icon-xs"
				onclick={() => clipboard.copy("https://x.com/shadcn")}
			>
				{#if clipboard.copied}
					<IconCheck />
				{:else}
					<IconCopy />
				{/if}
			</InputGroup.Button>
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root class="[--radius:9999px]">
		<Popover.Root>
			<Popover.Trigger>
				{#snippet render({ props })}
					<InputGroup.Addon>
						<InputGroup.Button
							{...props}
							variant="secondary"
							size="icon-xs"
							aria-label="Connection details"
						>
							<IconInfoCircle />
						</InputGroup.Button>
					</InputGroup.Addon>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content align="start" class="flex flex-col gap-1 rounded-xl text-sm">
				<Popover.Title class="font-medium">Your connection is not secure.</Popover.Title>
				<Popover.Description
					>You should not enter any sensitive information on this site.</Popover.Description
				>
			</Popover.Content>
		</Popover.Root>
		<InputGroup.Addon class="ps-1.5 text-muted-foreground">https://</InputGroup.Addon>
		<InputGroup.Input id="input-secure-19" aria-label="Website address" />
		<InputGroup.Addon align="inline-end">
			<InputGroup.Button
				aria-label="Favorite website"
				aria-pressed={isFavorite}
				onclick={() => (isFavorite = !isFavorite)}
				size="icon-xs"
			>
				<IconStar
					data-favorite={isFavorite}
					class="data-[favorite=true]:fill-blue-600 data-[favorite=true]:stroke-blue-600"
				/>
			</InputGroup.Button>
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Input aria-label="Search" placeholder="Type to search..." />
		<InputGroup.Addon align="inline-end">
			<InputGroup.Button variant="secondary">Search</InputGroup.Button>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
