<script lang="ts">
  import {
    CalendarDate,
    DateFormatter,
    type DateValue,
    getLocalTimeZone,
    startOfWeek,
    today
  } from '@internationalized/date';
  import CalendarIcon from '@lucide/svelte/icons/calendar';
  import * as chrono from 'chrono-node';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import { Popover, PopoverPopup, PopoverTrigger } from '#lib/components/ui/popover/index.js';
  import { cn } from '#lib/utils.js';

  const id = $props.id();
  const locale = 'en-US';
  const timeZone = getLocalTimeZone();
  const now = today(timeZone);
  const fullFormat = new DateFormatter(locale, { dateStyle: 'full' });
  const relativeFormat = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  const format = (day: DateValue) => fullFormat.format(day.toDate(timeZone));
  const initial = now.add({ days: 36 });

  let text = $state(format(initial));
  let open = $state(false);
  let showError = $state(false);
  let placeholder = $state<DateValue>(initial);
  let inputRef = $state<HTMLInputElement | null>(null);
  let popupRef = $state<HTMLElement | null>(null);

  // The whole text must be one day: no extra words, ranges or times.
  function parseDay(input: string): CalendarDate | undefined {
    const trimmed = input.trim();
    const reference = new Date(now.year, now.month - 1, now.day, 12);
    const [result] = chrono.parse(trimmed, reference, { forwardDate: true });
    if (!result || result.end || result.start.isCertain('hour')) return;
    if (result.text.toLowerCase() !== trimmed.toLowerCase()) return;

    const day = result.start.date();
    return new CalendarDate(day.getFullYear(), day.getMonth() + 1, day.getDate());
  }

  const isPast = (day: DateValue) => day.compare(now) < 0;

  const date = $derived(parseDay(text));
  // Short messages: they share one row with the week.
  const error = $derived.by(() => {
    if (!text.trim()) return 'Enter a date';
    if (!date) return 'Unknown date';
    if (isPast(date)) return 'Day is over';
  });
  const selected = $derived(error ? undefined : date);
  const status = $derived.by(() => {
    if (showError && error) return error;
    if (!selected) return 'Pick a day';
    const relative = relativeFormat.format(selected.compare(now), 'day');
    return relative.charAt(0).toUpperCase() + relative.slice(1);
  });
  const week = $derived.by(() => {
    const first = startOfWeek(selected ?? now, locale);
    return Array.from({ length: 7 }, (_, days) => first.add({ days }));
  });

  // Native constraint validation blocks a surrounding form while there is no valid day.
  $effect(() => {
    inputRef?.setCustomValidity(error ?? '');
  });

  // A reset of a surrounding form restores the initial day.
  $effect(() => {
    const form = inputRef?.form;
    const reset = () => setTimeout(() => setDate(initial));
    form?.addEventListener('reset', reset);
    return () => form?.removeEventListener('reset', reset);
  });

  function setText(next: string) {
    text = next;
    showError = false;
    const parsed = parseDay(next);
    if (parsed) placeholder = parsed;
  }

  function setDate(next: DateValue) {
    setText(format(next));
  }

  // Replaces typed words such as "next friday" with the date that they mean.
  function commit() {
    if (selected) setDate(selected);
    else showError = text.trim() !== '';
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' && event.altKey) {
      event.preventDefault();
      open = true;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      const next = selected ? selected.add({ days: event.key === 'ArrowUp' ? 1 : -1 }) : now;
      if (!isPast(next)) setDate(next);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      open = false;
    } else if (event.key === 'Enter') {
      commit();
    }
  }
</script>

<div
  class="w-full max-w-96 overflow-hidden rounded-2xl border bg-popover text-popover-foreground shadow-lg/5 transition-colors focus-within:border-foreground/60 motion-reduce:transition-none"
>
  <Popover
    bind:open
    onOpenChangeComplete={(isOpen: boolean) => {
      // Put keyboard focus on the current day, not on the month navigation.
      if (isOpen) popupRef?.querySelector<HTMLElement>('[data-cossui-day][tabindex="0"]')?.focus();
    }}
  >
    <div class="flex items-center gap-3 px-5 py-4">
      <div class="flex min-w-0 flex-1 flex-col gap-1">
        <label class="text-muted-foreground text-xs" for="{id}-date">Send it</label>
        <input
          aria-describedby="{id}-status"
          aria-invalid={showError && error ? true : undefined}
          autocomplete="off"
          bind:this={inputRef}
          class="w-full bg-transparent font-medium text-base outline-none placeholder:text-muted-foreground/72"
          id="{id}-date"
          onblur={commit}
          onfocus={(event) => {
            // Select after the click that gave focus, so that typing replaces the date.
            const input = event.currentTarget;
            setTimeout(() => input.select());
          }}
          oninput={(event) => setText(event.currentTarget.value)}
          oninvalid={(event) => {
            event.preventDefault();
            showError = true;
            inputRef?.focus();
          }}
          onkeydown={handleKeydown}
          placeholder="Tomorrow, next friday, 7/10"
          required
          type="text"
          value={text}
        />
      </div>
      <PopoverTrigger
        aria-label="Open calendar"
        class={buttonVariants({ size: 'icon', variant: 'ghost' })}
        type="button"
      >
        <CalendarIcon aria-hidden="true" />
      </PopoverTrigger>
    </div>
    <PopoverPopup
      align="end"
      bind:ref={popupRef}
      class="motion-reduce:transition-none"
      sideOffset={8}
    >
      <Calendar
        bind:placeholder
        isDateDisabled={isPast}
        minValue={now}
        mode="single"
        onValueChange={(next: DateValue | undefined) => {
          if (!next) return;
          setDate(next);
          open = false;
        }}
        preventDeselect
        value={selected}
      />
    </PopoverPopup>
  </Popover>

  <div class="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/40 px-5 py-3">
    <p
      aria-live="polite"
      class={cn(
        'text-sm',
        showError && error ? 'text-destructive-foreground' : 'text-muted-foreground'
      )}
      id="{id}-status"
    >
      {status}
    </p>
    <div aria-label="Week" class="flex" role="group">
      {#each week as day (day.toString())}
        {const active = $derived(selected?.compare(day) === 0)}
        <button
          aria-label={format(day)}
          aria-pressed={active}
          class={cn(
            'flex size-8 items-center justify-center rounded-full text-sm tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none',
            active
              ? 'bg-primary font-medium text-primary-foreground'
              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
          )}
          disabled={isPast(day)}
          onclick={() => setDate(day)}
          type="button"
        >
          {day.day}
        </button>
      {/each}
    </div>
  </div>
  <input name="sendOn" type="hidden" value={selected?.toString() ?? ''} />
</div>
