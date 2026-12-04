---
title: Field
description: Combine labels, controls, and help text to compose accessible form fields and grouped inputs.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/field-demo.svelte";
	import FieldInputExample from "$lib/registry/bases/ui-sdk/examples/field-input-demo.svelte";
	import FieldTextareaExample from "$lib/registry/bases/ui-sdk/examples/field-textarea-demo.svelte";
	import FieldSelectExample from "$lib/registry/bases/ui-sdk/examples/field-select-demo.svelte";
	import FieldSliderExample from "$lib/registry/bases/ui-sdk/examples/field-slider-demo.svelte";
	import FieldFieldsetExample from "$lib/registry/bases/ui-sdk/examples/field-fieldset-demo.svelte";
	import FieldCheckboxExample from "$lib/registry/bases/ui-sdk/examples/field-checkbox-demo.svelte";
	import FieldRadioExample from "$lib/registry/bases/ui-sdk/examples/field-radio-demo.svelte";
	import FieldSwitchExample from "$lib/registry/bases/ui-sdk/examples/field-switch-demo.svelte";
	import FieldChoiceCardExample from "$lib/registry/bases/ui-sdk/examples/field-choice-card-demo.svelte";
	import FieldGroupExample from "$lib/registry/bases/ui-sdk/examples/field-group-demo.svelte";
	import FieldRtlExample from "$lib/registry/bases/ui-sdk/examples/field-rtl-demo.svelte";
	import PreviewFieldResponsive from "$lib/registry/bases/ui-sdk/examples/field-responsive-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-field-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="field" />

## Usage

## Composition

Use `Field.Field` for one control and its text. Use `Field.Group` to space multiple fields and `Field.Set` with a legend to give related controls a shared name.

### Field

Use `orientation` to place the control beside its label or below it.

### FieldGroup

Wrap related fields to apply consistent spacing and support a responsive layout.

### FieldSet

Use `Field.Legend` to name a related group of fields.

## Anatomy

Use `Field.Label` with a matching control ID. Use `Field.Title` for text inside a grouped label and `Field.Content` to lay out the title and description together. Use `Field.Separator` to divide groups, with optional text inside the divider.

Associate the description and error message with the control using `aria-describedby`. Pass an `errors` array of objects with a `message` to `Field.Error` or provide its content directly. Duplicate messages are announced once.

## Form

Use your form's validation results to set control attributes and populate `Field.Error`.

## Input

<ComponentPreview name="ui-sdk-field-input-demo" component={FieldInputExample}>

<div></div>

</ComponentPreview>

## Textarea

<ComponentPreview name="ui-sdk-field-textarea-demo" component={FieldTextareaExample}>

<div></div>

</ComponentPreview>

## Select

<ComponentPreview name="ui-sdk-field-select-demo" component={FieldSelectExample}>

<div></div>

</ComponentPreview>

## Slider

<ComponentPreview name="ui-sdk-field-slider-demo" component={FieldSliderExample}>

<div></div>

</ComponentPreview>

## Fieldset

<ComponentPreview name="ui-sdk-field-fieldset-demo" component={FieldFieldsetExample}>

<div></div>

</ComponentPreview>

## Checkbox

<ComponentPreview name="ui-sdk-field-checkbox-demo" component={FieldCheckboxExample}>

<div></div>

</ComponentPreview>

## Radio

<ComponentPreview name="ui-sdk-field-radio-demo" component={FieldRadioExample}>

<div></div>

</ComponentPreview>

## Switch

<ComponentPreview name="ui-sdk-field-switch-demo" component={FieldSwitchExample}>

<div></div>

</ComponentPreview>

## Choice Card

<ComponentPreview name="ui-sdk-field-choice-card-demo" component={FieldChoiceCardExample}>

<div></div>

</ComponentPreview>

## Field Group

<ComponentPreview name="ui-sdk-field-group-demo" component={FieldGroupExample}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-field-rtl-demo" direction="rtl" component={FieldRtlExample} previewClassName="h-auto p-6 min-h-0">

<div></div>

</ComponentPreview>

## Responsive Layout

<ComponentPreview name="ui-sdk-field-responsive-demo" component={PreviewFieldResponsive}>

<div></div>

</ComponentPreview>

## Validation and Errors

Set `aria-invalid` on the control and associate the error message through `aria-describedby`. Keep validation errors visible and specific.

## Accessibility

Pair labels and controls with `for` and `id`. Use a legend for groups and informative text for errors.

## API Reference

The Field namespace exports the layout, label, legend, content, description, error, and separator parts.

| Export              | Usage                                                                       |
| ------------------- | --------------------------------------------------------------------------- |
| `Field.Set`         | Groups related controls in a native fieldset.                               |
| `Field.Legend`      | Names a fieldset. Set `variant="label"` for the smaller appearance.         |
| `Field.Group`       | Applies consistent spacing to fields.                                       |
| `Field.Field`       | Wraps a single control. Use `orientation` to set the arrangement.           |
| `Field.Content`     | Groups the title, description, and error when the control sits beside them. |
| `Field.Label`       | Names the control identified by `for`.                                      |
| `Field.Title`       | Adds a title when the field is already nested in a label.                   |
| `Field.Description` | Adds help text. Reference its ID from the control’s `aria-describedby`.     |
| `Field.Separator`   | Divides sections, with an optional text label.                              |
| `Field.Error`       | Renders custom content or an `errors` array of objects with a `message`.    |
