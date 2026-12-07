<script lang="ts">
  import ChevronRight from '@lucide/svelte/icons/chevron-right';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLLIElement>> = $props();
</script>

<li
  bind:this={ref}
  aria-hidden="true"
  class={cn('opacity-80 [&>svg]:size-4', className)}
  data-slot="breadcrumb-separator"
  role="presentation"
  {...restProps}
>
  {#if children}
    {@render children()}
  {:else}
    <ChevronRight class="rtl:rotate-180" />
  {/if}
</li>
