<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: QuestionnairePrimitive.InputProps = $props();
</script>

<div
  data-slot="questionnaire-input-wrapper"
  class="group/questionnaire-input relative w-full min-w-0"
>
  <QuestionnairePrimitive.Input
    bind:ref
    data-slot="questionnaire-input"
    class={cn(
      'min-h-11 w-full min-w-0 rounded-lg border border-input bg-background px-[calc(--spacing(3)-1px)] py-1 text-base shadow-xs/5 outline-none transition-[color,box-shadow,background-color] selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground/72 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/24 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/36 aria-invalid:ring-destructive/16 sm:min-h-8 sm:text-sm dark:bg-input/32',
      className
    )}
    {...restProps}
  />
</div>
