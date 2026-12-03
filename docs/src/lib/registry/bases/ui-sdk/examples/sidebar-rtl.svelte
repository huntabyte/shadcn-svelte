<script lang="ts">
	import * as Sidebar from "$lib/registry/bases/ui-sdk/ui/sidebar/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full">
	<Sidebar.Provider class="min-h-48 w-full">
		<Sidebar.Root side="right" collapsible="none" class="rounded-md border">
			<Sidebar.Header>مساحة العمل</Sidebar.Header>
			<Sidebar.Content>
				<Sidebar.Group>
					<Sidebar.GroupLabel>المشروع</Sidebar.GroupLabel>
					<Sidebar.GroupContent>
						<Sidebar.Menu>
							<Sidebar.MenuItem
								><Sidebar.MenuButton isActive>نظرة عامة</Sidebar.MenuButton></Sidebar.MenuItem
							>
							<Sidebar.MenuItem><Sidebar.MenuButton>النشاط</Sidebar.MenuButton></Sidebar.MenuItem>
						</Sidebar.Menu>
					</Sidebar.GroupContent>
				</Sidebar.Group>
			</Sidebar.Content>
		</Sidebar.Root>
	</Sidebar.Provider>
</div>
