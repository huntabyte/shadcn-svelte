---
title: Badge
description: Displays a badge or a component that looks like a badge.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/badge-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-badge-demo">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="badge" />

## Usage

```svelte
<script lang="ts">
  import { Badge } from "$lib/components/ui/badge/index.js";
</script>
```

```svelte
<Badge variant="default | outline | secondary | destructive">Badge</Badge>
```

## Variants

Use the `variant` prop to change the variant of the badge.

<ComponentPreview name="ui-sdk-badge-variants">

<div></div>

</ComponentPreview>

## With Icon

You can render an icon inside the badge. Use `data-icon="inline-start"` to render the icon on the left and `data-icon="inline-end"` to render the icon on the right.

<ComponentPreview name="ui-sdk-badge-icon">

<div></div>

</ComponentPreview>

## With Spinner

You can render a spinner inside the badge. Remember to add the `data-icon="inline-start"` or `data-icon="inline-end"` prop to the spinner.

<ComponentPreview name="ui-sdk-badge-spinner">

<div></div>

</ComponentPreview>

## Link

Use the `href` prop to render a link as a badge.

<ComponentPreview name="ui-sdk-badge-link">

<div></div>

</ComponentPreview>

## Custom Colors

You can customize the colors of a badge by adding custom classes such as `bg-green-50 dark:bg-green-800` to the `Badge` component.

<ComponentPreview name="ui-sdk-badge-colors">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Use logical padding and margin when placing an icon next to badge text. The icon and text follow the containing element's reading order.

<ComponentPreview name="ui-sdk-badge-rtl" direction="rtl" component={RtlExample}>

<div></div>

</ComponentPreview>

## API Reference

`Badge` supports the `default`, `secondary`, `destructive`, `outline`, `ghost`, and `link` variants. Use its `child` snippet to render an anchor, and apply the passed props to that anchor.
