<script lang="ts">
	import * as Sidebar from "$lib/registry/bases/ui-sdk/ui/sidebar/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			workspace: "Workspace",
			project: "Project",
			overview: "Overview",
			activity: "Activity",
		},
		ar: {
			workspace: "مساحة العمل",
			project: "المشروع",
			overview: "نظرة عامة",
			activity: "النشاط",
		},
		he: {
			workspace: "סביבת עבודה",
			project: "פרויקט",
			overview: "סקירה כללית",
			activity: "פעילות",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full">
	<Sidebar.Provider class="min-h-48 w-full">
		<Sidebar.Root
			side={locale() === "en" ? "left" : "right"}
			collapsible="none"
			class="rounded-md border"
		>
			<Sidebar.Header>{t.workspace}</Sidebar.Header>
			<Sidebar.Content>
				<Sidebar.Group>
					<Sidebar.GroupLabel>{t.project}</Sidebar.GroupLabel>
					<Sidebar.GroupContent>
						<Sidebar.Menu>
							<Sidebar.MenuItem
								><Sidebar.MenuButton isActive>{t.overview}</Sidebar.MenuButton></Sidebar.MenuItem
							>
							<Sidebar.MenuItem
								><Sidebar.MenuButton>{t.activity}</Sidebar.MenuButton></Sidebar.MenuItem
							>
						</Sidebar.Menu>
					</Sidebar.GroupContent>
				</Sidebar.Group>
			</Sidebar.Content>
		</Sidebar.Root>
	</Sidebar.Provider>
</div>
