<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	const chartData: Chart.ChartData<"month", "desktop"> = [
		{ month: "January", desktop: 186 },
		{ month: "February", desktop: 305 },
		{ month: "March", desktop: 237 },
		{ month: "April", desktop: 73 },
		{ month: "May", desktop: 209 },
		{ month: "June", desktop: 214 },
	];

	const chartConfig = {
		desktop: { label: "Desktop", color: "var(--chart-1)" },
	} satisfies Chart.ChartConfig;
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Bar Chart - Label</Card.Title>
		<Card.Description>January - June 2024</Card.Description>
	</Card.Header>
	<Card.Content>
		<Chart.Container config={chartConfig}>
			<BarChart
				padding={{ top: 20, bottom: 30 }}
				yNice={false}
				yDomain={[0, 320]}
				grid={{ yTicks: Chart.gridTicks }}
				labels={{ offset: 12 }}
				data={chartData}
				xScale={scaleBand().paddingInner(0.2).paddingOuter(0.1)}
				x="month"
				series={[{ key: "desktop", label: "Desktop", color: chartConfig.desktop.color }]}
				axis="x"
				rule={false}
				props={{
					bars: {
						stroke: "none",
						radius: 8,
						rounded: "all",
						motion: Chart.defaultBarMotion,
					},
					highlight: { area: { fill: "none" } },
					xAxis: {
						tickLabelProps: { dy: 17.5, style: "fill: #666" },
						format: (d) => d.slice(0, 3),
					},
				}}
			>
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
