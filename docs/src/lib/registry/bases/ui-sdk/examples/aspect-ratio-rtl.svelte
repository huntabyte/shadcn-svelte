<script lang="ts">
	import { AspectRatio } from "$lib/registry/bases/ui-sdk/ui/aspect-ratio/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		ar: {
			image: "صورة توضيحية",
		},
		en: {
			image: "Illustration",
		},
		he: {
			image: "תמונה להמחשה",
		},
	};
	const text = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<div class="w-full max-w-sm">
		<AspectRatio ratio={16 / 9} class="rounded-lg bg-muted">
			<img
				src="https://avatar.vercel.sh/shadcn1"
				alt={text.image}
				class="size-full rounded-lg object-cover grayscale dark:brightness-20"
			/>
		</AspectRatio>
	</div>
</div>
