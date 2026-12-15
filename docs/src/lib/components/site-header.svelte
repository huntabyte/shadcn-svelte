<script lang="ts">
	import { page } from "$app/state";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import SquareTerminal from "@lucide/svelte/icons/square-terminal";
	import Separator from "$lib/registry/bases/bits-ui/ui/separator/separator.svelte";
	import { getColors } from "$lib/colors.js";
	import { mainNavItems } from "$lib/navigation.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import CommandMenu from "./command-menu/command-menu.svelte";
	import GithubLink from "./github-link.svelte";
	import LayoutToggle from "./layout-toggle.svelte";
	import MainNav from "./main-nav.svelte";
	import MobileNav from "./mobile-nav.svelte";
	import ModeSwitcher from "./mode-switcher.svelte";
	import { InitializeProjectCtx } from "../../routes/(app)/(layout)/(create)/components/initialize-project-context.svelte.js";

	const initializeProjectCtx = InitializeProjectCtx.getOr(null);

	const colors = getColors();

	let mobileNavRef: { closeMenu: () => void } | undefined;

	function closeMobileMenu() {
		if (mobileNavRef) {
			mobileNavRef.closeMenu();
		}
	}
</script>

<header class="sticky top-0 z-50 w-full bg-background">
	<div
		class="container-wrapper px-6 group-has-data-[slot=designer]/layout:max-w-none 3xl:fixed:px-0"
	>
		<div
			class="flex h-(--header-height) items-center **:data-[slot=separator]:h-4! **:data-[slot=separator]:self-center group-has-data-[slot=designer]/layout:fixed:max-w-none 3xl:fixed:container"
		>
			<MobileNav bind:this={mobileNavRef} class="flex lg:hidden" />

			<MainNav items={mainNavItems} class="hidden lg:flex" />
			<div class="ml-auto flex items-center gap-2 md:flex-1 md:justify-end">
				<div class="hidden w-full flex-1 md:flex md:w-auto md:flex-none">
					<CommandMenu {colors} {closeMobileMenu} />
				</div>
				<Separator orientation="vertical" class="ml-2 hidden lg:block" />
				<GithubLink />
				<Separator orientation="vertical" class="hidden 3xl:flex" />
				<LayoutToggle class="hidden 3xl:flex" />
				<Separator orientation="vertical" />
				<ModeSwitcher />
				{#if page.url.pathname !== "/typeset" && initializeProjectCtx}
					<div class="hidden items-center gap-2 group-has-data-[slot=designer]/layout:md:flex">
						<Separator orientation="vertical" />
						<Button onclick={() => (initializeProjectCtx.open = true)} variant="default" size="sm">
							<SquareTerminal />
							Initialize Project
						</Button>
					</div>
				{/if}
				<div class="flex items-center gap-2 group-has-data-[slot=designer]/layout:hidden">
					<Separator orientation="vertical" />
					<Button href="/create" variant="default" size="sm" class="h-[31px] rounded-lg">
						<PlusIcon />
						New
					</Button>
				</div>
			</div>
		</div>
	</div>
</header>
