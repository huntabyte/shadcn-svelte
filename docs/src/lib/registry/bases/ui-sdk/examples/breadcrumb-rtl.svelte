<script lang="ts">
	import * as Breadcrumb from "$lib/registry/bases/ui-sdk/ui/breadcrumb/index.js";
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		ar: {
			home: "الرئيسية",
			open: "فتح القائمة",
			docs: "التوثيق",
			themes: "السمات",
			components: "المكونات",
			current: "مسار التنقل",
		},
		en: {
			home: "Home",
			open: "Open menu",
			docs: "Documentation",
			themes: "Themes",
			components: "Components",
			current: "Breadcrumb",
		},
		he: {
			home: "בית",
			open: "פתיחת תפריט",
			docs: "תיעוד",
			themes: "ערכות נושא",
			components: "רכיבים",
			current: "נתיב ניווט",
		},
	};
	const text = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<Breadcrumb.Root aria-label={text.current}>
		<Breadcrumb.List>
			<Breadcrumb.Item>
				<Breadcrumb.Link href="#">{text.home}</Breadcrumb.Link>
			</Breadcrumb.Item>
			<Breadcrumb.Separator />
			<Breadcrumb.Item>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger>
						{#snippet render({ props })}
							<Button {...props} size="icon-sm" variant="ghost">
								<Breadcrumb.Ellipsis />
								<span class="sr-only">{text.open}</span>
							</Button>
						{/snippet}
					</DropdownMenu.Trigger>
					<DropdownMenu.Content align="start">
						<DropdownMenu.Group>
							<DropdownMenu.Item value="docs">{text.docs}</DropdownMenu.Item>
							<DropdownMenu.Item value="themes">{text.themes}</DropdownMenu.Item>
							<DropdownMenu.Item value="github">GitHub</DropdownMenu.Item>
						</DropdownMenu.Group>
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			</Breadcrumb.Item>
			<Breadcrumb.Separator />
			<Breadcrumb.Item>
				<Breadcrumb.Link href="#">{text.components}</Breadcrumb.Link>
			</Breadcrumb.Item>
			<Breadcrumb.Separator />
			<Breadcrumb.Item>
				<Breadcrumb.Page>{text.current}</Breadcrumb.Page>
			</Breadcrumb.Item>
		</Breadcrumb.List>
	</Breadcrumb.Root>
</div>
