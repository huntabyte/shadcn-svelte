<script lang="ts">
	import * as NativeSelect from "$lib/registry/bases/ui-sdk/ui/native-select/index.js";
</script>

<NativeSelect.Root aria-label="Fruit" disabled>
	<NativeSelect.Option value="">Disabled</NativeSelect.Option>
	<NativeSelect.Option value="apple">Apple</NativeSelect.Option>
	<NativeSelect.Option value="banana">Banana</NativeSelect.Option>
	<NativeSelect.Option value="blueberry">Blueberry</NativeSelect.Option>
</NativeSelect.Root>
