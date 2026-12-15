<script lang="ts">
	import * as Breadcrumb from "$lib/registry/bases/bits-ui/ui/breadcrumb/index.js";
	import * as Sidebar from "$lib/registry/bases/bits-ui/ui/sidebar/index.js";
	import { Separator } from "$lib/registry/bases/bits-ui/ui/separator/index.js";
	import AppSidebar from "./components/app-sidebar.svelte";
</script>

<Sidebar.Provider>
	<AppSidebar />
	<Sidebar.Inset>
		<header class="sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
			<Sidebar.Trigger class="-ms-1" />
			<Separator orientation="vertical" class="me-2 data-vertical:h-4 data-vertical:self-auto" />
			<Breadcrumb.Root>
				<Breadcrumb.List>
					<Breadcrumb.Item>
						<Breadcrumb.Page>October 2024</Breadcrumb.Page>
					</Breadcrumb.Item>
				</Breadcrumb.List>
			</Breadcrumb.Root>
		</header>
		<div class="flex flex-1 flex-col gap-4 p-4">
			<div class="grid auto-rows-min gap-4 md:grid-cols-5">
				{#each Array.from({ length: 20 }) as _, index (index)}
					<div class="aspect-square rounded-xl bg-muted/50"></div>
				{/each}
			</div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
