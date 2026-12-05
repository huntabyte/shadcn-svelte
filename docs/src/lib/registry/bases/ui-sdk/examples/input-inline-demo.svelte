<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
</script>

<Field.Field orientation="horizontal">
	<Input type="search" aria-label="Search" placeholder="Search..." />
	<Button>Search</Button>
</Field.Field>
