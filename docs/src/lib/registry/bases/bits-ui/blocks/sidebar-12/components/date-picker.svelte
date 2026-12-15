<script lang="ts">
	import * as Sidebar from "$lib/registry/bases/bits-ui/ui/sidebar/index.js";
	import { Calendar } from "$lib/registry/bases/bits-ui/ui/calendar/index.js";
</script>

<Sidebar.Group class="px-0">
	<Sidebar.GroupContent>
		<Calendar
			readonly
			type="single"
			class="select-none [&_[data-bits-calendar-head-cell]]:w-[33px] [&_[role=gridcell]]:w-[33px] [&_[role=gridcell]_[role=button][data-today]]:bg-sidebar-primary [&_[role=gridcell]_[role=button][data-today]]:text-sidebar-primary-foreground"
		/>
	</Sidebar.GroupContent>
</Sidebar.Group>
