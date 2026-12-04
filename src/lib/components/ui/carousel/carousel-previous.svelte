<script lang="ts">
  import ChevronLeft from '@lucide/svelte/icons/chevron-left';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import type { ButtonSize, ButtonVariant } from '#lib/components/ui/button/button-variants.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { cn } from '#lib/utils.js';
  import { getEmblaContext } from './context.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'outline',
    size = 'icon-sm',
    ...restProps
  }: Omit<HTMLButtonAttributes, 'children'> & {
    ref?: HTMLElement | null;
    variant?: ButtonVariant;
    size?: ButtonSize;
  } = $props();

  const emblaCtx = getEmblaContext('<CarouselPrevious />');
</script>

<Button
  data-slot="carousel-previous"
  {variant}
  {size}
  aria-disabled={!emblaCtx.canScrollPrev}
  disabled={!emblaCtx.canScrollPrev}
  class={cn(
    'absolute touch-manipulation rounded-full',
    emblaCtx.orientation === 'horizontal'
      ? 'inset-y-0 -start-12 my-auto'
      : '-top-12 start-1/2 -translate-x-1/2 rotate-90',
    className
  )}
  onclick={emblaCtx.scrollPrev}
  onkeydown={emblaCtx.handleKeyDown}
  {...restProps}
  bind:ref
>
  <ChevronLeft class="rtl:rotate-180" />
  <span class="sr-only">Previous slide</span>
</Button>
