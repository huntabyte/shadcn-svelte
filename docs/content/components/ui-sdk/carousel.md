---
title: Carousel
description: A carousel with motion and swipe built using Embla.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/carousel
  api: https://ui-sdk.dev/docs/svelte/components/carousel#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/carousel-demo.svelte";
</script>

## Installation

<UiSdkInstall name="carousel" />

## Usage

<ComponentPreview name="ui-sdk-carousel-demo" component={Demo}>

<div></div>

</ComponentPreview>

Provide an accessible name for the carousel. Put each slide inside `Carousel.Content` and bind `page` if the current page needs to be available elsewhere.

Bind `page` to control the visible page. Pages are numbered from 1. Create and pass a `createCarouselController()` instance to control the carousel from outside its parts.
