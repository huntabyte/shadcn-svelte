---
title: Radio Group
description: A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/radio
  api: https://ui-sdk.dev/docs/svelte/components/radio#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/radio-group-demo.svelte";
	import RadioGroupDescription from "$lib/registry/bases/ui-sdk/examples/radio-group-description.svelte";
	import RadioGroupChoiceCard from "$lib/registry/bases/ui-sdk/examples/radio-group-choice-card.svelte";
	import RadioGroupFieldset from "$lib/registry/bases/ui-sdk/examples/radio-group-fieldset.svelte";
	import RadioGroupDisabled from "$lib/registry/bases/ui-sdk/examples/radio-group-disabled.svelte";
	import RadioGroupInvalid from "$lib/registry/bases/ui-sdk/examples/radio-group-invalid.svelte";
	import RadioGroupRtl from "$lib/registry/bases/ui-sdk/examples/radio-group-rtl.svelte";
</script>

## Installation

<UiSdkInstall name="radio-group" />

## Usage

<ComponentPreview name="ui-sdk-radio-group-demo" component={Demo}>

<div></div>

</ComponentPreview>

Set `defaultValue` for an initial selection, or bind `value` to control the group.

## Composition

Use `RadioGroup.Root` for the group and `RadioGroup.Item` for each option. Assign each item a distinct value. Set `defaultValue` for an initial choice or use `bind:value` to control it.

## Description

Associate explanatory text with a radio using `aria-describedby`, and keep each option’s visible label linked to its ID.

<ComponentPreview name="ui-sdk-radio-group-description" component={RadioGroupDescription}>

<div></div>

</ComponentPreview>

## Choice Card

Wrap each option and description with its label to make the entire card selectable.

<ComponentPreview name="ui-sdk-radio-group-choice-card" component={RadioGroupChoiceCard}>

<div></div>

</ComponentPreview>

## Fieldset

Use a fieldset and legend to identify the question the radios answer.

<ComponentPreview name="ui-sdk-radio-group-fieldset" component={RadioGroupFieldset}>

<div></div>

</ComponentPreview>

## Disabled

Set `disabled` on an item to omit it from normal interaction, or on the root to disable the whole group.

<ComponentPreview name="ui-sdk-radio-group-disabled" component={RadioGroupDisabled}>

<div></div>

</ComponentPreview>

## Invalid

Set `aria-invalid` on the affected controls and describe the validation issue with accompanying text.

<ComponentPreview name="ui-sdk-radio-group-invalid" component={RadioGroupInvalid}>

<div></div>

</ComponentPreview>

## RTL

Wrap the example in an element with `dir="rtl"` when its surrounding content reads right to left.

<ComponentPreview name="ui-sdk-radio-group-rtl" component={RadioGroupRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/radio-group#api-reference) lists the primitive options, callbacks, and state available to these components.
