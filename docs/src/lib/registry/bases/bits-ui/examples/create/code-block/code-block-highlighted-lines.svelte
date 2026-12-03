<script lang="ts">
	import * as CodeBlock from "$lib/registry/bases/bits-ui/ui/code-block/index.js";
	import { useHighlightedCode } from "$lib/registry/bases/bits-ui/hooks/use-highlighted-code.svelte.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";

	const source = `import { streamText } from "ai"

export async function POST(request: Request) {
  const { messages } = await request.json()

  const result = streamText({
    model: "anthropic/claude-sonnet-4.5",
    messages,
  })

  return result.toUIMessageStreamResponse()
}`;

	const lines = useHighlightedCode(
		() => source,
		() => "ts"
	);
</script>

<Example title="Highlighted Lines">
	<CodeBlock.Root>
		<CodeBlock.Content lineNumbers>
			{#each lines.current as line, index (index)}
				<CodeBlock.Line
					variant={index >= 5 && index <= 8 ? "highlighted" : "default"}
					code={line}
				/>
			{/each}
		</CodeBlock.Content>
	</CodeBlock.Root>
</Example>
