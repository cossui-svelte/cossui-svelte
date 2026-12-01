<script lang="ts">
  import type { Snippet } from 'svelte';
  import { setContext } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn } from '#lib/utils.js';

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    step?: number;
    orientation?: 'horizontal' | 'vertical';
    class?: string;
    children?: Snippet;
  }

  let {
    step = $bindable(1),
    orientation = 'horizontal',
    class: className = '',
    children,
    ...restProps
  }: Props = $props();

  // Plain counter, not $state: StepperItems register during their own setup,
  // which can run inside a block effect where writing $state is not allowed.
  // It also runs the same way on the server, so SSR output is numbered correctly.
  let totalSteps = 0;

  // Context API
  const stepperContext = {
    get activeStep() {
      return step;
    },
    /** Gives an auto-numbered StepperItem the next step number. */
    incrementTotalSteps: () => ++totalSteps,
    /** Frees the number when the last auto-numbered item is destroyed, so a remount reuses it. */
    releaseStep: (released: number) => {
      if (released === totalSteps) totalSteps--;
    },
    get orientation() {
      return orientation;
    },
    setActiveStep: (newStep: number) => {
      step = newStep;
    },
    get totalSteps() {
      return totalSteps;
    }
  };
  setContext('StepperContext', stepperContext);
</script>

<div
  role="group"
  aria-label="Stepper"
  class={cn(
    'flex w-full flex-wrap items-center justify-between',
    orientation === 'horizontal' ? 'flex-row gap-2' : 'flex-col',
    className
  )}
  {...restProps}
>
  {@render children?.()}
</div>
