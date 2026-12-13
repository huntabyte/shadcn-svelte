<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scalePoint } from "d3-scale";
	import { curveNatural } from "d3-shape";
	import { Area, AreaChart, ChartClipPath, LinearGradient } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	const chartData = [
		{ date: new Date("2024-01-01"), desktop: 186, mobile: 80 },
		{ date: new Date("2024-02-01"), desktop: 305, mobile: 200 },
		{ date: new Date("2024-03-01"), desktop: 237, mobile: 120 },
		{ date: new Date("2024-04-01"), desktop: 73, mobile: 190 },
		{ date: new Date("2024-05-01"), desktop: 209, mobile: 130 },
		{ date: new Date("2024-06-01"), desktop: 214, mobile: 140 },
	];

	const chartConfig = {
		desktop: { label: "Desktop", color: "var(--chart-1)" },
		mobile: { label: "Mobile", color: "var(--chart-2)" },
	} satisfies Chart.ChartConfig;
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Area Chart - Gradient</Card.Title>
		<Card.Description>Showing total visitors for the last 6 months</Card.Description>
	</Card.Header>
	<Card.Content>
		<Chart.Container config={chartConfig}>
			<AreaChart
				axis="x"
				data={chartData}
				x="date"
				padding={{ left: 12, right: 12, bottom: 30 }}
				yDomain={[0, 600]}
				yNice={false}
				grid={{ yTicks: Chart.gridTicks }}
				xScale={scalePoint()}
				series={[
					{
						key: "mobile",
						label: "Mobile",
						color: "var(--color-mobile)",
					},
					{
						key: "desktop",
						label: "Desktop",
						color: "var(--color-desktop)",
					},
				]}
				seriesLayout="stack"
				props={{
					xAxis: {
						tickLabelProps: { dy: 15.5, style: "fill: #666" },
						format: (v: Date) => v.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }),
					},
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip
						indicator="dot"
						labelFormatter={(v: Date) => {
							return v.toLocaleDateString("en-US", {
								month: "long",
								timeZone: "UTC",
							});
						}}
					/>
				{/snippet}
				{#snippet marks({ context })}
					<ChartClipPath initialWidth={0} motion={Chart.defaultClipMotion}>
						{#each context.series.visibleSeries as s (s.key)}
							<LinearGradient
								stops={[s.color ?? "", "color-mix(in lch, " + s.color + " 10%, transparent)"]}
								vertical
							>
								{#snippet children({ gradient })}
									<Area
										seriesKey={s.key}
										curve={curveNatural}
										fillOpacity={0.4}
										line={{ class: "stroke-1" }}
										{...s.props}
										fill={gradient}
									/>
								{/snippet}
							</LinearGradient>
						{/each}
					</ChartClipPath>
				{/snippet}
			</AreaChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer>
		<div class="flex w-full items-start gap-2 text-sm">
			<div class="grid gap-2">
				<div class="flex items-center gap-2 leading-none font-medium">
					Trending up by 5.2% this month <TrendingUpIcon class="h-4 w-4" />
				</div>
				<div class="flex items-center gap-2 leading-none text-muted-foreground">
					January - June 2024
				</div>
			</div>
		</div>
	</Card.Footer>
</Card.Root>
