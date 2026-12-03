<script lang="ts">
	import TriangleAlertIcon from "@lucide/svelte/icons/triangle-alert";
	import * as Alert from "$lib/registry/bases/bits-ui/ui/alert/index.js";
</script>

<Alert.Root
	class="max-w-md border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50"
>
	<TriangleAlertIcon />
	<Alert.Title>Your subscription will expire in 3 days.</Alert.Title>
	<Alert.Description>
		Renew now to avoid service interruption or upgrade to a paid plan to continue using the service.
	</Alert.Description>
</Alert.Root>
