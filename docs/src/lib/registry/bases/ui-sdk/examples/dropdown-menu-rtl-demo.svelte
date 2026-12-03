<script lang="ts">
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<div dir="rtl" class="w-full">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })}
			>Actions</DropdownMenu.Trigger
		>
		<DropdownMenu.Content align="start">
			<DropdownMenu.Item value="edit">Edit</DropdownMenu.Item>
			<DropdownMenu.Item value="duplicate">Duplicate</DropdownMenu.Item>
			<DropdownMenu.Separator />
			<DropdownMenu.Item value="archive">Archive</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</div>
