<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Chart from "$lib/registry/bases/ui-sdk/ui/chart/index.js";

	const chartData = [
		{ month: "يناير", desktop: 186, mobile: 80 },
		{ month: "فبراير", desktop: 305, mobile: 200 },
		{ month: "مارس", desktop: 237, mobile: 120 },
		{ month: "أبريل", desktop: 73, mobile: 190 },
		{ month: "مايو", desktop: 209, mobile: 130 },
		{ month: "يونيو", desktop: 214, mobile: 140 },
	];

	const chartConfig = {
		desktop: {
			label: "الحاسوب",
			color: "#2563eb",
		},
		mobile: {
			label: "الهاتف",
			color: "#60a5fa",
		},
	} satisfies Chart.ChartConfig;
</script>

<div dir="rtl" lang="ar" class="w-full">
	<Chart.Container config={chartConfig} class="min-h-[200px] w-full">
		<BarChart
			data={chartData.toReversed()}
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
	</Chart.Container>
</div>
