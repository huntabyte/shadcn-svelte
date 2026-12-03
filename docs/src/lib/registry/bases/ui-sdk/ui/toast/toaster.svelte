<script lang="ts">
	import ToastAction from "./toast-action.svelte";
	import ToastClose from "./toast-close.svelte";
	import ToastContent from "./toast-content.svelte";
	import ToastDescription from "./toast-description.svelte";
	import ToastIcon from "./toast-icon.svelte";
	import ToastRegion from "./toast-region.svelte";
	import ToastTitle from "./toast-title.svelte";
	import Toast from "./toast.svelte";
	import type { ComponentProps } from "svelte";

	let { children: content, ...props }: ComponentProps<typeof ToastRegion> = $props();
</script>

<ToastRegion {...props}>
	{#snippet children(toast, item)}
		{#if content}
			{@render content(toast, item)}
		{:else}
			<Toast>
				<ToastContent>
					<ToastIcon type={toast.type} />
					<div class="flex min-w-0 flex-1 flex-col gap-1">
						<ToastTitle />
						<ToastDescription />
					</div>
					<ToastAction />
					<ToastClose />
				</ToastContent>
			</Toast>
		{/if}
	{/snippet}
</ToastRegion>
