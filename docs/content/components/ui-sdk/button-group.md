---
title: Button Group
description: A container that groups related buttons together with consistent styling.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/button-group-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-button-group-demo">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="button-group" />

## Usage

```svelte
<script lang="ts">
  import * as ButtonGroup from "$lib/components/ui/button-group/index.js";
</script>
```

```svelte
<ButtonGroup.Root>
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</ButtonGroup.Root>
```

## Composition

Use the following composition to build a `ButtonGroup`:

```text
ButtonGroup
├── Button or Input
├── ButtonGroupSeparator
└── ButtonGroupText
```

## Accessibility

- The `ButtonGroup.Root` component has the `role` attribute set to `group`.
- Use `Tab` to navigate between the buttons in the group.
- Use `aria-label` or `aria-labelledby` to label the button group.

```svelte showLineNumbers
<ButtonGroup.Root aria-label="Button group">
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</ButtonGroup.Root>
```

## ButtonGroup vs ToggleGroup

- Use the `ButtonGroup` component when you want to group buttons that perform an action.
- Use the `ToggleGroup` component when you want to group buttons that toggle a state.

## Orientation

Set the `orientation` prop to change the button group layout.

<ComponentPreview name="ui-sdk-button-group-orientation-demo">

<div></div>

</ComponentPreview>

## Size

Control the size of buttons using the `size` prop on individual buttons.

<ComponentPreview name="ui-sdk-button-group-size-demo">

<div></div>

</ComponentPreview>

## Nested

Nest `<ButtonGroup.Root>` components to create button groups with spacing.

<ComponentPreview name="ui-sdk-button-group-nested-demo">

<div></div>

</ComponentPreview>

## Separator

The `ButtonGroup.Separator` component visually divides buttons within a group.

Buttons with variant `outline` do not need a separator since they have a border. For other variants, a separator is recommended to improve the visual hierarchy.

<ComponentPreview name="ui-sdk-button-group-separator-demo">

<div></div>

</ComponentPreview>

## Split

Create a split button group by adding two buttons separated by a `ButtonGroup.Separator`.

<ComponentPreview name="ui-sdk-button-group-split-demo">

<div></div>

</ComponentPreview>

## Input

Wrap an `Input` component with buttons.

<ComponentPreview name="ui-sdk-button-group-input-demo">

<div></div>

</ComponentPreview>

## Input Group

Wrap an `InputGroup` component to create complex input layouts.

<ComponentPreview name="ui-sdk-button-group-input-group-demo">

<div></div>

</ComponentPreview>

## Dropdown Menu

Create a split button group with a `DropdownMenu` component.

<ComponentPreview name="ui-sdk-button-group-dropdown-menu-demo">

<div></div>

</ComponentPreview>

## Select

Pair with a `Select` component.

<ComponentPreview name="ui-sdk-button-group-select-demo">

<div></div>

</ComponentPreview>

## Popover

Use with a `Popover` component.

<ComponentPreview name="ui-sdk-button-group-popover-demo">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Set the reading direction on the group or an ancestor. For customized groups, prefer logical border and spacing utilities when positioning the first and last controls.

<ComponentPreview name="ui-sdk-button-group-rtl" direction="rtl" component={RtlExample}>

<div></div>

</ComponentPreview>

## API Reference

`ButtonGroup.Root` accepts `orientation="horizontal"` or `orientation="vertical"`. Use `ButtonGroup.Separator` between controls and `ButtonGroup.Text` for a static label.
