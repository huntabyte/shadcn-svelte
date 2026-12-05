---
title: Input Group
description: Add addons, buttons, and helper content to inputs.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/input-group-demo.svelte";
	import InputGroupInlineStartExample from "$lib/registry/bases/ui-sdk/examples/input-group-inline-start-demo.svelte";
	import InputGroupInlineEndExample from "$lib/registry/bases/ui-sdk/examples/input-group-inline-end-demo.svelte";
	import InputGroupBlockStartExample from "$lib/registry/bases/ui-sdk/examples/input-group-block-start-demo.svelte";
	import InputGroupBlockEndExample from "$lib/registry/bases/ui-sdk/examples/input-group-block-end-demo.svelte";
	import InputGroupIconExample from "$lib/registry/bases/ui-sdk/examples/input-group-icon-demo.svelte";
	import InputGroupTextExample from "$lib/registry/bases/ui-sdk/examples/input-group-text-demo.svelte";
	import InputGroupButtonExample from "$lib/registry/bases/ui-sdk/examples/input-group-button-demo.svelte";
	import InputGroupKbdExample from "$lib/registry/bases/ui-sdk/examples/input-group-kbd-demo.svelte";
	import InputGroupDropdownExample from "$lib/registry/bases/ui-sdk/examples/input-group-dropdown-demo.svelte";
	import InputGroupSpinnerExample from "$lib/registry/bases/ui-sdk/examples/input-group-spinner-demo.svelte";
	import InputGroupTextareaExample from "$lib/registry/bases/ui-sdk/examples/input-group-textarea-demo.svelte";
	import InputGroupRtlExample from "$lib/registry/bases/ui-sdk/examples/input-group-rtl-demo.svelte";
	import PreviewInputGroupCustom from "$lib/registry/bases/ui-sdk/examples/input-group-custom-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-input-group-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="input-group" />

## Usage

Give the input or textarea its own label. When a button shows only an icon, give it an accessible name that describes its action.

## Composition

Use `InputGroup.Root` with one input or textarea and any addons. Addons can contain icons, text, and controls.

## Align

Use `align` on an addon to position it before or after the editable field on its inline or block axis.

### inline-start

<ComponentPreview name="ui-sdk-input-group-inline-start-demo" component={InputGroupInlineStartExample}>

<div></div>

</ComponentPreview>

### inline-end

<ComponentPreview name="ui-sdk-input-group-inline-end-demo" component={InputGroupInlineEndExample}>

<div></div>

</ComponentPreview>

### block-start

<ComponentPreview name="ui-sdk-input-group-block-start-demo" component={InputGroupBlockStartExample}>

<div></div>

</ComponentPreview>

### block-end

<ComponentPreview name="ui-sdk-input-group-block-end-demo" component={InputGroupBlockEndExample}>

<div></div>

</ComponentPreview>

## Icon

<ComponentPreview name="ui-sdk-input-group-icon-demo" component={InputGroupIconExample}>

<div></div>

</ComponentPreview>

## Text

<ComponentPreview name="ui-sdk-input-group-text-demo" component={InputGroupTextExample}>

<div></div>

</ComponentPreview>

## Button

<ComponentPreview name="ui-sdk-input-group-button-demo" component={InputGroupButtonExample}>

<div></div>

</ComponentPreview>

## Kbd

<ComponentPreview name="ui-sdk-input-group-kbd-demo" component={InputGroupKbdExample}>

<div></div>

</ComponentPreview>

## Dropdown

<ComponentPreview name="ui-sdk-input-group-dropdown-demo" component={InputGroupDropdownExample}>

<div></div>

</ComponentPreview>

## Spinner

<ComponentPreview name="ui-sdk-input-group-spinner-demo" component={InputGroupSpinnerExample}>

<div></div>

</ComponentPreview>

## Textarea

<ComponentPreview name="ui-sdk-input-group-textarea-demo" component={InputGroupTextareaExample}>

<div></div>

</ComponentPreview>

## Custom Input

<ComponentPreview name="ui-sdk-input-group-custom-demo" component={PreviewInputGroupCustom}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-input-group-rtl-demo" direction="rtl" component={InputGroupRtlExample} previewClassName="h-[30rem]">

<div></div>

</ComponentPreview>

## API Reference

`InputGroup.Addon` supports `inline-start`, `inline-end`, `block-start`, and `block-end`. `InputGroup.Button` accepts the installed button's visual variants and sizes.

### InputGroup

`InputGroup.Root` wraps the editable control and addons as a single group.

### InputGroupAddon

Use `InputGroup.Addon` to position icons, text, or buttons. The default alignment is `inline-start`.

### InputGroupButton

Use `InputGroup.Button` for an action inside the group. It defaults to `type="button"` and supports `xs`, `sm`, `icon-xs`, and `icon-sm` sizes.

### InputGroupInput

`InputGroup.Input` accepts the installed Input props, including `bind:value`.

### InputGroupTextarea

`InputGroup.Textarea` accepts the installed Textarea props. Prefer block-aligned addons for actions above or below a multiline field.
