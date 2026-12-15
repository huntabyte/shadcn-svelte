<script lang="ts">
	import * as InputOtp from "$lib/registry/bases/ui-sdk/ui/input-otp/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				code: "Verification code",
			},
			ar: {
				code: "رمز التحقق",
			},
			he: {
				code: "קוד אימות",
			},
		}[locale()]
	);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<InputOtp.Root maxLength={6} aria-label={text.code}>
		<InputOtp.Group>
			{#each Array.from({ length: 6 }, (_, index) => index) as index (index)}
				<InputOtp.Slot {index} />
			{/each}
		</InputOtp.Group>
	</InputOtp.Root>
</div>
