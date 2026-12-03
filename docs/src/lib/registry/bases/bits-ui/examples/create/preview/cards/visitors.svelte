<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { curveNatural } from "d3-shape";
	import { AreaChart } from "layerchart";
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import * as Chart from "$lib/registry/bases/bits-ui/ui/chart/index.js";
	import { Badge } from "$lib/registry/bases/bits-ui/ui/badge/index.js";

	const areaChartData = [
		{ month: "January", desktop: 186 },
		{ month: "February", desktop: 305 },
		{ month: "March", desktop: 237 },
		{ month: "April", desktop: 73 },
		{ month: "May", desktop: 209 },
		{ month: "June", desktop: 214 },
	];

	const areaChartConfig = {
		desktop: {
			label: "Desktop",
			color: "var(--chart-1)",
		},
	} satisfies Chart.ChartConfig;

	const latestVisitors = areaChartData[areaChartData.length - 1]?.desktop ?? 0;
	const previousVisitors = areaChartData[areaChartData.length - 2]?.desktop ?? latestVisitors;
	const trendPercent =
		previousVisitors === 0
			? 0
			: Math.round(((latestVisitors - previousVisitors) / previousVisitors) * 100);
	const trendPrefix = trendPercent > 0 ? "+" : "";
</script>

<Card.Root class="pb-0">
	<Card.Header>
		<Card.Title>Visitors</Card.Title>
		<Card.Description>Last 6 months</Card.Description>
		<Card.Action>
			<Badge variant={trendPercent >= 0 ? "secondary" : "destructive"}>
				{trendPrefix}{trendPercent}% vs last month
			</Badge>
		</Card.Action>
	</Card.Header>
	<Card.Content class="px-0">
		<Chart.Container config={areaChartConfig} class="h-48 w-full">
			<AreaChart
				data={areaChartData}
				x="month"
				xScale={scaleBand()}
				axis="x"
				series={[
					{
						key: "desktop",
						label: "Desktop",
						color: areaChartConfig.desktop.color,
					},
				]}
				props={{
					area: {
						curve: curveNatural,
						fillOpacity: 0.15,
						motion: "tween",
					},
					xAxis: {
						format: (d: string) => d.slice(0, 3),
						tickLength: 0,
					},
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip indicator="line" hideLabel />
				{/snippet}
			</AreaChart>
		</Chart.Container>
	</Card.Content>
</Card.Root>
