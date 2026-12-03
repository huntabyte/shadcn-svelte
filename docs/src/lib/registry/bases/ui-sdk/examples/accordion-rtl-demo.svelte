<script lang="ts">
	import * as Accordion from "$lib/registry/bases/ui-sdk/ui/accordion/index.js";
</script>

<div dir="rtl" class="w-full">
	<Accordion.Root defaultValue={["shipping"]} class="w-full max-w-sm">
		<Accordion.Item value="shipping">
			<Accordion.Trigger>Shipping options</Accordion.Trigger>
			<Accordion.Content>Choose standard or express shipping at checkout.</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="returns">
			<Accordion.Trigger>Return policy</Accordion.Trigger>
			<Accordion.Content>Return unused items within 30 days.</Accordion.Content>
		</Accordion.Item>
	</Accordion.Root>
</div>
