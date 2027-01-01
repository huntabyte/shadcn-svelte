<script lang="ts">
	import * as AlertDialog from "$lib/registry/bases/ui-sdk/ui/alert-dialog/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	let open = $state(false);

	const locale = useRtlPreviewLocale();
	const translations = {
		ar: {
			trigger: "عرض التأكيد",
			title: "هل أنت متأكد؟",
			description: "سيُحذف حسابك نهائيًا. لا يمكنك التراجع عن هذا الإجراء.",
			cancel: "إلغاء",
			continue: "متابعة",
		},
		en: {
			trigger: "Show confirmation",
			title: "Are you sure?",
			description: "Your account will be deleted permanently. This action cannot be undone.",
			cancel: "Cancel",
			continue: "Continue",
		},
		he: {
			trigger: "הצגת אישור",
			title: "האם ברצונך להמשיך?",
			description: "החשבון שלך יימחק לצמיתות. לא ניתן לבטל את הפעולה.",
			cancel: "ביטול",
			continue: "המשך",
		},
	};
	const text = $derived(translations[locale()]);
</script>

<div
	dir={locale() === "en" ? "ltr" : "rtl"}
	lang={locale()}
	class="flex w-fit max-w-full flex-wrap gap-4"
>
	<AlertDialog.Root bind:open>
		<AlertDialog.Trigger class={buttonVariants({ variant: "outline" })}>
			{text.trigger}
		</AlertDialog.Trigger>
		<AlertDialog.Content>
			<AlertDialog.Header>
				<AlertDialog.Title>{text.title}</AlertDialog.Title>
				<AlertDialog.Description>
					{text.description}
				</AlertDialog.Description>
			</AlertDialog.Header>
			<AlertDialog.Footer>
				<AlertDialog.Cancel>{text.cancel}</AlertDialog.Cancel>
				<AlertDialog.Action onclick={() => (open = false)}>{text.continue}</AlertDialog.Action>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Root>
</div>
