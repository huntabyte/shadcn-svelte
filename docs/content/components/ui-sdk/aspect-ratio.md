---
title: Aspect Ratio
description: Displays content within a desired ratio.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/aspect-ratio-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-aspect-ratio-demo">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="aspect-ratio" />

## Usage

```svelte showLineNumbers
<script lang="ts">
  import { AspectRatio } from "$lib/components/ui/aspect-ratio/index.js";
</script>
```

```svelte showLineNumbers
<AspectRatio ratio={16 / 9}>
  <img src="..." alt="Image" class="rounded-md object-cover" />
</AspectRatio>
```

## Square

A square aspect ratio component using the `ratio={1 / 1}` prop. This is useful for displaying images in a square format.

<ComponentPreview name="ui-sdk-aspect-ratio-square">

<div></div>

</ComponentPreview>

## Portrait

A portrait aspect ratio component using the `ratio={9 / 16}` prop. This is useful for displaying images in a portrait format.

<ComponentPreview name="ui-sdk-aspect-ratio-portrait" previewClassName="h-96">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

The aspect ratio is independent of text direction. Set the direction on any captions or controls within the frame.

<ComponentPreview name="ui-sdk-aspect-ratio-rtl" direction="rtl" component={RtlExample} previewClassName="h-96">

<div></div>

</ComponentPreview>

## API Reference

`AspectRatio` accepts a positive numeric `ratio` and div attributes. It defaults to `1`. Give the child `h-full w-full object-cover` to fill the frame with an image.
