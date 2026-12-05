<script lang="ts">
	import { FieldErrors as FormsnapFieldErrors, type FieldErrorsProps } from "formsnap";
	import { FieldError } from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import type { WithoutChildrenOrChild } from "$lib/utils.js";

	let { ref = $bindable(null), ...restProps }: WithoutChildrenOrChild<FieldErrorsProps> = $props();
</script>

<FormsnapFieldErrors bind:ref {...restProps}>
	{#snippet child({ props, errors })}
		<div {...props} class="contents">
			<FieldError role={undefined} errors={errors.map((message) => ({ message }))} />
		</div>
	{/snippet}
</FormsnapFieldErrors>
