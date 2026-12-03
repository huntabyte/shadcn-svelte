<script lang="ts">
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import * as Empty from "$lib/registry/bases/bits-ui/ui/empty/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Anomaly Alert" class="items-center justify-center">
	<Card.Root class="w-full max-w-xs">
		<Card.Content class="p-6">
			<Empty.Root class="mx-auto p-0">
				<Empty.Header>
					<Empty.Title>Get alerted for anomalies</Empty.Title>
					<Empty.Description>
						Automatically monitor your projects for anomalies and get notified.
					</Empty.Description>
				</Empty.Header>
				<Empty.Content>
					<Button>Upgrade to Observability Plus</Button>
				</Empty.Content>
			</Empty.Root>
		</Card.Content>
	</Card.Root>
</Example>
