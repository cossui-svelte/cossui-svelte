<script lang="ts">
  import {
    CalendarDate,
    DateFormatter,
    type DateValue,
    getLocalTimeZone,
    isWeekend,
    today
  } from '@internationalized/date';
  import CalendarIcon from '@lucide/svelte/icons/calendar';
  import * as chrono from 'chrono-node';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput
  } from '#lib/components/ui/input-group/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
  import { Popover, PopoverPopup, PopoverTrigger } from '#lib/components/ui/popover/index.js';

  const id = $props.id();
  const locale = 'en-US';
  const timeZone = getLocalTimeZone();
  const now = today(timeZone);
  const inputFormat = new DateFormatter(locale, { dateStyle: 'medium' });
  const hintFormat = new DateFormatter(locale, { dateStyle: 'full' });
  const relativeFormat = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  let text = $state('');
  let open = $state(false);
  let showError = $state(false);
  let placeholder = $state<DateValue>(now);
  let inputRef = $state<HTMLInputElement | null>(null);
  let popupRef = $state<HTMLElement | null>(null);
  let submitted = $state<string | undefined>(undefined);

  // Weekends and past days are closed, both in the calendar and for typed text.
  function blockedReason(date: DateValue): string | undefined {
    if (date.compare(now) < 0) return 'That day is already over.';
    if (isWeekend(date, locale)) return 'Weekends are not available.';
  }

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

  const date = $derived(parseDay(text));
  const error = $derived.by(() => {
    if (!text.trim()) return 'Enter a date.';
    if (!date) return 'I cannot read that date. Try “next friday” or “7/10”.';
    return blockedReason(date);
  });
  const selected = $derived(error ? undefined : date);
  const hint = $derived.by(() => {
    if (!selected) return 'Try “tomorrow”, “next friday” or “in 3 weeks”.';
    const relative = relativeFormat.format(selected.compare(now), 'day');
    const capitalized = relative.charAt(0).toUpperCase() + relative.slice(1);
    return `${capitalized} · ${hintFormat.format(selected.toDate(timeZone))}`;
  });

  // Native constraint validation blocks the form while the text has no valid day.
  $effect(() => {
    inputRef?.setCustomValidity(error ?? '');
  });

  function setText(next: string) {
    text = next;
    showError = false;
    submitted = undefined;
    const parsed = parseDay(next);
    if (parsed) placeholder = parsed;
  }

  function setDate(next: DateValue) {
    setText(inputFormat.format(next.toDate(timeZone)));
  }

  // Moves to the closest open day in the given direction.
  function step(days: 1 | -1) {
    let next: DateValue = selected ? selected.add({ days }) : now;
    for (let i = 0; i < 7 && blockedReason(next); i++) {
      if (next.compare(now) < 0) return;
      next = next.add({ days });
    }
    if (!blockedReason(next)) setDate(next);
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' && event.altKey) {
      event.preventDefault();
      open = true;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      step(event.key === 'ArrowUp' ? 1 : -1);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      open = false;
    }
  }

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const data = new FormData(event.currentTarget as HTMLFormElement);
    submitted = String(data.get('publishOn'));
  }
</script>

<form
  class="flex w-full max-w-72 flex-col gap-2"
  onreset={() => {
    setText('');
    placeholder = now;
  }}
  onsubmit={handleSubmit}
>
  <Label for="{id}-date">Publish on</Label>
  <Popover
    bind:open
    onOpenChangeComplete={(isOpen: boolean) => {
      // Put keyboard focus on the current day, not on the month navigation.
      if (isOpen) popupRef?.querySelector<HTMLElement>('[data-cossui-day][tabindex="0"]')?.focus();
    }}
  >
    <InputGroup>
      <InputGroupInput
        aria-describedby="{id}-message"
        aria-invalid={showError && error ? true : undefined}
        bind:ref={inputRef}
        id="{id}-date"
        onblur={() => (showError = text.trim() !== '')}
        oninput={(event: Event & { currentTarget: HTMLInputElement }) =>
          setText(event.currentTarget.value)}
        oninvalid={(event: Event) => {
          event.preventDefault();
          showError = true;
          inputRef?.focus();
        }}
        onkeydown={handleKeydown}
        placeholder="Tomorrow, next friday, 7/10"
        required
        value={text}
      />
      <InputGroupAddon align="inline-end">
        <PopoverTrigger
          aria-label="Open calendar"
          class={buttonVariants({ size: 'icon-xs', variant: 'ghost' })}
          type="button"
        >
          <CalendarIcon aria-hidden="true" />
        </PopoverTrigger>
      </InputGroupAddon>
    </InputGroup>
    <PopoverPopup
      align="end"
      bind:ref={popupRef}
      class="motion-reduce:transition-none"
      sideOffset={8}
    >
      <Calendar
        bind:placeholder
        isDateDisabled={(day: DateValue) => blockedReason(day) !== undefined}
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
  <input name="publishOn" type="hidden" value={selected?.toString() ?? ''} />

  <p
    aria-live="polite"
    class={[
      'text-xs',
      showError && error ? 'text-destructive-foreground' : 'text-muted-foreground'
    ]}
    id="{id}-message"
  >
    {showError && error ? error : hint}
  </p>

  <div class="flex justify-end gap-2">
    <Button type="reset" variant="ghost">Reset</Button>
    <Button type="submit">Schedule</Button>
  </div>
  {#if submitted}
    <p class="text-xs text-muted-foreground" role="status">Submitted value: {submitted}</p>
  {/if}
</form>
