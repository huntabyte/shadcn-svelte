<script lang="ts" module>
	import { Button as Primitive } from "@ui-sdk/svelte/button";
	import { type VariantProps, tv } from "tailwind-variants";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	export const buttonVariants = tv({
		base: "cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
		variants: {
			variant: {
				default: "cn-button-variant-default",
				outline: "cn-button-variant-outline",
				secondary: "cn-button-variant-secondary",
				ghost: "cn-button-variant-ghost",
				destructive: "cn-button-variant-destructive",
				link: "cn-button-variant-link",
			},
			size: {
				default: "cn-button-size-default",
				xs: "cn-button-size-xs",
				sm: "cn-button-size-sm",
				lg: "cn-button-size-lg",
				icon: "cn-button-size-icon",
				"icon-xs": "cn-button-size-icon-xs",
				"icon-sm": "cn-button-size-icon-sm",
				"icon-lg": "cn-button-size-icon-lg",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>["variant"];
	export type ButtonSize = VariantProps<typeof buttonVariants>["size"];

	export type ButtonProps = ComponentProps<typeof Primitive> & {
		variant?: ButtonVariant;
		size?: ButtonSize;
		href?: string;
		"data-slot"?: string;
		ref?: HTMLElement | null;
	};
</script>

<script lang="ts">
	let {
		class: className,
		variant = "default",
		size = "default",
		href,
		"data-slot": slot,
		ref = $bindable(null),
		render,
		...props
	}: ButtonProps = $props();
</script>

{#snippet link({
	props: attributes,
	children,
	state,
}: Parameters<NonNullable<ButtonProps["render"]>>[0])}
	<a
		{...attributes}
		data-slot={slot ?? attributes["data-slot"]}
		href={state.disabled ? undefined : href}
		role={state.disabled ? "link" : undefined}
	>
		{@render children?.(state)}
	</a>
{/snippet}

{#snippet button({
	props: attributes,
	children,
	state,
}: Parameters<NonNullable<ButtonProps["render"]>>[0])}
	<button {...attributes} data-slot={slot}>
		{@render children?.(state)}
	</button>
{/snippet}

<Primitive
	{...props}
	render={render ?? (href ? link : slot ? button : undefined)}
	class={cn(buttonVariants({ variant, size }), className)}
	{@attach (element) => {
		ref = element;
		return () => {
			if (ref === element) ref = null;
		};
	}}
/>
