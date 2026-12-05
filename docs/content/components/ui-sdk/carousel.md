---
title: Carousel
description: A carousel with swipe, keyboard navigation, and optional rotation.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/carousel
  api: https://ui-sdk.dev/docs/svelte/components/carousel#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/carousel-demo.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/carousel-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-carousel-demo" component={Demo} previewClassName="h-80 sm:h-[32rem]">

<div></div>

</ComponentPreview>

## About

The carousel uses UI SDK for drag, keyboard controls, snapping, and optional autoplay.

## Installation

<UiSdkInstall name="carousel" />

## Usage

Import the carousel parts and give the root a label that describes the slides.

```svelte
<script lang="ts">
  import * as Carousel from "$lib/components/ui/carousel/index.js";
</script>

<Carousel.Root aria-label="Featured work">
  <Carousel.Content>
    <Carousel.Item>First project</Carousel.Item>
    <Carousel.Item>Second project</Carousel.Item>
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel.Root>
```

## Composition

```text
Carousel.Root
├── Carousel.Content
│   └── Carousel.Item
├── Carousel.Previous
└── Carousel.Next
```

## Sizes

Each slide is full width by default. Set its flex basis to show multiple slides. Use `slidesPerPage="auto"` when the number of slides per page should follow the space available.

<ComponentPreview name="ui-sdk-carousel-sizes">

<div></div>

</ComponentPreview>

## Spacing

Space horizontal slides with start padding on each `Carousel.Item` and a matching negative start margin on `Carousel.Content`. For vertical slides, use top padding and a negative top margin.

<ComponentPreview name="ui-sdk-carousel-spacing">

<div></div>

</ComponentPreview>

## Orientation

Use `orientation="vertical"` and give the viewport a height. The arrow keys follow the orientation.

<ComponentPreview name="ui-sdk-carousel-vertical" previewClassName="h-[32rem]">

<div></div>

</ComponentPreview>

## Options

| Prop            | Effect                                                         |
| --------------- | -------------------------------------------------------------- |
| `align`         | Sets where slides line up in the viewport.                     |
| `slidesPerPage` | Sets the number of slides in a page or measures how many fit.  |
| `loop`          | Wraps the last page back to the first.                         |
| `dragFree`      | Lets swipes and drags coast without snapping to a page.        |
| `interval`      | Sets the delay between pages during autoplay, in milliseconds. |

## API

Bind `page` to read or control the visible page. Pages start at 1. For controls outside the carousel, pass a controller created by `createCarouselController()`.

## Events

Use `onPageChange` to respond as the page changes. Use `onPageChangeComplete` to run work after the carousel settles.

<ComponentPreview name="ui-sdk-carousel-events" previewClassName="sm:h-[32rem]">

<div></div>

</ComponentPreview>

## Autoplay

Add `defaultPlaying` to start rotation or bind `playing` to provide a play and pause control. UI SDK respects reduced-motion preferences when starting uncontrolled rotation.

<ComponentPreview name="ui-sdk-carousel-autoplay" previewClassName="sm:h-[32rem]">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Set `dir="rtl"` on the carousel or an ancestor. Use logical spacing so slides and navigation adapt to the reading direction.

<ComponentPreview name="ui-sdk-carousel-rtl" direction="rtl" component={RtlExample} previewClassName="h-80 sm:h-[32rem]">

<div></div>

</ComponentPreview>

## API Reference

See the [UI SDK Carousel API](https://ui-sdk.dev/docs/svelte/components/carousel#api-reference).
