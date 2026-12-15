<script lang="ts">
	import * as Avatar from "$lib/registry/bases/ui-sdk/ui/avatar/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const number = $derived(new Intl.NumberFormat(locale() === "ar" ? "ar-EG" : locale()));
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<div class="flex flex-row flex-wrap items-center gap-6 md:gap-12">
		<Avatar.Root>
			<Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" class="grayscale" />
			<Avatar.Fallback>CN</Avatar.Fallback>
		</Avatar.Root>
		<Avatar.Root>
			<Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
			<Avatar.Fallback>ER</Avatar.Fallback>
			<Avatar.Badge class="bg-green-600 dark:bg-green-800" />
		</Avatar.Root>
		<Avatar.Group class="grayscale">
			<Avatar.Root>
				<Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" />
				<Avatar.Fallback>CN</Avatar.Fallback>
			</Avatar.Root>
			<Avatar.Root>
				<Avatar.Image src="https://github.com/maxleiter.png" alt="@maxleiter" />
				<Avatar.Fallback>LR</Avatar.Fallback>
			</Avatar.Root>
			<Avatar.Root>
				<Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
				<Avatar.Fallback>ER</Avatar.Fallback>
			</Avatar.Root>
			<Avatar.GroupCount><bdi dir="ltr">+{number.format(3)}</bdi></Avatar.GroupCount>
		</Avatar.Group>
	</div>
</div>
