<script lang="ts">
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import { Checkbox } from "$lib/registry/bases/bits-ui/ui/checkbox/index.js";
</script>

<Field.Label for="checkbox-demo">
	<Field.Field orientation="horizontal">
		<Checkbox id="checkbox-demo" checked />
		<Field.Label for="checkbox-demo" class="line-clamp-1">
			I agree to the terms and conditions
		</Field.Label>
	</Field.Field>
</Field.Label>
