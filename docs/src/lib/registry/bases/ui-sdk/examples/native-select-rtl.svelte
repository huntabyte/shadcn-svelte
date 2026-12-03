<script lang="ts">
	import * as NativeSelect from "$lib/registry/bases/ui-sdk/ui/native-select/index.js";
</script>

<div dir="rtl" class="w-full max-w-sm">
	<NativeSelect.Root aria-label="Status">
		<NativeSelect.Option value="">Select status</NativeSelect.Option>
		<NativeSelect.Option value="todo">Todo</NativeSelect.Option>
		<NativeSelect.Option value="in-progress">In Progress</NativeSelect.Option>
		<NativeSelect.Option value="done">Done</NativeSelect.Option>
		<NativeSelect.Option value="cancelled">Cancelled</NativeSelect.Option>
	</NativeSelect.Root>
</div>
