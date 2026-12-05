<script lang="ts">
	import {
		ButtonGroup,
		ButtonGroupText,
	} from "$lib/registry/bases/bits-ui/ui/button-group/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import { Input } from "$lib/registry/bases/bits-ui/ui/input/index.js";
	import { Label } from "$lib/registry/bases/bits-ui/ui/label/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Text">
	<div class="flex flex-col gap-4">
		<ButtonGroup>
			<ButtonGroupText>Text</ButtonGroupText>
			<Button variant="outline">Another Button</Button>
		</ButtonGroup>
		<ButtonGroup>
			<ButtonGroupText>
				{#snippet child({ props })}
					<Label for="input-text" {...props}>GPU Size</Label>
				{/snippet}
			</ButtonGroupText>
			<Input id="input-text" placeholder="Type something here..." />
		</ButtonGroup>
	</div>
</Example>
