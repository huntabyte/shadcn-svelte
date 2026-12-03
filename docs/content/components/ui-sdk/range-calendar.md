---
title: Range Calendar
description: A calendar component that allows users to select a range of dates.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/calendar
  api: https://ui-sdk.dev/docs/svelte/components/calendar#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/range-calendar-demo.svelte";
</script>

## Installation

<UiSdkInstall name="range-calendar" />

## Usage

<ComponentPreview name="ui-sdk-range-calendar-demo" component={Demo}>

<div></div>

</ComponentPreview>

Use Range Calendar when the user selects a start and end date. Control the selected range by binding `value`.

The range value is a pair of ISO date strings representing the start and end days.
