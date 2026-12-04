<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import { cn } from '#lib/utils.js';
  import { buttonVariants, type ButtonSize, type ButtonVariant } from '../button/index.js';

  let {
    ref = $bindable(null),
    class: className,
    size = 'default',
    variant = 'outline',
    ...restProps
  }: QuestionnairePrimitive.SkipProps & {
    size?: ButtonSize;
    variant?: ButtonVariant;
  } = $props();
</script>

<QuestionnairePrimitive.Skip
  bind:ref
  data-slot="questionnaire-skip"
  data-size={size}
  data-variant={variant}
  class={cn(
    buttonVariants({ size, variant }),
    'col-start-2 row-start-1 min-h-11 justify-self-end sm:min-h-0',
    className
  )}
  {...restProps}
/>
