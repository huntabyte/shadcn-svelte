---
title: Progress
description: Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/progress
  api: https://ui-sdk.dev/docs/svelte/components/progress#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/progress-demo.svelte";
	import ProgressLabel from "$lib/registry/bases/ui-sdk/examples/progress-label.svelte";
	import ProgressControlled from "$lib/registry/bases/ui-sdk/examples/progress-controlled.svelte";
	import ProgressRtl from "$lib/registry/bases/ui-sdk/examples/progress-rtl.svelte";
</script>

## Installation

<UiSdkInstall name="progress" />

## Usage

<ComponentPreview name="ui-sdk-progress-demo" component={Demo}>

<div></div>

</ComponentPreview>

Give the progress indicator an accessible label. Set `value` to update the displayed progress and `max` to set the end of the range.

## Composition

The styled `Progress` component renders the track and indicator. Pass `value`, `min`, and `max` for a known range, or `value={null}` when progress is indeterminate.

## Label

Add `ProgressLabel` and `ProgressValue` as children. The value part formats the current progress from the same state as the indicator.

<ComponentPreview name="ui-sdk-progress-label" component={ProgressLabel}>

<div></div>

</ComponentPreview>

## Controlled

Send updated values from real work or from another control. The indicator and accessible value reflect each update.

<ComponentPreview name="ui-sdk-progress-controlled" component={ProgressControlled}>

<div></div>

</ComponentPreview>

## RTL

Wrap the example in an element with `dir="rtl"` when its surrounding content reads right to left.

<ComponentPreview name="ui-sdk-progress-rtl" component={ProgressRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/progress#api-reference) lists the primitive options, callbacks, and state available to these components.
