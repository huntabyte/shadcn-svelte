<script lang="ts">
	import * as Resizable from "$lib/registry/bases/ui-sdk/ui/resizable/index.js";
</script>

<Resizable.PaneGroup orientation="horizontal" class="min-h-[200px] max-w-sm rounded-lg border">
	<Resizable.Pane id="pane-25" defaultSize={25}>
		<div class="flex h-full items-center justify-center p-6">
			<span class="font-semibold">Sidebar</span>
		</div>
	</Resizable.Pane>
	<Resizable.Handle withHandle />
	<Resizable.Pane id="pane-75" defaultSize={75}>
		<div class="flex h-full items-center justify-center p-6">
			<span class="font-semibold">Content</span>
		</div>
	</Resizable.Pane>
</Resizable.PaneGroup>
