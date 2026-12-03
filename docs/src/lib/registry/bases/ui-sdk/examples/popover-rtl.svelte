<script lang="ts">
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
</script>

<div dir="rtl" lang="he" class="w-full max-w-sm">
	<Popover.Root>
		<Popover.Trigger class={buttonVariants({ variant: "outline" })}>פתיחת חלונית</Popover.Trigger>
		<Popover.Content class="w-80">
			<div class="grid gap-4">
				<div class="space-y-2">
					<h4 class="leading-none font-medium">ממדים</h4>
					<p class="text-sm text-muted-foreground">הגדר את ממדי השכבה.</p>
				</div>
				<div class="grid gap-2">
					<div class="grid grid-cols-3 items-center gap-4">
						<Label for="width-rtl">רוחב</Label>
						<Input id="width-rtl" value="100%" class="col-span-2 h-8" />
					</div>
					<div class="grid grid-cols-3 items-center gap-4">
						<Label for="maxWidth-rtl">רוחב מרבי</Label>
						<Input id="maxWidth-rtl" value="300px" class="col-span-2 h-8" />
					</div>
					<div class="grid grid-cols-3 items-center gap-4">
						<Label for="height-rtl">גובה</Label>
						<Input id="height-rtl" value="25px" class="col-span-2 h-8" />
					</div>
					<div class="grid grid-cols-3 items-center gap-4">
						<Label for="maxHeight-rtl">גובה מרבי</Label>
						<Input id="maxHeight-rtl" value="none" class="col-span-2 h-8" />
					</div>
				</div>
			</div>
		</Popover.Content>
	</Popover.Root>
</div>
