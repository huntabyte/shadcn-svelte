---
title: Date Picker
description: Pick a date with a calendar inside a popover.
component: true
---

<script>
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import PMInstall from "$lib/components/pm-install.svelte";
	import PMAddComp from "$lib/components/pm-add-comp.svelte";
	import { getUiSdkRegistryUrl } from "$lib/component-docs.js";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/date-picker-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-date-picker-demo">

<div></div>

</ComponentPreview>

## Installation

Install Button, Calendar, Field, and Popover from the UI SDK registry.

<PMAddComp name={["button", "calendar", "field", "popover"].map(getUiSdkRegistryUrl).join(" ")} />

## Composition

```text
Popover.Root
├── Popover.Trigger
│   └── Button (render snippet)
└── Popover.Content
    └── Calendar
```

## Usage

Compose a calendar with a trigger and a popover. Use a date field when a form needs a directly editable value.

## Basic

Bind the selected date as an ISO date string and use it as the trigger label. Set the calendar’s starting month from that date so reopening shows the selection.

<ComponentPreview name="ui-sdk-date-picker-basic">

<div></div>

</ComponentPreview>

## Range Picker

Use [Range Calendar](/docs/components/ui-sdk/range-calendar) when a start and end date are required. Wait for both values before closing the popover.

<ComponentPreview name="ui-sdk-date-picker-range">

<div></div>

</ComponentPreview>

## Date of Birth

Use `captionLayout="dropdown"` with an appropriate year range for dates far from the current month.

<ComponentPreview name="ui-sdk-date-picker-dob">

<div></div>

</ComponentPreview>

## Input

Pair a text input with a calendar button so users can type a date or select one. Keep the input and calendar in sync and use Arrow Down to open the calendar from the input.

<ComponentPreview name="ui-sdk-date-picker-input">

<div></div>

</ComponentPreview>

## Time Picker

A calendar value represents a day. Use a separate time input and keep the date and time as distinct fields until your application applies a time zone.

<ComponentPreview name="ui-sdk-date-picker-time">

<div></div>

</ComponentPreview>

## Natural Language Picker

Parse natural language as users type, show the resolved date, and keep the calendar available for corrections. This example uses Chrono.

<PMInstall command="chrono-node" />

<ComponentPreview name="ui-sdk-date-picker-natural-language">

<div></div>

</ComponentPreview>

## Date Limits

Use Calendar's `min`, `max`, and `unavailable` options for booking windows, blocked dates, and weekends. See the [Calendar guide](/docs/components/ui-sdk/calendar) for more calendar configurations.

## RTL

Keep the popup in the same direction as its trigger. Set the destination container’s direction when you mount popup content elsewhere. [Right-to-left layouts](/docs/rtl)

Set `dir` on the date picker container and use `align="start"` on the content. Pass Calendar's `locale` prop to localize the names and labels. See [Direction](/docs/components/ui-sdk/direction).

<ComponentPreview name="ui-sdk-date-picker-rtl" direction="rtl" component={RtlExample}>

<div></div>

</ComponentPreview>
