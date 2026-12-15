<script lang="ts">
	import { FieldError } from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import { FormFieldState } from "./context.svelte.js";
	import type { ComponentProps } from "svelte";

	let {
		ref = $bindable(null),
		...restProps
	}: Omit<ComponentProps<typeof FieldError>, "errors"> = $props();

	const fieldState = FormFieldState.get();
</script>

<FieldError
	bind:ref
	id={fieldState.errorId}
	errors={fieldState.field.errors?.map((message) => ({ message }))}
	{...restProps}
/>
