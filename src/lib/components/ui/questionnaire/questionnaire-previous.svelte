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
  }: QuestionnairePrimitive.PreviousProps & {
    size?: ButtonSize;
    variant?: ButtonVariant;
  } = $props();
</script>

<QuestionnairePrimitive.Previous
  bind:ref
  data-slot="questionnaire-previous"
  data-size={size}
  data-variant={variant}
  class={cn(
    buttonVariants({ size, variant }),
    'col-start-1 row-start-1 min-h-11 justify-self-start sm:min-h-0',
    className
  )}
  {...restProps}
/>
