<script lang="ts">
	import * as Resizable from "$lib/registry/bases/ui-sdk/ui/resizable/index.js";
</script>

<div dir="rtl" class="w-full max-w-sm">
	<Resizable.PaneGroup class="w-full max-w-md rounded-lg border">
		<Resizable.Pane defaultSize={50}>
			<div class="grid h-32 place-items-center">One</div>
		</Resizable.Pane>
		<Resizable.Handle withHandle />
		<Resizable.Pane defaultSize={50}>
			<div class="grid h-32 place-items-center">Two</div>
		</Resizable.Pane>
	</Resizable.PaneGroup>
</div>
