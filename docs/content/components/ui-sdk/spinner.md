---
title: Spinner
description: An indicator that can be used to show a loading state.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/spinner-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-spinner-demo">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="spinner" />

## Usage

```svelte
<script lang="ts">
  import { Spinner } from "$lib/components/ui/spinner/index.js";
</script>
```

```svelte
<Spinner />
```

## Customization

You can replace the default spinner icon with any other icon by editing the `Spinner` component.

<ComponentPreview name="ui-sdk-spinner-custom-demo">

<div></div>

</ComponentPreview>

```svelte showLineNumbers title="components/ui/spinner/spinner.svelte"
<script lang="ts">
  import LoaderIcon from "@lucide/svelte/icons/loader";
  import { cn } from "$lib/utils.js";
  import type { SVGAttributes } from "svelte/elements";

  let { class: className, ...restProps }: SVGAttributes<SVGSVGElement> =
    $props();
</script>

<LoaderIcon
  role="status"
  aria-label="Loading"
  class={cn("size-4 animate-spin", className)}
  {...restProps}
/>
```

## Size

Use the `size-*` utility class to change the size of the spinner.

<ComponentPreview name="ui-sdk-spinner-size-demo">

<div></div>

</ComponentPreview>

## Button

Add a spinner to a button to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.

<ComponentPreview name="ui-sdk-spinner-button-demo">

<div></div>

</ComponentPreview>

## Badge

Add a spinner to a badge to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.

<ComponentPreview name="ui-sdk-spinner-badge-demo">

<div></div>

</ComponentPreview>

## Input Group

<ComponentPreview name="ui-sdk-spinner-input-group-demo">

<div></div>

</ComponentPreview>

## Empty

<ComponentPreview name="ui-sdk-spinner-empty-demo">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

The spinner's motion is independent of reading direction. Let the surrounding button or group position it with logical spacing.

<ComponentPreview name="ui-sdk-spinner-rtl" direction="rtl" component={RtlExample}>

<div></div>

</ComponentPreview>
