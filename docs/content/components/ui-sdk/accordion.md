---
title: Accordion
description: A vertically stacked set of interactive headings that each reveal a section of content.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/accordion
  api: https://ui-sdk.dev/docs/svelte/components/accordion#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/accordion-demo.svelte";
	import AccordionBasicExample from "$lib/registry/bases/ui-sdk/examples/accordion-basic-demo.svelte";
	import AccordionMultipleExample from "$lib/registry/bases/ui-sdk/examples/accordion-multiple-demo.svelte";
	import AccordionDisabledExample from "$lib/registry/bases/ui-sdk/examples/accordion-disabled-demo.svelte";
	import AccordionBordersExample from "$lib/registry/bases/ui-sdk/examples/accordion-borders-demo.svelte";
	import AccordionCardExample from "$lib/registry/bases/ui-sdk/examples/accordion-card-demo.svelte";
	import AccordionRtlExample from "$lib/registry/bases/ui-sdk/examples/accordion-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-accordion-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="accordion" />

## Usage

Use a unique `value` for each item. Pass an array to `defaultValue` for the initially open items, or bind `value` to control them. Set `multiple` to keep more than one item open.

## Composition

Place each trigger and content panel inside its item. The wrapper renders the trigger inside a heading.

## Basic

<ComponentPreview name="ui-sdk-accordion-basic-demo" component={AccordionBasicExample}>

<div></div>

</ComponentPreview>

## Multiple

<ComponentPreview name="ui-sdk-accordion-multiple-demo" component={AccordionMultipleExample}>

<div></div>

</ComponentPreview>

## Disabled

<ComponentPreview name="ui-sdk-accordion-disabled-demo" component={AccordionDisabledExample}>

<div></div>

</ComponentPreview>

## Borders

<ComponentPreview name="ui-sdk-accordion-borders-demo" component={AccordionBordersExample}>

<div></div>

</ComponentPreview>

## Card

<ComponentPreview name="ui-sdk-accordion-card-demo" component={AccordionCardExample}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-accordion-rtl-demo" direction="rtl" component={AccordionRtlExample} align="start">

<div></div>

</ComponentPreview>

## API Reference

Use `defaultValue` for uncontrolled state and `bind:value` for controlled state. Both use arrays. Set `multiple` to open several items. Set `collapsible={false}` to keep one item open in single mode.
