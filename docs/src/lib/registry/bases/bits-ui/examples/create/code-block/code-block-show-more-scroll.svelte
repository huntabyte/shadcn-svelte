<script lang="ts">
	import * as CodeBlock from "$lib/registry/bases/bits-ui/ui/code-block/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { useHighlightedCode } from "$lib/registry/bases/bits-ui/hooks/use-highlighted-code.svelte.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";

	const chat = `"use client"

import * as React from "react"
import { useChat } from "@ai-sdk/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Chat() {
  const [input, setInput] = React.useState("")
  const { messages, sendMessage, status } = useChat()

  return (
    <div className="flex flex-col gap-4">
      {messages.map((message) => (
        <div key={message.id}>
          {message.parts.map((part, index) =>
            part.type === "text" ? <p key={index}>{part.text}</p> : null
          )}
        </div>
      ))}
      <form
        onSubmit={(event) => {
          event.preventDefault()
          sendMessage({ text: input })
          setInput("")
        }}
      >
        <Input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask anything" />
        <Button disabled={status !== "ready"}>Send</Button>
      </form>
    </div>
  )
}`;

	const id = $props.id();

	let expanded = $state(false);

	const lines = useHighlightedCode(
		() => chat,
		() => "tsx"
	);
</script>

<Example title="Show More with Max Height">
	<CodeBlock.Root>
		<CodeBlock.Header>
			<CodeBlock.Title>components/chat.tsx</CodeBlock.Title>
			<CodeBlock.Actions>
				<CodeBlock.CopyButton value={chat} />
			</CodeBlock.Actions>
		</CodeBlock.Header>
		<CodeBlock.Content
			{id}
			lineNumbers
			class={expanded ? "max-h-96 scroll-fade-y" : "max-h-64 scroll-fade-y overflow-y-hidden"}
		>
			{#each lines.current as line, index (index)}
				<CodeBlock.Line code={line} />
			{/each}
		</CodeBlock.Content>
		<CodeBlock.Footer class="justify-center">
			<Button
				variant="ghost"
				size="xs"
				aria-expanded={expanded}
				aria-controls={id}
				onclick={() => (expanded = !expanded)}
			>
				<IconPlaceholder
					lucide="ChevronDownIcon"
					tabler="IconChevronDown"
					hugeicons="ArrowDown01Icon"
					phosphor="CaretDownIcon"
					remixicon="RiArrowDownSLine"
					class="transition-transform in-aria-expanded:rotate-180 aria-expanded:rotate-180"
				/>
				{expanded ? "Show less" : "Show more"}
			</Button>
		</CodeBlock.Footer>
	</CodeBlock.Root>
</Example>
