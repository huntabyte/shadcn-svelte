<script lang="ts">
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Textarea } from "$lib/registry/bases/ui-sdk/ui/textarea/index.js";

	let message = $state("");
	let sent = $state(false);
	function send(event: SubmitEvent) {
		event.preventDefault();
		if (!message.trim()) return;
		message = "";
		sent = true;
	}
</script>

<form class="grid w-full max-w-sm gap-2" onsubmit={send}>
	<Textarea
		bind:value={message}
		aria-label="Message"
		placeholder="Type your message here."
		required
	/>
	<Button type="submit">Send message</Button>
	{#if sent}<p role="status" class="text-sm text-muted-foreground">Message sent.</p>{/if}
</form>
