---
title: Button
description: Displays a button or a component that looks like a button.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/button
  api: https://ui-sdk.dev/docs/svelte/components/button#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/button-demo.svelte";
	import ButtonSizeExample from "$lib/registry/bases/ui-sdk/examples/button-size-demo.svelte";
	import ButtonDefaultExample from "$lib/registry/bases/ui-sdk/examples/button-default-demo.svelte";
	import ButtonOutlineExample from "$lib/registry/bases/ui-sdk/examples/button-outline-demo.svelte";
	import ButtonSecondaryExample from "$lib/registry/bases/ui-sdk/examples/button-secondary-demo.svelte";
	import ButtonGhostExample from "$lib/registry/bases/ui-sdk/examples/button-ghost-demo.svelte";
	import ButtonDestructiveExample from "$lib/registry/bases/ui-sdk/examples/button-destructive-demo.svelte";
	import ButtonLinkExample from "$lib/registry/bases/ui-sdk/examples/button-link-demo.svelte";
	import ButtonIconExample from "$lib/registry/bases/ui-sdk/examples/button-icon-demo.svelte";
	import ButtonWithIconExample from "$lib/registry/bases/ui-sdk/examples/button-with-icon-demo.svelte";
	import ButtonRoundedExample from "$lib/registry/bases/ui-sdk/examples/button-rounded-demo.svelte";
	import ButtonSpinnerExample from "$lib/registry/bases/ui-sdk/examples/button-spinner-demo.svelte";
	import ButtonGroupExample from "$lib/registry/bases/ui-sdk/examples/button-group-demo.svelte";
	import ButtonRenderExample from "$lib/registry/bases/ui-sdk/examples/button-render-demo.svelte";
	import ButtonRtlExample from "$lib/registry/bases/ui-sdk/examples/button-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-button-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="button" />

## Usage

Set `aria-label` on icon-only buttons. Use a `render` snippet when the button needs to render as a different element.

## Cursor

Buttons use the default cursor unless you override it. Apply `cursor-pointer` to an individual button or set a cursor for buttons in your app stylesheet.

## Size

<ComponentPreview name="ui-sdk-button-size-demo" component={ButtonSizeExample}>

<div></div>

</ComponentPreview>

## Default

<ComponentPreview name="ui-sdk-button-default-demo" component={ButtonDefaultExample}>

<div></div>

</ComponentPreview>

## Outline

<ComponentPreview name="ui-sdk-button-outline-demo" component={ButtonOutlineExample}>

<div></div>

</ComponentPreview>

## Secondary

<ComponentPreview name="ui-sdk-button-secondary-demo" component={ButtonSecondaryExample}>

<div></div>

</ComponentPreview>

## Ghost

<ComponentPreview name="ui-sdk-button-ghost-demo" component={ButtonGhostExample}>

<div></div>

</ComponentPreview>

## Destructive

<ComponentPreview name="ui-sdk-button-destructive-demo" component={ButtonDestructiveExample}>

<div></div>

</ComponentPreview>

## Link

<ComponentPreview name="ui-sdk-button-link-demo" component={ButtonLinkExample}>

<div></div>

</ComponentPreview>

## Icon

<ComponentPreview name="ui-sdk-button-icon-demo" component={ButtonIconExample}>

<div></div>

</ComponentPreview>

## With Icon

<ComponentPreview name="ui-sdk-button-with-icon-demo" component={ButtonWithIconExample}>

<div></div>

</ComponentPreview>

## Rounded

<ComponentPreview name="ui-sdk-button-rounded-demo" component={ButtonRoundedExample}>

<div></div>

</ComponentPreview>

## Spinner

<ComponentPreview name="ui-sdk-button-spinner-demo" component={ButtonSpinnerExample}>

<div></div>

</ComponentPreview>

## Button Group

<ComponentPreview name="ui-sdk-button-group-demo" component={ButtonGroupExample}>

<div></div>

</ComponentPreview>

## As Link

<ComponentPreview name="ui-sdk-button-render-demo" component={ButtonRenderExample}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-button-rtl-demo" direction="rtl" component={ButtonRtlExample}>

<div></div>

</ComponentPreview>

## API Reference

Use `variant` to select an appearance and `size` to choose text or icon sizing. Pass `disabled` to prevent activation. A `render` snippet replaces the element while preserving the props supplied by the component.

### Button

| Prop      | Values                                                               |
| --------- | -------------------------------------------------------------------- |
| `variant` | `default`, `outline`, `secondary`, `ghost`, `destructive`, `link`    |
| `size`    | `default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg` |
| `href`    | Destination URL when rendered as a link                              |
| `render`  | Snippet for a custom element with button behavior                    |
