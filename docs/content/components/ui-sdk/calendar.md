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
	import CalendarBasicExample from "$lib/registry/bases/ui-sdk/examples/calendar-basic-demo.svelte";
	import CalendarRangeExample from "$lib/registry/bases/ui-sdk/examples/calendar-range-demo.svelte";
	import CalendarCaptionExample from "$lib/registry/bases/ui-sdk/examples/calendar-caption-demo.svelte";
	import CalendarPresetsExample from "$lib/registry/bases/ui-sdk/examples/calendar-presets-demo.svelte";
	import CalendarTimeExample from "$lib/registry/bases/ui-sdk/examples/calendar-time-demo.svelte";
	import CalendarBookedDatesExample from "$lib/registry/bases/ui-sdk/examples/calendar-booked-dates-demo.svelte";
	import CalendarCustomDaysExample from "$lib/registry/bases/ui-sdk/examples/calendar-custom-days-demo.svelte";
	import CalendarRtlExample from "$lib/registry/bases/ui-sdk/examples/calendar-rtl-demo.svelte";
	import CalendarDatePickerExample from "$lib/registry/bases/ui-sdk/examples/calendar-date-picker-demo.svelte";
	import CalendarLocalizedExample from "$lib/registry/bases/ui-sdk/examples/calendar-localized-demo.svelte";
	import CalendarWeekNumbersExample from "$lib/registry/bases/ui-sdk/examples/calendar-week-numbers-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-calendar-demo" component={Demo} previewClassName="h-96">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="calendar" />

## Usage

The UI SDK calendar uses the SDK date values and supports the `single`, `multiple`, and `range` selection modes.

Use ISO date strings such as `"2026-12-03"` for selected days and `"2026-12"` for the first visible month. Bind `value` or `month` to control either from your app.

## About

Calendar uses UI SDK's calendar primitive and exposes date values through `bind:value`. Choose `mode="single"`, `mode="multiple"`, or `mode="range"`.

## Date Picker

Place Calendar in a [Popover](/docs/components/ui-sdk/popover) to choose a date from a form field. Use [Range Calendar](/docs/components/ui-sdk/range-calendar) when the field requires a start and end date.

<ComponentPreview name="ui-sdk-calendar-date-picker-demo" component={CalendarDatePickerExample}>

<div></div>

</ComponentPreview>

## Persian / Hijri / Jalali Calendar

The installed component displays an ISO/Gregorian month grid. The `locale` prop localizes labels and week starts. Applications that need a Persian or Hijri month grid need a calendar implementation with that calendar system.

<ComponentPreview name="ui-sdk-calendar-localized-demo" component={CalendarLocalizedExample} previewClassName="h-[400px]">

<div></div>

</ComponentPreview>

## Selected Date (With TimeZone)

Calendar returns an ISO date string such as `"2026-12-03"`. The `timeZone` prop determines which date counts as today. Convert the selected day to a timestamp in your application only when its time and time zone are known.

## Basic

<ComponentPreview name="ui-sdk-calendar-basic-demo" component={CalendarBasicExample} previewClassName="h-96">

<div></div>

</ComponentPreview>

## Range Calendar

<ComponentPreview name="ui-sdk-calendar-range-demo" component={CalendarRangeExample} previewClassName="h-[36rem] md:h-96">

<div></div>

</ComponentPreview>

## Month and Year Selector

<ComponentPreview name="ui-sdk-calendar-caption-demo" component={CalendarCaptionExample} previewClassName="h-96">

<div></div>

</ComponentPreview>

## Presets

<ComponentPreview name="ui-sdk-calendar-presets-demo" component={CalendarPresetsExample} previewClassName="h-[650px]">

<div></div>

</ComponentPreview>

## Date and Time Picker

<ComponentPreview name="ui-sdk-calendar-time-demo" component={CalendarTimeExample} previewClassName="h-[600px]">

<div></div>

</ComponentPreview>

## Booked dates

<ComponentPreview name="ui-sdk-calendar-booked-dates-demo" component={CalendarBookedDatesExample} previewClassName="h-96">

<div></div>

</ComponentPreview>

## Custom Cell Size

Set `--cell-size` to resize the day cells. Use the `dayContent` snippet to display additional information alongside the date, such as weekday and weekend rates.

<ComponentPreview name="ui-sdk-calendar-custom-days-demo" component={CalendarCustomDaysExample}>

<div></div>

</ComponentPreview>

## Week Numbers

Use a custom `CalendarGrid` to add a week number column. This example uses ISO week numbers, with Monday as the first day and the week containing January 4 as week one.

<ComponentPreview name="ui-sdk-calendar-week-numbers-demo" component={CalendarWeekNumbersExample} previewClassName="h-96">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-calendar-rtl-demo" direction="rtl" component={CalendarRtlExample} previewClassName="h-96">

<div></div>

</ComponentPreview>

## API Reference

Use `value` for selection, `month` for the visible month, and `captionLayout="dropdown"` to show month and year controls. Use `showOutsideDays` to include dates outside the displayed months.

## Changelog

### RTL Support

UI SDK calendar supports right-to-left direction so keyboard and layout behavior follow the text direction.
