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

## Composition

Range Calendar wraps [Calendar](/docs/components/ui-sdk/calendar) with range selection enabled. It renders the navigation, month grid, and date cells by default.

## Two Months

Set `months={2}` when users need to select a range spanning more than one month.

<ComponentPreview name="ui-sdk-range-calendar-two-months">

<div></div>

</ComponentPreview>

## Limits

Pass `min` and `max` as ISO date strings to constrain navigation and selection. Use the calendar's `unavailable` option when particular days within those limits are unavailable.

## API Reference

See the [UI SDK Calendar API](https://ui-sdk.dev/docs/svelte/components/calendar#api-reference) for range values, date limits, and keyboard controls.
