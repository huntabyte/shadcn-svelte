<script lang="ts">
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				open: "Open menu",
				account: "Account",
				profile: "Profile",
				billing: "Billing",
				settings: "Settings",
				invite: "Invite team members",
				email: "Email",
				message: "Message",
				status: "Status bar",
				position: "Position",
				top: "Top",
				bottom: "Bottom",
				logout: "Sign out",
			},
			ar: {
				open: "افتح القائمة",
				account: "الحساب",
				profile: "الملف الشخصي",
				billing: "الفوترة",
				settings: "الإعدادات",
				invite: "دعوة أعضاء الفريق",
				email: "البريد الإلكتروني",
				message: "رسالة",
				status: "شريط الحالة",
				position: "الموضع",
				top: "أعلى",
				bottom: "أسفل",
				logout: "تسجيل الخروج",
			},
			he: {
				open: "פתיחת תפריט",
				account: "חשבון",
				profile: "פרופיל",
				billing: "חיוב",
				settings: "הגדרות",
				invite: "הזמנת חברי צוות",
				email: "דוא״ל",
				message: "הודעה",
				status: "שורת מצב",
				position: "מיקום",
				top: "למעלה",
				bottom: "למטה",
				logout: "התנתקות",
			},
		}[locale()]
	);

	let statusBar = $state(true);
	let position = $state("bottom");
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })}
			>{text.open}</DropdownMenu.Trigger
		>
		<DropdownMenu.Content align="start" class="w-56">
			<DropdownMenu.Group>
				<DropdownMenu.Label>{text.account}</DropdownMenu.Label>
				<DropdownMenu.Item value="profile">{text.profile}</DropdownMenu.Item>
				<DropdownMenu.Item value="billing">{text.billing}</DropdownMenu.Item>
				<DropdownMenu.Item value="settings">{text.settings}</DropdownMenu.Item>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger>{text.invite}</DropdownMenu.SubTrigger>
				<DropdownMenu.SubContent>
					<DropdownMenu.Item value="invite-email">{text.email}</DropdownMenu.Item>
					<DropdownMenu.Item value="invite-message">{text.message}</DropdownMenu.Item>
				</DropdownMenu.SubContent>
			</DropdownMenu.Sub>
			<DropdownMenu.CheckboxItem value="status" bind:checked={statusBar}
				>{text.status}</DropdownMenu.CheckboxItem
			>
			<DropdownMenu.RadioGroup bind:value={position}>
				<DropdownMenu.Label>{text.position}</DropdownMenu.Label>
				<DropdownMenu.RadioItem value="top">{text.top}</DropdownMenu.RadioItem>
				<DropdownMenu.RadioItem value="bottom">{text.bottom}</DropdownMenu.RadioItem>
			</DropdownMenu.RadioGroup>
			<DropdownMenu.Separator />
			<DropdownMenu.Item value="logout" variant="destructive">{text.logout}</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</div>
