---
title: Slider
description: An input where the user selects a value from within a given range.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/slider
  api: https://ui-sdk.dev/docs/svelte/components/slider#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/slider-demo.svelte";
	import SliderRange from "$lib/registry/bases/ui-sdk/examples/slider-range.svelte";
	import SliderMultiple from "$lib/registry/bases/ui-sdk/examples/slider-multiple.svelte";
	import SliderVertical from "$lib/registry/bases/ui-sdk/examples/slider-vertical.svelte";
	import SliderControlled from "$lib/registry/bases/ui-sdk/examples/slider-controlled.svelte";
	import SliderDisabled from "$lib/registry/bases/ui-sdk/examples/slider-disabled.svelte";
	import SliderRtl from "$lib/registry/bases/ui-sdk/examples/slider-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-slider-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="slider" />

## Usage

Provide an accessible name and set the limits with `min` and `max`. Pass an array for multiple thumbs.

## Range

Pass two numbers as `defaultValue` or as the bound `value` to render an interval with two thumbs.

<ComponentPreview name="ui-sdk-slider-range" component={SliderRange}>

<div></div>

</ComponentPreview>

## Multiple Thumbs

A value array renders one thumb for each number. This lets people set several ordered points on the same scale.

<ComponentPreview name="ui-sdk-slider-multiple" component={SliderMultiple}>

<div></div>

</ComponentPreview>

## Vertical

Set `orientation="vertical"` and give the slider a height. The track follows the vertical axis and the Up and Down keys change the value.

<ComponentPreview name="ui-sdk-slider-vertical" component={SliderVertical}>

<div></div>

</ComponentPreview>

## Controlled

Use `bind:value` to keep a readout or another part of the interface in sync with the thumb values.

<ComponentPreview name="ui-sdk-slider-controlled" component={SliderControlled}>

<div></div>

</ComponentPreview>

## Disabled

Set `disabled` to prevent changes. The thumb remains visible to indicate the current setting.

<ComponentPreview name="ui-sdk-slider-disabled" component={SliderDisabled}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

A horizontal slider follows the writing direction. With `dir="rtl"`, the minimum is on the right.

<ComponentPreview name="ui-sdk-slider-rtl" direction="rtl" component={SliderRtl}>

<div></div>

</ComponentPreview>

## API Reference

Name a single slider with `aria-label` or `aria-labelledby`. For a multi-thumb slider, these name the group. Pass `thumbLabels` with a name for each thumb in order.

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/slider#api-reference) lists the primitive options, callbacks, and state available to these components.
