---
title: Calendar
description: A calendar component that allows users to select a date or a range of dates.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/calendar
  api: https://ui-sdk.dev/docs/svelte/components/calendar#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/calendar-demo.svelte";
</script>

## Installation

<UiSdkInstall name="calendar" />

## Usage

<ComponentPreview name="ui-sdk-calendar-demo" component={Demo}>

<div></div>

</ComponentPreview>

The UI SDK calendar uses the SDK date values and supports the `single`, `multiple`, and `range` selection modes.

Use ISO date strings such as `"2026-12-03"` for selected days and `"2026-12"` for the first visible month. Bind `value` or `month` to control either from your app.
