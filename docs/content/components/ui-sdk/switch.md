---
title: Switch
description: A control that allows the user to toggle between checked and not checked.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/switch
  api: https://ui-sdk.dev/docs/svelte/components/switch#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/switch-demo.svelte";
	import SwitchDescription from "$lib/registry/bases/ui-sdk/examples/switch-description.svelte";
	import SwitchChoiceCard from "$lib/registry/bases/ui-sdk/examples/switch-choice-card.svelte";
	import SwitchDisabled from "$lib/registry/bases/ui-sdk/examples/switch-disabled.svelte";
	import SwitchInvalid from "$lib/registry/bases/ui-sdk/examples/switch-invalid.svelte";
	import SwitchSizes from "$lib/registry/bases/ui-sdk/examples/switch-sizes.svelte";
	import SwitchRtl from "$lib/registry/bases/ui-sdk/examples/switch-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-switch-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="switch" />

## Usage

Associate a visible label with the switch. Bind `checked` to read the current on or off value.

## Description

Use an associated label for the setting name and add a description with `aria-describedby` when the effect of the setting needs explanation.

<ComponentPreview name="ui-sdk-switch-description" component={SwitchDescription}>

<div></div>

</ComponentPreview>

## Choice Card

A field card can wrap a switch, its title, and explanatory text so the label supplies a larger target.

<ComponentPreview name="ui-sdk-switch-choice-card" component={SwitchChoiceCard}>

<div></div>

</ComponentPreview>

## Disabled

Set `disabled` when the setting is unavailable. Use `defaultChecked` for an initial on state.

<ComponentPreview name="ui-sdk-switch-disabled" component={SwitchDisabled}>

<div></div>

</ComponentPreview>

## Invalid

Set `aria-invalid` when a form validation rule fails, and provide a description of the issue.

<ComponentPreview name="ui-sdk-switch-invalid" component={SwitchInvalid}>

<div></div>

</ComponentPreview>

## Size

Use `size="sm"` for a compact switch or use the default size.

<ComponentPreview name="ui-sdk-switch-sizes" component={SwitchSizes}>

<div></div>

</ComponentPreview>

## RTL

Wrap the example in an element with `dir="rtl"` when its surrounding content reads right to left.

<ComponentPreview name="ui-sdk-switch-rtl" component={SwitchRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/switch#api-reference) lists the primitive options, callbacks, and state available to these components.
