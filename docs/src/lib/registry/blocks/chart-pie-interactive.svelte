<script lang="ts">
	import { Arc, PieChart, Text } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import ChartStyle from "$lib/registry/ui/chart/chart-style.svelte";

	const desktopData = [
		{ month: "january", desktop: 186, color: "var(--color-january)" },
		{ month: "february", desktop: 305, color: "var(--color-february)" },
		{ month: "march", desktop: 237, color: "var(--color-march)" },
		{ month: "april", desktop: 173, color: "var(--color-april)" },
		{ month: "may", desktop: 209, color: "var(--color-may)" },
	];

	const chartConfig = {
		desktop: { label: "Desktop" },
		january: { label: "January", color: "var(--chart-1)" },
		february: { label: "February", color: "var(--chart-2)" },
		march: { label: "March", color: "var(--chart-3)" },
		april: { label: "April", color: "var(--chart-4)" },
		may: { label: "May", color: "var(--chart-5)" },
	} satisfies Chart.ChartConfig;

	let activeMonth = $state(desktopData[0].month);

	const id = "pie-interactive";

	const activeIndex = $derived(desktopData.findIndex((item) => item.month === activeMonth));

	const months = $derived(desktopData.map((item) => item.month));
	const pieAngle = Chart.createPieAnimation();
</script>

<Card.Root data-chart={id} class="flex flex-col">
	<ChartStyle {id} config={chartConfig} />
	<Card.Header class="flex-row items-start space-y-0 pb-0">
		<div class="grid gap-1">
			<Card.Title>Pie Chart - Interactive</Card.Title>
			<Card.Description>January - June 2024</Card.Description>
		</div>
		<Select.Root type="single" bind:value={activeMonth}>
			<Select.Trigger class="ms-auto h-7 w-[130px] rounded-lg ps-2.5" aria-label="Select a value">
				<span
					class="flex h-3 w-3 shrink-0 rounded-xs"
					style:background-color={`var(--color-${activeMonth})`}
				></span>
				{activeMonth ? chartConfig[activeMonth as keyof typeof chartConfig].label : "Select month"}
			</Select.Trigger>
			<Select.Content align="end" class="rounded-xl">
				<Select.Group>
					{#each months as month (month)}
						{@const config = chartConfig[month as keyof typeof chartConfig]}

						{#if config}
							<Select.Item value={month} label={config.label} class="rounded-lg [&_span]:flex">
								<div class="flex items-center gap-2 text-xs">
									<span
										class="size-3 shrink-0 rounded-xs"
										style:background-color={"color" in config ? config.color : undefined}
									></span>
									{config.label}
								</div>
							</Select.Item>
						{/if}
					{/each}</Select.Group
				>
			</Select.Content>
		</Select.Root>
	</Card.Header>
	<Card.Content class="flex flex-1 justify-center pb-0">
		<Chart.Container {id} config={chartConfig} class="mx-auto aspect-square w-full max-w-[300px]">
			<PieChart
				outerRadius={0.8}
				data={desktopData}
				label="month"
				key="month"
				value="desktop"
				c="color"
				props={{
					arc: { stroke: "transparent", strokeWidth: 5 },
					pie: {
						startAngle: pieAngle.startAngle,
						endAngle: pieAngle.current,
						sort: (a, b) => {
							const monthOrder = ["january", "february", "march", "april", "may"];
							return monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month);
						},
						motion: "none",
					},
				}}
				innerRadius={60}
				padding={5}
			>
				{#snippet aboveMarks()}
					<Text
						value={desktopData[activeIndex].desktop.toLocaleString()}
						textAnchor="middle"
						verticalAnchor="middle"
						class="fill-foreground text-3xl! font-bold"
						dy={0}
					/>
					<Text
						value="Visitors"
						textAnchor="middle"
						verticalAnchor="middle"
						class="!fill-muted-foreground text-muted-foreground"
						dy={24}
					/>
				{/snippet}
				{#snippet arc({ props, index, context })}
					{@const outerRadius = (Math.min(context.width, context.height) / 2) * 0.8}
					{@const isActive = index === activeIndex}
					{@const arcProps = isActive ? { ...props, outerRadius: outerRadius + 10 } : props}

					{#if isActive}
						<g>
							<Arc {...arcProps} />
							<Arc {...props} outerRadius={outerRadius + 25} innerRadius={outerRadius + 12} />
						</g>
					{:else}
						<Arc {...arcProps} />
					{/if}
				{/snippet}
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel />
				{/snippet}
			</PieChart>
		</Chart.Container>
	</Card.Content>
</Card.Root>
