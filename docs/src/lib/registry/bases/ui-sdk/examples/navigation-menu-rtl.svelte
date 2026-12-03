<script lang="ts">
	import CircleAlertIcon from "@lucide/svelte/icons/circle-alert";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import * as NavigationMenu from "$lib/registry/bases/ui-sdk/ui/navigation-menu/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full">
	<NavigationMenu.Root>
		<NavigationMenu.List>
			<NavigationMenu.Item value="getting-started">
				<NavigationMenu.Trigger>البدء</NavigationMenu.Trigger>
				<NavigationMenu.Content class="grid w-56 gap-1 p-2">
					<NavigationMenu.Link href="/docs">المقدمة</NavigationMenu.Link>
					<NavigationMenu.Link href="/docs/installation">التثبيت</NavigationMenu.Link>
					<NavigationMenu.Link href="/docs/typeset">الطباعة</NavigationMenu.Link>
				</NavigationMenu.Content>
			</NavigationMenu.Item>
			<NavigationMenu.Item value="components">
				<NavigationMenu.Trigger>المكونات</NavigationMenu.Trigger>
				<NavigationMenu.Content class="grid w-56 gap-1 p-2">
					<NavigationMenu.Link
						href="/docs/components/ui-sdk/alert"
						class="flex-row items-center gap-2"
					>
						<CircleAlertIcon /> التنبيهات
					</NavigationMenu.Link>
					<NavigationMenu.Link
						href="/docs/components/ui-sdk/checkbox"
						class="flex-row items-center gap-2"
					>
						<CircleCheckIcon /> مربعات الاختيار
					</NavigationMenu.Link>
				</NavigationMenu.Content>
			</NavigationMenu.Item>
		</NavigationMenu.List>
	</NavigationMenu.Root>
</div>
