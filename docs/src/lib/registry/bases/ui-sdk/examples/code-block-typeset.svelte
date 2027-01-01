<script lang="ts">
	import FileCodeIcon from "@lucide/svelte/icons/file-code";
	import * as CodeBlock from "$lib/registry/bases/ui-sdk/ui/code-block/index.js";
	import { useHighlightedCode } from "$lib/registry/bases/bits-ui/hooks/use-highlighted-code.svelte.js";

	const code = `import { convertToModelMessages, streamText } from "ai";
import type { RequestHandler } from "./$types";

export const POST: RequestHandler = async ({ request }) => {
	const { messages } = await request.json();
	const result = streamText({
		model: "anthropic/claude-sonnet-4.5",
		messages: await convertToModelMessages(messages),
	});

	return result.toUIMessageStreamResponse();
};`;

	const lines = useHighlightedCode(
		() => code,
		() => "ts"
	);
</script>

<div class="typeset w-full max-w-md">
	<h3>Stream a response</h3>
	<p>
		Create a route handler that calls <code>streamText</code> and returns the stream to the client.
	</p>
	<CodeBlock.Root>
		<CodeBlock.Header>
			<CodeBlock.Title>
				<FileCodeIcon />
				src/routes/api/chat/+server.ts
			</CodeBlock.Title>
			<CodeBlock.Actions>
				<CodeBlock.CopyButton value={code} />
			</CodeBlock.Actions>
		</CodeBlock.Header>
		<CodeBlock.Content lineNumbers>
			{#each lines.current as line, index (index)}
				<CodeBlock.Line code={line} />
			{/each}
		</CodeBlock.Content>
	</CodeBlock.Root>
	<p>
		The <code>Chat</code> class reads the stream on the client and renders the answer as it arrives.
	</p>
</div>
