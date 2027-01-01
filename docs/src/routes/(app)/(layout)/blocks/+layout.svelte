<script lang="ts">
	import Announcement from "$lib/components/announcement.svelte";
	import BlocksNav from "$lib/components/blocks-nav.svelte";
	import Metadata from "$lib/components/metadata.svelte";
	import PageActions from "$lib/components/page-header/page-actions.svelte";
	import PageHeaderDescription from "$lib/components/page-header/page-header-description.svelte";
	import PageHeaderHeading from "$lib/components/page-header/page-header-heading.svelte";
	import PageHeader from "$lib/components/page-header/page-header.svelte";
	import PageNav from "$lib/components/page-nav.svelte";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";

	let { children } = $props();

	const title = "Building Blocks for the Web";
	const description =
		"Clean, modern building blocks. Copy and paste into your apps. Works with all Svelte frameworks. Open Source. Free forever.";
</script>

<Metadata
	{title}
	{description}
	ogImage={{
		url: `/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`,
	}}
/>

<PageHeader>
	<Announcement />
	<PageHeaderHeading>{title}</PageHeaderHeading>
	<PageHeaderDescription>{description}</PageHeaderDescription>
	<PageActions class="style-luma">
		<Button href="#blocks" class="h-[35px]">Browse Blocks</Button>
		<Button href="/docs/components" variant="secondary">View Components</Button>
	</PageActions>
</PageHeader>
<PageNav id="blocks">
	<BlocksNav />
	<Button
		size="sm"
		variant="secondary"
		href="/blocks/sidebar"
		class="me-7 hidden shadow-none lg:flex"
	>
		Browse all blocks
	</Button>
</PageNav>
<div class="container-wrapper flex-1 section-soft md:py-12">
	<div class="container">{@render children?.()}</div>
</div>
