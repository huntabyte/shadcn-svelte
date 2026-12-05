<script lang="ts">
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import { Switch } from "$lib/registry/bases/bits-ui/ui/switch/index.js";
</script>

<Field.Field orientation="horizontal" class="w-fit">
	<Field.Label for="2fa">Multi-factor authentication</Field.Label>
	<Switch id="2fa" />
</Field.Field>
