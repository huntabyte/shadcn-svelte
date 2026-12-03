<script lang="ts">
	import * as NativeSelect from "$lib/registry/bases/bits-ui/ui/native-select/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Basic">
	<NativeSelect.Root>
		<NativeSelect.Option value="">Select a fruit</NativeSelect.Option>
		<NativeSelect.Option value="apple">Apple</NativeSelect.Option>
		<NativeSelect.Option value="banana">Banana</NativeSelect.Option>
		<NativeSelect.Option value="blueberry">Blueberry</NativeSelect.Option>
		<NativeSelect.Option value="grapes" disabled>Grapes</NativeSelect.Option>
		<NativeSelect.Option value="pineapple">Pineapple</NativeSelect.Option>
	</NativeSelect.Root>
</Example>
