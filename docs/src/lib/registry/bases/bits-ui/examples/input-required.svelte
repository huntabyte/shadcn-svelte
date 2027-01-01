<script lang="ts">
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import { Input } from "$lib/registry/bases/bits-ui/ui/input/index.js";
</script>

<Field.Field>
	<Field.Label for="input-required">
		Required Field <span class="text-destructive">*</span>
	</Field.Label>
	<Input id="input-required" placeholder="This field is required" required />
	<Field.Description>This field must be filled out.</Field.Description>
</Field.Field>
