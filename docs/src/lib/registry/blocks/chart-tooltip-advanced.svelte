<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	const chartData: Chart.ChartData<"date", "running" | "swimming"> = [
		{ date: "2024-07-15", running: 450, swimming: 300 },
		{ date: "2024-07-16", running: 380, swimming: 420 },
		{ date: "2024-07-17", running: 520, swimming: 120 },
		{ date: "2024-07-18", running: 140, swimming: 550 },
		{ date: "2024-07-19", running: 600, swimming: 350 },
		{ date: "2024-07-20", running: 480, swimming: 400 },
	];

	const chartConfig = {
		running: { label: "Running", color: "var(--chart-1)" },
		swimming: { label: "Swimming", color: "var(--chart-2)" },
	} satisfies Chart.ChartConfig;
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Tooltip - Advanced</Card.Title>
		<Card.Description>Tooltip with custom formatter and total.</Card.Description>
	</Card.Header>
	<Card.Content>
		<Chart.Container config={chartConfig}>
			<BarChart
				padding={{ top: 5, right: 5, bottom: 35, left: 5 }}
				yDomain={[0, 1000]}
				data={chartData}
				xScale={scaleBand().paddingInner(0.2).paddingOuter(0.1)}
				x="date"
				axis="x"
				rule={false}
				series={[
					{
						key: "running",
						label: "Running",
						color: chartConfig.running.color,
						props: { rounded: "bottom" },
					},
					{
						key: "swimming",
						label: "Swimming",
						color: chartConfig.swimming.color,
					},
				]}
				seriesLayout="stack"
				grid={false}
				highlight={false}
				props={{
					bars: {
						stroke: "none",
						motion: Chart.defaultBarMotion,
					},
					xAxis: {
						format: (d) =>
							new Date(d).toLocaleDateString("en-US", {
								weekday: "short",
							}),
						tickLabelProps: { dy: 17.5, style: "fill: #666" },
					},
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip defaultIndex={1} hideLabel class="w-[180px]">
						{#snippet formatter({ name, index, value, payload })}
							<div
								style="--color-bg: var(--color-{name.toLowerCase()})"
								class="size-2.5 shrink-0 rounded-[2px] bg-(--color-bg)"
							></div>
							{chartConfig[name as keyof typeof chartConfig]?.label || name}
							<div
								class="ms-auto flex items-baseline gap-0.5 font-mono font-medium text-foreground tabular-nums"
							>
								{value}
								<span class="font-normal text-muted-foreground"> kcal </span>
							</div>
							<!-- Add this after the last item-->
							{#if index === 1}
								{@const total = payload.reduce((sum, p) => sum + (Number(p.value) || 0), 0)}
								<div
									class="mt-1.5 flex basis-full items-center border-t pt-1.5 text-xs font-medium text-foreground"
								>
									Total
									<div
										class="ms-auto flex items-baseline gap-0.5 font-mono font-medium text-foreground tabular-nums"
									>
										{total}
										<span class="font-normal text-muted-foreground"> kcal </span>
									</div>
								</div>
							{/if}
						{/snippet}
					</Chart.Tooltip>
				{/snippet}
			</BarChart>
		</Chart.Container>
	</Card.Content>
</Card.Root>
