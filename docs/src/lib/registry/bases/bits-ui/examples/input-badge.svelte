<script lang="ts">
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import { Badge } from "$lib/registry/bases/bits-ui/ui/badge/index.js";
	import { Input } from "$lib/registry/bases/bits-ui/ui/input/index.js";
</script>

<Field.Field>
	<Field.Label for="input-badge">
		Webhook URL
		<Badge variant="secondary" class="ml-auto">Beta</Badge>
	</Field.Label>
	<Input id="input-badge" type="url" placeholder="https://api.example.com/webhook" />
</Field.Field>
