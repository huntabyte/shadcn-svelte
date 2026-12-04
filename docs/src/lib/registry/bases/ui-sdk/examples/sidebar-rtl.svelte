<script lang="ts">
	import ActivityIcon from "@lucide/svelte/icons/activity";
	import BookOpenIcon from "@lucide/svelte/icons/book-open";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import ChevronsUpDownIcon from "@lucide/svelte/icons/chevrons-up-down";
	import MoreHorizontalIcon from "@lucide/svelte/icons/ellipsis";
	import FrameIcon from "@lucide/svelte/icons/frame";
	import GalleryIcon from "@lucide/svelte/icons/gallery-vertical-end";
	import LayoutDashboardIcon from "@lucide/svelte/icons/layout-dashboard";
	import SettingsIcon from "@lucide/svelte/icons/settings-2";
	import UsersIcon from "@lucide/svelte/icons/users";
	import * as Avatar from "$lib/registry/bases/ui-sdk/ui/avatar/index.js";
	import * as Collapsible from "$lib/registry/bases/ui-sdk/ui/collapsible/index.js";
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import * as Sidebar from "$lib/registry/bases/ui-sdk/ui/sidebar/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const direction = $derived(locale() === "en" ? "ltr" : "rtl");
	const side = $derived(direction === "ltr" ? "left" : "right");
	const translations = {
		en: {
			workspace: "Acme Workspace",
			plan: "Enterprise",
			platform: "Platform",
			overview: "Overview",
			activity: "Activity",
			documentation: "Documentation",
			introduction: "Introduction",
			gettingStarted: "Getting started",
			settings: "Settings",
			projects: "Projects",
			design: "Design Engineering",
			research: "Research",
			account: "Account",
			notifications: "Notifications",
			more: "Project actions",
			view: "View project",
			toggle: "Toggle sidebar",
			description: "Follow your team’s projects and recent activity.",
			active: "Active projects",
			members: "Team members",
			updates: "Recent updates",
			kickoff: "Design review scheduled",
			report: "Research summary shared",
		},
		ar: {
			workspace: "مساحة عمل أكمي",
			plan: "المؤسسة",
			platform: "المنصة",
			overview: "نظرة عامة",
			activity: "النشاط",
			documentation: "التوثيق",
			introduction: "المقدمة",
			gettingStarted: "البدء",
			settings: "الإعدادات",
			projects: "المشاريع",
			design: "هندسة التصميم",
			research: "الأبحاث",
			account: "الحساب",
			notifications: "الإشعارات",
			more: "إجراءات المشروع",
			view: "عرض المشروع",
			toggle: "تبديل الشريط الجانبي",
			description: "تابع مشاريع فريقك وآخر المستجدات.",
			active: "المشاريع النشطة",
			members: "أعضاء الفريق",
			updates: "آخر المستجدات",
			kickoff: "جرت جدولة مراجعة التصميم",
			report: "تمت مشاركة ملخص الأبحاث",
		},
		he: {
			workspace: "סביבת העבודה של אקמי",
			plan: "ארגוני",
			platform: "פלטפורמה",
			overview: "סקירה כללית",
			activity: "פעילות",
			documentation: "תיעוד",
			introduction: "מבוא",
			gettingStarted: "תחילת העבודה",
			settings: "הגדרות",
			projects: "פרויקטים",
			design: "הנדסת עיצוב",
			research: "מחקר",
			account: "חשבון",
			notifications: "התראות",
			more: "פעולות הפרויקט",
			view: "הצגת הפרויקט",
			toggle: "הצגה או הסתרה של סרגל הצד",
			description: "עקבו אחר הפרויקטים והפעילות האחרונה של הצוות.",
			active: "פרויקטים פעילים",
			members: "חברי צוות",
			updates: "עדכונים אחרונים",
			kickoff: "סקירת העיצוב נקבעה",
			report: "תקציר המחקר שותף",
		},
	};
	type Page =
		| "overview"
		| "activity"
		| "documentation"
		| "introduction"
		| "gettingStarted"
		| "settings"
		| "design"
		| "research"
		| "account"
		| "notifications";
	const projects = [
		{ name: "design" as const, icon: FrameIcon },
		{ name: "research" as const, icon: UsersIcon },
	];
	let page = $state<Page>("overview");
	const text = $derived(translations[locale()]);
	const number = $derived(new Intl.NumberFormat(locale() === "ar" ? "ar-EG" : locale()));
