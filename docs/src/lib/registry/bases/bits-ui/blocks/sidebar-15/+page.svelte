<script lang="ts">
	import * as Breadcrumb from "$lib/registry/bases/bits-ui/ui/breadcrumb/index.js";
	import * as Sidebar from "$lib/registry/bases/bits-ui/ui/sidebar/index.js";
	import { Separator } from "$lib/registry/bases/bits-ui/ui/separator/index.js";
	import SidebarLeft from "./components/sidebar-left.svelte";
	import SidebarRight from "./components/sidebar-right.svelte";
</script>

<Sidebar.Provider>
	<SidebarLeft />
	<Sidebar.Inset>
		<header class="sticky top-0 flex h-14 shrink-0 items-center gap-2 bg-background">
			<div class="flex flex-1 items-center gap-2 px-3">
				<Sidebar.Trigger />
				<Separator orientation="vertical" class="me-2 data-vertical:h-4 data-vertical:self-auto" />
				<Breadcrumb.Root>
					<Breadcrumb.List>
						<Breadcrumb.Item>
							<Breadcrumb.Page class="line-clamp-1">
								Project Management & Task Tracking
							</Breadcrumb.Page>
						</Breadcrumb.Item>
					</Breadcrumb.List>
				</Breadcrumb.Root>
			</div>
		</header>
		<div class="flex flex-1 flex-col gap-4 p-4">
			<div class="mx-auto h-24 w-full max-w-3xl rounded-xl bg-muted/50"></div>
			<div class="mx-auto h-[100vh] w-full max-w-3xl rounded-xl bg-muted/50"></div>
		</div>
	</Sidebar.Inset>
	<SidebarRight />
</Sidebar.Provider>
