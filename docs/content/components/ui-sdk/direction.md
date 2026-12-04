---
title: Direction
description: Set document direction and local overrides for UI SDK and Bits UI components.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/installation#right-to-left
---

<script>
	import ComponentPreview from "$lib/components/component-preview.svelte";
</script>

UI SDK components follow the reading direction of their surrounding HTML. Switch the sign-in preview between English, Arabic, and Hebrew.

<ComponentPreview name="ui-sdk-card-rtl" direction="rtl" previewClassName="h-auto min-h-0" hideCode />

## Usage

<ComponentPreview name="ui-sdk-direction-demo">

<div></div>

</ComponentPreview>

UI SDK controls read direction from the surrounding HTML. Set `dir="rtl"` on the document or an enclosing element. A nested element with `dir="ltr"` starts a local left-to-right region. Use `lang` to identify the language of each region.

In the right-to-left tabs above, focus the first tab and press the Left Arrow key to move to the next tab in reading order. The left-to-right tabs below it move forward with the Right Arrow key.

For document setup, CLI configuration, and Bits UI direction props, use the shared guide. [Right-to-left layouts](/docs/rtl)
