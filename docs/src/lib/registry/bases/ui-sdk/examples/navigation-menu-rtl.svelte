<script lang="ts">
	import CircleAlertIcon from "@lucide/svelte/icons/circle-alert";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import * as NavigationMenu from "$lib/registry/bases/ui-sdk/ui/navigation-menu/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			gettingStarted: "Getting started",
			introduction: "Introduction",
			installation: "Installation",
			typography: "Typography",
			components: "Components",
			alerts: "Alerts",
			checkboxes: "Checkboxes",
		},
		ar: {
			gettingStarted: "البدء",
			introduction: "المقدمة",
			installation: "التثبيت",
			typography: "أسلوب الكتابة",
			components: "المكونات",
			alerts: "التنبيهات",
			checkboxes: "مربعات الاختيار",
		},
		he: {
			gettingStarted: "צעדים ראשונים",
			introduction: "מבוא",
			installation: "התקנה",
			typography: "טיפוגרפיה",
			components: "רכיבים",
			alerts: "התראות",
			checkboxes: "תיבות סימון",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<NavigationMenu.Root>
		<NavigationMenu.List>
			<NavigationMenu.Item value="getting-started">
				<NavigationMenu.Trigger>{copy.gettingStarted}</NavigationMenu.Trigger>
				<NavigationMenu.Content class="grid w-56 gap-1 p-2">
					<NavigationMenu.Link href="/docs">{copy.introduction}</NavigationMenu.Link>
					<NavigationMenu.Link href="/docs/installation">{copy.installation}</NavigationMenu.Link>
					<NavigationMenu.Link href="/docs/typeset">{copy.typography}</NavigationMenu.Link>
				</NavigationMenu.Content>
			</NavigationMenu.Item>
			<NavigationMenu.Item value="components">
				<NavigationMenu.Trigger>{copy.components}</NavigationMenu.Trigger>
				<NavigationMenu.Content class="grid w-56 gap-1 p-2">
					<NavigationMenu.Link
						href="/docs/components/ui-sdk/alert"
						class="flex-row items-center gap-2"
					>
						<CircleAlertIcon />
						{copy.alerts}
					</NavigationMenu.Link>
					<NavigationMenu.Link
						href="/docs/components/ui-sdk/checkbox"
						class="flex-row items-center gap-2"
					>
						<CircleCheckIcon />
						{copy.checkboxes}
					</NavigationMenu.Link>
				</NavigationMenu.Content>
			</NavigationMenu.Item>
		</NavigationMenu.List>
	</NavigationMenu.Root>
</div>
