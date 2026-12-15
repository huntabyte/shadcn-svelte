<script lang="ts">
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			open: "Open popover",
			dimensions: "Dimensions",
			instructions: "Set the dimensions of the layer.",
			width: "Width",
			maxWidth: "Max width",
			height: "Height",
			maxHeight: "Max height",
		},
		ar: {
			open: "فتح النافذة المنبثقة",
			dimensions: "الأبعاد",
			instructions: "اضبط أبعاد الطبقة.",
			width: "العرض",
			maxWidth: "أقصى عرض",
			height: "الارتفاع",
			maxHeight: "أقصى ارتفاع",
		},
		he: {
			open: "פתיחת חלונית",
			dimensions: "ממדים",
			instructions: "הגדר את ממדי השכבה.",
			width: "רוחב",
			maxWidth: "רוחב מרבי",
			height: "גובה",
			maxHeight: "גובה מרבי",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<Popover.Root>
		<Popover.Trigger class={buttonVariants({ variant: "outline" })}>{copy.open}</Popover.Trigger>
		<Popover.Content class="w-80">
			<div class="grid gap-4">
				<div class="space-y-2">
					<Popover.Title class="leading-none font-medium">{copy.dimensions}</Popover.Title>
					<Popover.Description class="text-sm text-muted-foreground"
						>{copy.instructions}</Popover.Description
					>
				</div>
				<div class="grid gap-2">
					<div class="grid grid-cols-3 items-center gap-4">
						<Label for="width-rtl">{copy.width}</Label>
						<Input id="width-rtl" value="100%" class="col-span-2 h-8" />
					</div>
					<div class="grid grid-cols-3 items-center gap-4">
						<Label for="maxWidth-rtl">{copy.maxWidth}</Label>
						<Input id="maxWidth-rtl" value="300px" class="col-span-2 h-8" />
					</div>
					<div class="grid grid-cols-3 items-center gap-4">
						<Label for="height-rtl">{copy.height}</Label>
						<Input id="height-rtl" value="25px" class="col-span-2 h-8" />
					</div>
					<div class="grid grid-cols-3 items-center gap-4">
						<Label for="maxHeight-rtl">{copy.maxHeight}</Label>
						<Input id="maxHeight-rtl" value="none" class="col-span-2 h-8" />
					</div>
				</div>
			</div>
		</Popover.Content>
	</Popover.Root>
</div>
