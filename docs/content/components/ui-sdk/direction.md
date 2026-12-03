---
title: Direction
description: Set the reading direction of UI SDK components.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/installation#right-to-left
---

<script>
	import ComponentPreview from "$lib/components/component-preview.svelte";
</script>

<ComponentPreview name="ui-sdk-direction-demo">

<div></div>

</ComponentPreview>

## Installation

Direction uses the native HTML `dir` attribute and needs no registry package.

## Usage

Set the HTML `dir` attribute on the page or on the element that contains your components. UI SDK reads the direction from the DOM.

```svelte
<div dir="rtl" lang="ar">
  <!-- UI SDK components go here. -->
</div>
```

## Matching text and layout

Use logical Tailwind utilities such as `ps-3`, `pe-3`, `start-0`, and `text-start` when spacing or positioning should follow the reading direction. An explicit `dir="ltr"` on a nested container starts a left-to-right region.

## Keyboard navigation

Horizontal keyboard navigation follows the reading direction. In the preview, focus one of the tabs and use the Left and Right Arrow keys to move between tabs.
