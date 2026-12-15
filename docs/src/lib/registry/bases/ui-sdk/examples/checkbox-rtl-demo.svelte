<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Checkbox } from "$lib/registry/bases/ui-sdk/ui/checkbox/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		ar: {
			terms: "قبول الشروط والأحكام",
			termsDescription: "بتحديد هذا المربع، فإنك توافق على الشروط.",
			notifications: "تفعيل الإشعارات",
			notificationsDescription: "يمكنك تفعيل الإشعارات أو إيقافها في أي وقت.",
		},
		en: {
			terms: "Accept terms and conditions",
			termsDescription: "Select this checkbox to accept the terms.",
			notifications: "Enable notifications",
			notificationsDescription: "You can turn notifications on or off at any time.",
		},
		he: {
			terms: "אישור התנאים וההגבלות",
			termsDescription: "סמן את התיבה כדי לאשר את התנאים.",
			notifications: "הפעלת התראות",
			notificationsDescription: "אפשר להפעיל או לכבות התראות בכל עת.",
		},
	};
	const text = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<Field.Group class="max-w-sm">
		<Field.Field orientation="horizontal">
			<Checkbox id="terms-checkbox-rtl" name="terms-checkbox" />
			<Label for="terms-checkbox-rtl">{text.terms}</Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Checkbox id="terms-checkbox-2-rtl" name="terms-checkbox-2" checked />
			<Field.Content>
				<Field.Label for="terms-checkbox-2-rtl">{text.terms}</Field.Label>
				<Field.Description>{text.termsDescription}</Field.Description>
			</Field.Content>
		</Field.Field>
		<Field.Field orientation="horizontal" data-disabled>
			<Checkbox id="toggle-checkbox-rtl" name="toggle-checkbox" disabled />
			<Field.Label for="toggle-checkbox-rtl">{text.notifications}</Field.Label>
		</Field.Field>
		<Field.Label>
			<Field.Field orientation="horizontal">
				<Checkbox id="toggle-checkbox-2-rtl" name="toggle-checkbox-2" />
				<Field.Content>
					<Field.Title>{text.notifications}</Field.Title>
					<Field.Description>{text.notificationsDescription}</Field.Description>
				</Field.Content>
			</Field.Field>
		</Field.Label>
	</Field.Group>
</div>
