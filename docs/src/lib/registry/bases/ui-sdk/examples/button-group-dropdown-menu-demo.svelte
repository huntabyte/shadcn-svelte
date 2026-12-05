<script lang="ts">
	import AlertTriangle from "@lucide/svelte/icons/alert-triangle";
	import ChevronDown from "@lucide/svelte/icons/chevron-down";
	import Share from "@lucide/svelte/icons/share";
	import Trash from "@lucide/svelte/icons/trash";
	import UserRoundX from "@lucide/svelte/icons/user-round-x";
	import VolumeOff from "@lucide/svelte/icons/volume-off";
	import CheckIcon from "@tabler/icons-svelte/icons/check";
	import CopyIcon from "@tabler/icons-svelte/icons/copy";
	import * as ButtonGroup from "$lib/registry/bases/ui-sdk/ui/button-group/index.js";
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<ButtonGroup.Root>
	<Button variant="outline">Follow</Button>
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet render({ props })}
				<Button {...props} variant="outline" class="pl-2!" aria-label="Conversation actions">
					<ChevronDown />
				</Button>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content align="end" class="w-auto">
			<DropdownMenu.Group>
				<DropdownMenu.Item>
					<VolumeOff />
					Mute Conversation
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<CheckIcon />
					Mark as Read
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<AlertTriangle />
					Report Conversation
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<UserRoundX />
					Block User
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<Share />
					Share Conversation
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<CopyIcon />
					Copy Conversation
				</DropdownMenu.Item>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Group>
				<DropdownMenu.Item variant="destructive">
					<Trash />
					Delete Conversation
				</DropdownMenu.Item>
			</DropdownMenu.Group>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</ButtonGroup.Root>