</script>

<div dir={direction} lang={locale()}>
	<Sidebar.Provider class="min-h-[calc(100svh-4rem)]">
		<Sidebar.Root
			{side}
			variant="floating"
			collapsible="icon"
			class="md:top-16 md:h-[calc(100svh-4rem)]"
		>
			<Sidebar.Header>
				<div class="flex items-center justify-between px-2 md:hidden">
					<span class="text-sm font-medium">{text.platform}</span>
					<Sidebar.Trigger aria-label={text.toggle} />
				</div>
				<Sidebar.Menu>
					<Sidebar.MenuItem>
						<Sidebar.MenuButton
							size="lg"
							aria-label={text.workspace}
							onclick={() => (page = "overview")}
						>
							<span
								class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
							>
								<GalleryIcon />
							</span>
							<span class="grid flex-1 text-start leading-tight">
								<span class="truncate font-medium">{text.workspace}</span>
								<span class="truncate text-xs text-muted-foreground">{text.plan}</span>
							</span>
						</Sidebar.MenuButton>
					</Sidebar.MenuItem>
				</Sidebar.Menu>
			</Sidebar.Header>
			<Sidebar.Content>
				<Sidebar.Group>
					<Sidebar.GroupLabel>{text.platform}</Sidebar.GroupLabel>
					<Sidebar.GroupContent>
						<Sidebar.Menu>
							<Sidebar.MenuItem>
								<Sidebar.MenuButton
									isActive={page === "overview"}
									aria-label={text.overview}
									tooltipContent={text.overview}
									tooltipContentProps={{ side: "end" }}
									onclick={() => (page = "overview")}
								>
									<LayoutDashboardIcon /><span>{text.overview}</span>
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
							<Sidebar.MenuItem>
								<Sidebar.MenuButton
									isActive={page === "activity"}
									aria-label={text.activity}
									tooltipContent={text.activity}
									tooltipContentProps={{ side: "end" }}
									onclick={() => (page = "activity")}
								>
									<ActivityIcon /><span>{text.activity}</span>
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
							<Sidebar.MenuItem>
								<Collapsible.Root defaultOpen class="group/disclosure">
									<Collapsible.Trigger>
										{#snippet render({ props })}
											<Sidebar.MenuButton {...props} aria-label={text.documentation}>
												<BookOpenIcon /><span>{text.documentation}</span>
												<ChevronRightIcon
													class="ms-auto transition-transform group-data-open/disclosure:rotate-90 rtl:rotate-180 rtl:group-data-open/disclosure:rotate-90"
												/>
											</Sidebar.MenuButton>
										{/snippet}
									</Collapsible.Trigger>
									<Collapsible.Content>
										<Sidebar.MenuSub>
											<Sidebar.MenuSubItem>
												<Sidebar.MenuSubButton
													href="#workspace-content"
													isActive={page === "introduction"}
													onclick={() => (page = "introduction")}
												>
													<span>{text.introduction}</span>
												</Sidebar.MenuSubButton>
											</Sidebar.MenuSubItem>
											<Sidebar.MenuSubItem>
												<Sidebar.MenuSubButton
													href="#workspace-content"
													isActive={page === "gettingStarted"}
													onclick={() => (page = "gettingStarted")}
												>
													<span>{text.gettingStarted}</span>
												</Sidebar.MenuSubButton>
											</Sidebar.MenuSubItem>
										</Sidebar.MenuSub>
									</Collapsible.Content>
								</Collapsible.Root>
							</Sidebar.MenuItem>
							<Sidebar.MenuItem>
								<Sidebar.MenuButton
									isActive={page === "settings"}
									aria-label={text.settings}
									tooltipContent={text.settings}
									tooltipContentProps={{ side: "end" }}
									onclick={() => (page = "settings")}
								>
									<SettingsIcon /><span>{text.settings}</span>
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
						</Sidebar.Menu>
					</Sidebar.GroupContent>
				</Sidebar.Group>
				<Sidebar.Group class="group-data-[collapsible=icon]:hidden">
					<Sidebar.GroupLabel>{text.projects}</Sidebar.GroupLabel>
					<Sidebar.GroupContent>
						<Sidebar.Menu>
							{#each projects as project (project.name)}
								<Sidebar.MenuItem>
									<Sidebar.MenuButton
										isActive={page === project.name}
										onclick={() => (page = project.name)}
									>
										<project.icon /><span>{text[project.name]}</span>
									</Sidebar.MenuButton>
									<DropdownMenu.Root>
										<DropdownMenu.Trigger>
											{#snippet render({ props })}
												<Sidebar.MenuAction {...props} showOnHover aria-label={text.more}>
													<MoreHorizontalIcon />
												</Sidebar.MenuAction>
											{/snippet}
										</DropdownMenu.Trigger>
										<DropdownMenu.Content side="end" align="start">
											<DropdownMenu.Item value="view" onSelect={() => (page = project.name)}>
												{text.view}
											</DropdownMenu.Item>
										</DropdownMenu.Content>
									</DropdownMenu.Root>
								</Sidebar.MenuItem>
							{/each}
						</Sidebar.Menu>
					</Sidebar.GroupContent>
				</Sidebar.Group>
			</Sidebar.Content>
			<Sidebar.Footer>
				<Sidebar.Menu>
					<Sidebar.MenuItem>
						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet render({ props })}
									<Sidebar.MenuButton {...props} size="lg" aria-label={text.account}>
										<Avatar.Root class="size-8 rounded-lg">
											<Avatar.Fallback class="rounded-lg">AM</Avatar.Fallback>
										</Avatar.Root>
										<span class="grid flex-1 text-start leading-tight">
											<span class="truncate font-medium">{text.account}</span>
											<bdi class="truncate text-xs text-muted-foreground">m@example.com</bdi>
										</span>
										<ChevronsUpDownIcon class="ms-auto" />
									</Sidebar.MenuButton>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content side="end" align="end" class="min-w-44">
								<DropdownMenu.Item value="account" onSelect={() => (page = "account")}
									>{text.account}</DropdownMenu.Item
								>
								<DropdownMenu.Item value="notifications" onSelect={() => (page = "notifications")}
									>{text.notifications}</DropdownMenu.Item
								>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					</Sidebar.MenuItem>
				</Sidebar.Menu>
			</Sidebar.Footer>
			<Sidebar.Rail aria-label={text.toggle} title={text.toggle} />
		</Sidebar.Root>

		<Sidebar.Inset class="min-w-0">
			<header class="flex h-14 items-center gap-2 border-b px-4">
				<Sidebar.Trigger aria-label={text.toggle} />
				<div class="mx-1 h-4 border-s"></div>
				<span class="hidden text-sm text-muted-foreground sm:inline">{text.workspace}</span>
				<ChevronRightIcon class="hidden size-4 text-muted-foreground sm:block rtl:rotate-180" />
				<span class="text-sm font-medium">{text[page]}</span>
			</header>
			<section id="workspace-content" class="mx-auto w-full max-w-5xl p-6 sm:p-8">
				<h1 class="text-2xl font-semibold tracking-tight">{text[page]}</h1>
				<p class="mt-2 text-sm text-muted-foreground">{text.description}</p>
				<div class="mt-6 grid gap-3 sm:grid-cols-3">
					<div class="rounded-xl border bg-card p-4">
						<p class="text-sm text-muted-foreground">{text.active}</p>
						<p class="mt-3 text-2xl font-semibold tabular-nums">{number.format(12)}</p>
					</div>
					<div class="rounded-xl border bg-card p-4">
						<p class="text-sm text-muted-foreground">{text.members}</p>
						<p class="mt-3 text-2xl font-semibold tabular-nums">{number.format(8)}</p>
					</div>
					<div class="rounded-xl border bg-card p-4">
						<p class="text-sm text-muted-foreground">{text.updates}</p>
						<p class="mt-3 text-2xl font-semibold tabular-nums">{number.format(2)}</p>
					</div>
				</div>
				<div class="mt-4 min-h-48 rounded-xl border bg-card p-4">
					<h2 class="text-sm font-medium">{text.updates}</h2>
					<ul class="mt-3 divide-y text-sm text-muted-foreground">
						<li class="py-3">{text.kickoff}</li>
						<li class="py-3">{text.report}</li>
					</ul>
				</div>
			</section>
		</Sidebar.Inset>
	</Sidebar.Provider>
</div>
