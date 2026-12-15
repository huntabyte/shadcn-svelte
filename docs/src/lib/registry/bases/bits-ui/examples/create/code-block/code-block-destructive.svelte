<script lang="ts">
	import * as CodeBlock from "$lib/registry/bases/bits-ui/ui/code-block/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";

	const error = `TypeError: Cannot read properties of undefined (reading 'map')
    at MessageList (components/message-list.tsx:18:22)
    at renderWithHooks (react-dom.development.js:16305:18)
    at mountIndeterminateComponent (react-dom.development.js:20069:13)`;
</script>

<Example title="Destructive">
	<CodeBlock.Root variant="destructive">
		<CodeBlock.Header>
			<CodeBlock.Title>Error</CodeBlock.Title>
			<CodeBlock.Actions>
				<CodeBlock.CopyButton value={error} />
			</CodeBlock.Actions>
		</CodeBlock.Header>
		<CodeBlock.Content wrap code={error} />
	</CodeBlock.Root>
</Example>
