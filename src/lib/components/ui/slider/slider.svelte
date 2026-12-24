<script lang="ts">
  import { Slider as SliderPrimitive } from '@shardsui/svelte/slider';
  import type { ComponentProps } from 'svelte';
  import { on } from 'svelte/events';
  import { Tooltip, TooltipContent } from '#lib/components/ui/tooltip/index.js';
  import { cn } from '#lib/utils.js';

  let {
    class: className,
    getAriaLabel,
    orientation = 'horizontal',
    ref = $bindable(null),
    showTooltip = false,
    thumbCollisionBehavior = 'push',
    tooltipContent,
    value = $bindable(),
    ...restProps
  }: Omit<
    ComponentProps<typeof SliderPrimitive.Root>,
    'children' | 'class' | 'orientation' | 'ref' | 'thumbCollisionBehavior' | 'value'
  > & {
    class?: string;
    /** Accessible name for each thumb, by index. */
    getAriaLabel?: (index: number) => string;
    orientation?: 'horizontal' | 'vertical';
    ref?: HTMLElement | null;
    showTooltip?: boolean;
    /** How adjacent thumbs behave when dragged into each other: `push` moves the other thumb along, `swap` exchanges their positions, `none` allows them to overlap/cross. */
    thumbCollisionBehavior?: 'push' | 'swap' | 'none';
    tooltipContent?: (value: number) => number | string;
    value?: number | number[];
  } = $props();

  // Index of the thumb whose tooltip is open; one per slider so a range slider shows only the active thumb.
  let openIndex = $state<number | null>(null);
  let thumbRefs = $state<Record<number, HTMLElement | null>>(
    Object.fromEntries(
      Array.from({ length: Array.isArray(value) ? value.length : 1 }, (_, i) => [i, null])
    )
  );

  function handlePointerUp() {
    openIndex = null;
  }

  function showThumbTooltip(index: number) {
    openIndex = index;
  }

  function hideThumbTooltip(index: number) {
    if (openIndex === index) openIndex = null;
  }

  $effect(() => {
    if (showTooltip) {
      return on(document, 'pointerup', handlePointerUp);
    }
  });

  // `bind:ref` requires an already-`null` (not `undefined`) slot, so every thumb index needs
  // an entry before its first render.
  $effect.pre(() => {
    const count = Array.isArray(value) ? value.length : 1;
    for (let i = 0; i < count; i++) {
      if (!(i in thumbRefs)) thumbRefs[i] = null;
    }
  });
</script>

{#snippet thumb(index: number, extra?: Record<string, unknown>)}
  <SliderPrimitive.Thumb
    {index}
    aria-label={getAriaLabel?.(index)}
    bind:ref={thumbRefs[index]}
    class="block size-5 shrink-0 select-none rounded-full border border-input bg-white not-dark:bg-clip-padding shadow-xs/5 outline-none transition-[box-shadow,scale] before:absolute before:inset-0 before:rounded-full before:shadow-[0_1px_--theme(--color-black/4%)] has-focus-visible:ring-[3px] has-focus-visible:ring-ring/24 data-dragging:scale-120 sm:size-4 dark:border-background dark:has-focus-visible:ring-ring/48 [:has(*:focus-visible),[data-dragging]]:shadow-none"
    data-slot="slider-thumb"
    {...extra}
  />
{/snippet}

<SliderPrimitive.Root
  bind:ref
  bind:value
  thumbAlignment="edge"
  {thumbCollisionBehavior}
  {orientation}
  class={cn('data-[orientation=horizontal]:w-full', className)}
  data-slot="slider"
  {...restProps}
>
  {#snippet children(state)}
    <SliderPrimitive.Control
      class="flex touch-none select-none data-disabled:pointer-events-none data-[orientation=horizontal]:w-full data-[orientation=horizontal]:min-w-44 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:flex-col data-disabled:opacity-64"
      data-slot="slider-control"
    >
      <SliderPrimitive.Track
        class="relative grow select-none before:absolute before:rounded-full before:bg-input data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full data-[orientation=horizontal]:before:inset-x-0.5 data-[orientation=horizontal]:before:inset-y-0 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1 data-[orientation=vertical]:before:inset-x-0 data-[orientation=vertical]:before:inset-y-0.5"
        data-slot="slider-track"
      >
        <SliderPrimitive.Indicator
          class="select-none rounded-full bg-primary data-[orientation=horizontal]:ms-0.5 data-[orientation=vertical]:mb-0.5"
          data-slot="slider-indicator"
        />
        {#each state.values as _thumbValue, index (index)}
          {#if !showTooltip}
            {@render thumb(index)}
          {:else}
            <Tooltip
              bind:open={
                () => openIndex === index,
                (open) => (open ? showThumbTooltip(index) : hideThumbTooltip(index))
              }
            >
              {@render thumb(index, {
                onfocusin: () => showThumbTooltip(index),
                onfocusout: () => hideThumbTooltip(index),
                onpointerdown: () => showThumbTooltip(index)
              })}
              <TooltipContent
                customAnchor={thumbRefs[index]}
                side={orientation === 'vertical' ? 'right' : 'top'}
                sideOffset={8}
                class="border-input bg-popover text-muted-foreground"
              >
                {const v = $derived(Array.isArray(value) ? (value[index] ?? 0) : (value ?? 0))}
                {tooltipContent ? tooltipContent(v) : v}
              </TooltipContent>
            </Tooltip>
          {/if}
        {/each}
      </SliderPrimitive.Track>
    </SliderPrimitive.Control>
  {/snippet}
</SliderPrimitive.Root>
