<script lang="ts">
  import { Menu as MenuPrimitive } from '@shardsui/svelte/menu';
  import type { ComponentProps, Snippet } from 'svelte';
  import { cn } from '#lib/utils.js';

  type Props = Omit<ComponentProps<typeof MenuPrimitive.CheckboxItem>, 'children'> & {
    children?: Snippet;
    variant?: 'default' | 'switch';
  };

  let {
    children: userContent,
    class: className,
    variant = 'default',
    checked = $bindable(false),
    ...restProps
  }: Props = $props();
</script>

<MenuPrimitive.CheckboxItem
  bind:checked
  class={cn(
    "grid min-h-8 in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-default items-center gap-2 rounded-sm py-1 ps-2 text-base text-foreground outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    variant === 'switch'
      ? 'grid-cols-[minmax(0,1fr)_auto] gap-4 pe-1.5'
      : 'grid-cols-[1rem_minmax(0,1fr)] pe-4',
    className
  )}
  data-slot="menu-checkbox-item"
  {...restProps}
>
  {#snippet children({ checked }: { checked: boolean; highlighted: boolean; disabled: boolean })}
    {#if variant === 'switch'}
      <span class="wrap-anywhere col-start-1 min-w-0">{@render userContent?.()}</span>
      <span
        class={[
          'inset-shadow-[0_1px_--theme(--color-black/4%)] inline-flex h-[calc(var(--thumb-size)+2px)] w-[calc(var(--thumb-size)*2-2px)] shrink-0 items-center rounded-full p-px outline-none transition-[background-color,box-shadow] duration-200 [--thumb-size:--spacing(4)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background sm:[--thumb-size:--spacing(3)]',
          checked ? 'bg-primary' : 'bg-input'
        ]}
      >
        <span
          class="pointer-events-none block aspect-square h-full origin-left rounded-(--thumb-size) bg-background shadow-sm/5 will-change-transform [transition:translate_.15s,border-radius_.15s,scale_.1s_.1s,transform-origin_.15s] rtl:in-[[data-slot=menu-checkbox-item][data-checked]]:origin-left rtl:origin-right rtl:in-[[data-slot=menu-checkbox-item][data-checked]]:-translate-x-[calc(var(--thumb-size)-4px)] in-[[data-slot=menu-checkbox-item][data-checked]]:origin-[var(--thumb-size)_50%] in-[[data-slot=menu-checkbox-item][data-checked]]:translate-x-[calc(var(--thumb-size)-4px)] in-[[data-slot=menu-checkbox-item]:active]:not-data-disabled:scale-x-110 in-[[data-slot=menu-checkbox-item]:active]:rounded-[var(--thumb-size)/calc(var(--thumb-size)*1.10)]"
        ></span>
      </span>
    {:else}
      <span class="-ms-0.5 col-start-1 flex items-center justify-center">
        {#if checked}
          <svg
            aria-hidden="true"
            fill="none"
            height="24"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M5.252 12.7 10.2 18.63 18.748 5.37" />
          </svg>
        {/if}
      </span>
      <span class="wrap-anywhere col-start-2 min-w-0">{@render userContent?.()}</span>
    {/if}
  {/snippet}
</MenuPrimitive.CheckboxItem>
