<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Chart from "$lib/registry/bases/ui-sdk/ui/chart/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		ar: {
			desktop: "الحاسوب",
			mobile: "الهاتف",
			month: "الشهر",
			caption: "الزوار شهريًا حسب الجهاز",
		},
		en: {
			desktop: "Desktop",
			mobile: "Mobile",
			month: "Month",
			caption: "Monthly visitors by device",
		},
		he: {
			desktop: "מחשב",
			mobile: "נייד",
			month: "חודש",
			caption: "מבקרים חודשיים לפי מכשיר",
		},
	};
	const text = $derived(translations[locale()]);

	const totals = [
		{ desktop: 186, mobile: 80 },
		{ desktop: 305, mobile: 200 },
		{ desktop: 237, mobile: 120 },
		{ desktop: 73, mobile: 190 },
		{ desktop: 209, mobile: 130 },
		{ desktop: 214, mobile: 140 },
	];

	const chartConfig = $derived({
		desktop: {
			label: text.desktop,
			color: "#2563eb",
		},
		mobile: {
			label: text.mobile,
			color: "#60a5fa",
		},
	} satisfies Chart.ChartConfig);

	const month = $derived(new Intl.DateTimeFormat(locale(), { month: "long", timeZone: "UTC" }));
	const chartData = $derived.by(() => {
		const data = totals.map((total, index) => ({
			...total,
			month: month.format(new Date(Date.UTC(2026, index, 1))),
		}));
		return locale() === "en" ? data : data.toReversed();
	});
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full">
	<Chart.Container config={chartConfig} class="min-h-[200px] w-full">
		<BarChart
			data={chartData}
			xScale={scaleBand().padding(0.25)}
			x="month"
			axis="x"
			seriesLayout="group"
			tooltipContext={false}
			series={[
				{
					key: "desktop",
					label: chartConfig.desktop.label,
					color: chartConfig.desktop.color,
				},
				{
					key: "mobile",
					label: chartConfig.mobile.label,
					color: chartConfig.mobile.color,
				},
			]}
		/>
		<Chart.DataTable
			caption={text.caption}
			headings={[text.month, text.desktop, text.mobile]}
			rows={chartData.map(({ month, desktop, mobile }) => [month, desktop, mobile])}
		/>
	</Chart.Container>
</div>
