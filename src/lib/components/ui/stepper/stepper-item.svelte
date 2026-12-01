<script lang="ts">
  import { getContext, onDestroy, type Snippet, setContext } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn } from '#lib/utils.js';

  type StepState = 'active' | 'completed' | 'inactive' | 'loading';

  interface StepperContextValue {
    activeStep: number;
    incrementTotalSteps: () => number;
    orientation: 'horizontal' | 'vertical';
    releaseStep: (step: number) => void;
  }

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    step?: number;
    completed?: boolean;
    disabled?: boolean;
    loading?: boolean;
    class?: string;
    children?: Snippet;
  }

  interface StepItemContextValue {
    isDisabled: boolean;
    isLoading: boolean;
    orientation: 'horizontal' | 'vertical';
    state: StepState;
    step: number;
  }

  let {
    step: explicitStep,
    completed = false,
    disabled = false,
    loading = false,
    class: className = '',
    children,
    ...restProps
  }: Props = $props();

  const stepperCtx = getContext<StepperContextValue>('StepperContext');
  if (!stepperCtx) {
    throw new Error('StepperItem must be used within a Stepper');
  }

  // Number auto-steps during setup (not onMount) so the server renders the same state as the client.
  // svelte-ignore state_referenced_locally
  const autoStep = explicitStep === undefined ? stepperCtx.incrementTotalSteps() : undefined;
  if (autoStep !== undefined) onDestroy(() => stepperCtx.releaseStep(autoStep));

  const itemStep = $derived(explicitStep ?? autoStep ?? 0);
  const isActive = $derived(stepperCtx.activeStep === itemStep);
  const itemIsLoading = $derived(loading && isActive);
  const itemState = $derived<StepState>(
    completed || itemStep < stepperCtx.activeStep ? 'completed' : isActive ? 'active' : 'inactive'
  );

  const stepItemCtx: StepItemContextValue = {
    get isDisabled() {
      return disabled;
    },
    get isLoading() {
      return itemIsLoading;
    },
    get orientation() {
      return stepperCtx.orientation;
    },
    get state() {
      return itemState;
    },
    get step() {
      return itemStep;
    }
  };

  setContext('StepItemContext', stepItemCtx);
</script>

<div
  data-slot="stepper-item"
  class={cn(
    'group/step flex items-center',
    stepperCtx.orientation === 'horizontal' ? 'flex-row' : 'flex-col',
    className
  )}
  data-state={itemState}
  data-orientation={stepperCtx.orientation}
  data-loading={itemIsLoading ? '' : undefined}
  {...restProps}
>
  {@render children?.()}
</div>
