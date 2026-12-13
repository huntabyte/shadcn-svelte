<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleBand } from "d3-scale";
	import { BarChart, Highlight } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	const chartData: Chart.ChartData<"month", "desktop" | "mobile"> = [
		{ month: "January", desktop: 186, mobile: 80 },
		{ month: "February", desktop: 305, mobile: 200 },
		{ month: "March", desktop: 237, mobile: 120 },
		{ month: "April", desktop: 73, mobile: 190 },
		{ month: "May", desktop: 209, mobile: 130 },
		{ month: "June", desktop: 214, mobile: 140 },
	];

	const chartConfig = {
		desktop: { label: "Desktop", color: "var(--chart-1)" },
		mobile: { label: "Mobile", color: "var(--chart-2)" },
	} satisfies Chart.ChartConfig;
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Bar Chart - Stacked + Legend</Card.Title>
		<Card.Description>January - June 2024</Card.Description>
	</Card.Header>
	<Card.Content>
		<Chart.Container config={chartConfig}>
			<BarChart
				padding={{ top: 5, right: 5, bottom: 63, left: 5 }}
				yNice={false}
				yDomain={[0, 600]}
				grid={{ yTicks: Chart.gridTicks }}
				data={chartData}
				xScale={scaleBand().paddingInner(0.2).paddingOuter(0.1)}
				x="month"
				axis="x"
				rule={false}
				series={[
					{
						key: "desktop",
						label: "Desktop",
						color: chartConfig.desktop.color,
						props: { rounded: "bottom" },
					},
					{
						key: "mobile",
						label: "Mobile",
						color: chartConfig.mobile.color,
					},
				]}
				seriesLayout="stack"
				props={{
					bars: {
						stroke: "none",
						motion: Chart.defaultBarMotion,
					},
					highlight: { area: false },
					xAxis: {
						tickLabelProps: { dy: 17.5, style: "fill: #666" },
						format: (d) => d.slice(0, 3),
					},
				}}
				legend
			>
				{#snippet belowMarks()}
					<Highlight area={{ class: "fill-muted" }} />
				{/snippet}

				{#snippet tooltip()}
					<Chart.Tooltip hideLabel />
				{/snippet}
			</BarChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer class="flex-col items-start gap-2 text-sm">
		<div class="flex gap-2 leading-none font-medium">
			Trending up by 5.2% this month <TrendingUpIcon class="h-4 w-4" />
		</div>
		<div class="leading-none text-muted-foreground">
			Showing total visitors for the last 6 months
		</div>
	</Card.Footer>
</Card.Root>
