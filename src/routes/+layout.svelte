<script lang="ts">
  import { page } from '$app/state';
  import { ModeWatcher } from 'mode-watcher';
  import '../app.css';

  import type { Snippet } from 'svelte';
  import { AnchoredToastProvider, ToastProvider } from '#lib/components/ui/toast/index.js';
  import SiteHeader from '#lib/components/app/app-site-header.svelte';
  import SeoHead from '#lib/components/app/seo-head.svelte';
  import SiteFooter from '#lib/components/app/site-footer.svelte';
  import type { LayoutData } from './$types';

  const DEFAULT_SEO = {
    description:
      'coss ui-svelte is a collection of accessible, and composable Svelte components. Built on top of Shards UI and styled with Tailwind CSS.',
    title:
      'coss ui-svelte - A new, modern UI component library built on top of Shards UI. Built for developers and AI.'
  };

  let { children, data: _data }: { children: Snippet; data: LayoutData } = $props();

  const seo = $derived({ ...DEFAULT_SEO, ...page.data.SEO });

  // Bloc views are embedded in iframes on /blocs and render without the site chrome.
  const bare = $derived(page.route.id === '/blocs/view/[name]');
</script>

<SeoHead
  title={seo.title}
  description={seo.description}
  image={seo.image}
  type={seo.type}
  canonical={seo.canonical}
  noindex={seo.noindex}
/>

<ModeWatcher defaultMode="system" disableTransitions />
<ToastProvider>
  <AnchoredToastProvider>
    {#if bare}
      {@render children()}
    {:else}
      <div class="relative isolate flex min-h-svh flex-col overflow-clip [--header-height:4rem]">
        <!-- Right vertical line -->
        <div
          aria-hidden="true"
          class="container pointer-events-none absolute inset-0 z-45 before:absolute before:inset-y-0 before:-left-3 before:w-px before:bg-border/64 after:absolute after:inset-y-0 after:-right-3 after:w-px after:bg-border/64"
        ></div>
        <!-- Right dot -->
        <div
          aria-hidden="true"
          class="container pointer-events-none fixed inset-x-0 top-0 z-45 h-(--header-height) before:absolute before:top-[calc(var(--header-height)-4.5px)] before:-left-[11.5px] before:z-1 before:-ml-1 before:size-2 before:rounded-[2px] before:border before:border-border before:bg-popover before:bg-clip-padding before:shadow-xs/5 after:absolute after:top-[calc(var(--header-height)-4.5px)] after:-right-[11.5px] after:z-1 after:-mr-1 after:size-2 after:rounded-[2px] after:border after:border-border after:bg-background after:bg-clip-padding after:shadow-xs/5 dark:after:bg-clip-border dark:before:bg-clip-border"
        ></div>
        <SiteHeader />
        {@render children()}
        <SiteFooter />
      </div>
    {/if}
  </AnchoredToastProvider>
</ToastProvider>
