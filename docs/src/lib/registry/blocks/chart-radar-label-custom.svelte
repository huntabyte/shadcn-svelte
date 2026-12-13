<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleBand } from "d3-scale";
	import { curveLinearClosed } from "d3-shape";
	import { Axis, LineChart, Text } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	const chartData = [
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
	<Card.Header class="items-center pb-4">
		<Card.Title>Radar Chart - Custom Label</Card.Title>
		<Card.Description>Showing total visitors for the last 6 months</Card.Description>
	</Card.Header>
	<Card.Content class="pb-0">
		<Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-[250px]">
			<LineChart
				data={chartData}
				series={[
					{
						key: "desktop",
						label: "Desktop",
						color: chartConfig.desktop.color,
						props: {
							fill: chartConfig.desktop.color,
							fillOpacity: 0.6,
						},
					},
					{
						key: "mobile",
						label: "Mobile",
						color: chartConfig.mobile.color,
						props: {
							fill: chartConfig.mobile.color,
						},
					},
				]}
				radial
				x="month"
				xScale={scaleBand()}
				padding={33}
				props={{
					spline: {
						curve: curveLinearClosed,
						stroke: "none",
						motion: Chart.defaultMotion,
					},
					xAxis: {
						tickLength: 7,
						tickLabelProps: { style: "fill: #666" },
					},
					yAxis: {
						format: () => "",
					},
					grid: { yTicks: Chart.gridTicks, radialY: "linear" },
					tooltip: {
						context: {
							mode: "voronoi",
							radius: 250,
						},
					},
					highlight: {
						lines: false,
						points: { r: 4 },
					},
				}}
			>
				{#snippet axis()}
					<Axis placement="angle" tickLength={0}>
						{#snippet tickLabel({ props, index })}
							{@const y = props.y
								? typeof props.y === "number"
									? props.y
									: typeof props.y === "string"
										? Number.parseInt(props.y)
										: 0
								: 0}
							{@const data = chartData[index]}
							<Text {...props} {y} value="{data.desktop} / {data.mobile}" class="fill-foreground" />
							<Text {...props} y={y + 14} />
						{/snippet}
					</Axis>
					<Axis placement="radius" format={() => ""} />
				{/snippet}
				{#snippet tooltip()}
					<Chart.Tooltip />
				{/snippet}
			</LineChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer class="flex-col gap-2 text-sm">
		<div class="flex items-center gap-2 leading-none font-medium">
			Trending up by 5.2% this month <TrendingUpIcon class="h-4 w-4" />
		</div>
		<div class="flex items-center gap-2 leading-none text-muted-foreground">
			January - June 2024
		</div>
	</Card.Footer>
</Card.Root>
