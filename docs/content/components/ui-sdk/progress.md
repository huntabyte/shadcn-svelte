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
</script>

## Installation

<UiSdkInstall name="progress" />

## Usage

<ComponentPreview name="ui-sdk-progress-demo" component={Demo}>

<div></div>

</ComponentPreview>

Give the progress indicator an accessible label. Set `value` to update the displayed progress and `max` to set the end of the range.
