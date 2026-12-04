<script lang="ts">
  import ChevronRight from '@lucide/svelte/icons/chevron-right';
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

  const emblaCtx = getEmblaContext('<CarouselNext />');
</script>

<Button
  data-slot="carousel-next"
  {variant}
  {size}
  aria-disabled={!emblaCtx.canScrollNext}
  disabled={!emblaCtx.canScrollNext}
  class={cn(
    'absolute touch-manipulation rounded-full',
    emblaCtx.orientation === 'horizontal'
      ? 'inset-y-0 -end-12 my-auto'
      : '-bottom-12 start-1/2 -translate-x-1/2 rotate-90',
    className
  )}
  onclick={emblaCtx.scrollNext}
  onkeydown={emblaCtx.handleKeyDown}
  {...restProps}
  bind:ref
>
  <ChevronRight class="rtl:rotate-180" />
  <span class="sr-only">Next slide</span>
</Button>
