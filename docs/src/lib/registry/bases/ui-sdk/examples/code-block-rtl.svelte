<script lang="ts">
	import DownloadIcon from "@lucide/svelte/icons/download";
	import FileCodeIcon from "@lucide/svelte/icons/file-code";
	import WrapTextIcon from "@lucide/svelte/icons/text-wrap";
	import * as CodeBlock from "$lib/registry/bases/ui-sdk/ui/code-block/index.js";
	import { useHighlightedCode } from "$lib/registry/bases/bits-ui/hooks/use-highlighted-code.svelte.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				wrap: "Wrap lines",
				download: "Download",
				copy: "Copy code",
			},
			ar: {
				wrap: "التفاف الأسطر",
				download: "تنزيل",
				copy: "نسخ الشفرة",
			},
			he: {
				wrap: "גלישת שורות",
				download: "הורדה",
				copy: "העתקת קוד",
			},
		}[locale()]
	);

	const code = `import { convertToModelMessages, streamText } from "ai"
import type { RequestHandler } from "./$types"

export const POST: RequestHandler = async ({ request }) => {
  const { messages } = await request.json()

  const result = streamText({
    model: "anthropic/claude-sonnet-4.5",
    system: "You are a helpful assistant. Answer in one short paragraph.",
    messages: await convertToModelMessages(messages),
  })

  return result.toUIMessageStreamResponse()
}`;

	function download(value: string, filename: string) {
		const url = URL.createObjectURL(new Blob([value], { type: "text/plain" }));
		const link = document.createElement("a");
		link.href = url;
		link.download = filename;
		link.click();
		URL.revokeObjectURL(url);
	}

	let wrap = $state(false);

	const lines = useHighlightedCode(
		() => code,
		() => "ts"
	);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-md">
	<div class="w-full">
		<CodeBlock.Root>
			<CodeBlock.Header>
				<CodeBlock.Title>
					<FileCodeIcon />
					src/routes/api/chat/+server.ts
				</CodeBlock.Title>
				<CodeBlock.Actions>
					<Button
						variant="ghost"
						size="icon-xs"
						aria-label={text.wrap}
						aria-pressed={wrap}
						class="aria-pressed:text-foreground"
						onclick={() => (wrap = !wrap)}
					>
						<WrapTextIcon />
					</Button>
					<Button
						variant="ghost"
						size="icon-xs"
						aria-label={text.download}
						onclick={() => download(code, "+server.ts")}
					>
						<DownloadIcon />
					</Button>
					<CodeBlock.CopyButton value={code} aria-label={text.copy} />
				</CodeBlock.Actions>
			</CodeBlock.Header>
			<CodeBlock.Content dir="ltr" {wrap} lineNumbers>
				{#each lines.current as line, index (index)}
					<CodeBlock.Line
						variant={index >= 6 && index <= 10 ? "highlighted" : "default"}
						code={line}
					/>
				{/each}
			</CodeBlock.Content>
		</CodeBlock.Root>
	</div>
</div>
