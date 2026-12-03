<script lang="ts">
	import * as Tooltip from "$lib/registry/bases/ui-sdk/ui/tooltip/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<div dir="rtl" lang="he" class="w-full max-w-sm">
	<Tooltip.Root>
		<Tooltip.Trigger class={buttonVariants({ variant: "outline" })}>הצגת מידע</Tooltip.Trigger>
		<Tooltip.Content>
			<p>הוספה לספרייה</p>
		</Tooltip.Content>
	</Tooltip.Root>
</div>
