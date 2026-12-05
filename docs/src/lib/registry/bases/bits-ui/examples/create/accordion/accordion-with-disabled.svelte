<script lang="ts">
	import * as Accordion from "$lib/registry/bases/bits-ui/ui/accordion/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";

	const items = [
		{
			value: "item-1",
			trigger: "Can I access my account history?",
			content:
				"Yes, you can view your complete account history including all transactions, plan changes, and support tickets in the Account History section of your dashboard.",
			disabled: false,
		},
		{
			value: "item-2",
			trigger: "Premium feature information",
			content:
				"This section contains information about premium features. Upgrade your plan to access this content.",
			disabled: true,
		},
		{
			value: "item-3",
			trigger: "How do I update my email address?",
			content:
				"You can update your email address in your account settings. You'll receive a verification email at your new address to confirm the change.",
			disabled: false,
		},
	];
</script>

<Example title="With Disabled">
	<Accordion.Root
		type="single"
		class="mx-auto max-w-lg overflow-hidden border style-vega:rounded-lg style-nova:rounded-lg style-lyra:rounded-none style-maia:rounded-lg style-mira:rounded-lg"
	>
		{#each items as item (item.value)}
			<Accordion.Item
				value={item.value}
				disabled={item.disabled}
				class="p-1 data-[state=open]:bg-muted/50"
			>
				<Accordion.Trigger class="style-vega:px-4 style-nova:px-2.5 style-lyra:px-2">
					{item.trigger}
				</Accordion.Trigger>
				<Accordion.Content class="style-vega:px-4 style-nova:px-2.5 style-lyra:px-2">
					{item.content}
				</Accordion.Content>
			</Accordion.Item>
		{/each}
	</Accordion.Root>
</Example>
