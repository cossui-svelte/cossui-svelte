<script lang="ts">
  import Mail from '@lucide/svelte/icons/mail';
  import Phone from '@lucide/svelte/icons/phone';
  import { countries, parse } from 'svelte-tel-input';
  import 'svelte-tel-input/styles/flags.css';
  import type { CountryCode } from 'svelte-tel-input/types';
  import { Group, GroupSeparator } from '#lib/components/ui/group/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
  import {
    Select,
    SelectItem,
    SelectPopup,
    SelectTrigger
  } from '#lib/components/ui/select/index.js';

  let selectedCountry = $state<CountryCode | null>(null);
  let value = $state('');

  // Digits, "+", spaces and common separators mean a phone number; anything else is an email.
  const looksLikePhone = $derived(value !== '' && /^[+\d\s().-]+$/.test(value));
  const looksLikeEmail = $derived(value !== '' && !looksLikePhone);
  const isPhone = $derived(!looksLikeEmail && (selectedCountry !== null || looksLikePhone));

  // Typing an international number ("+33 …") detects its country and shows the flag.
  $effect(() => {
    if (looksLikePhone && value.trim().startsWith('+')) {
      const detected = parse(value).countryCode;
      if (detected) selectedCountry = detected;
    }
  });

  // Typing an email forces the selector back to email.
  $effect(() => {
    if (looksLikeEmail) selectedCountry = null;
  });

  // Phone numbers get libphonenumber's spacing as you type; emails are left as typed.
  function onInput(e: Event & { currentTarget: HTMLInputElement }) {
    const el = e.currentTarget;
    const raw = el.value;
    const phone = raw !== '' && /^[+\d\s().-]+$/.test(raw);
    const atEnd = el.selectionStart === raw.length;
    value = phone && atEnd ? (parse(raw, selectedCountry).formattedNumber ?? raw) : raw;
    el.value = value;
  }

  function onSelect(v: string) {
    if (v === 'email') {
      selectedCountry = null;
      if (looksLikePhone) value = '';
    } else {
      selectedCountry = (v || null) as CountryCode | null;
      if (value !== '' && !looksLikePhone) value = '';
    }
  }

  const uid = $props.id();
</script>

<div class="*:not-first:mt-2" dir="ltr">
  <Label for={uid}>Email or phone input</Label>
  <Group aria-label="Email or phone">
    <Select
      value={selectedCountry ?? (looksLikePhone ? 'phone' : 'email')}
      onValueChange={onSelect}
    >
      <SelectTrigger class="w-fit min-w-none gap-1 px-3" aria-label="Select email or country">
        <span class="flex h-[16px] w-5 items-center justify-center overflow-hidden rounded-sm">
          {#if selectedCountry}
            <span
              class="flag flag-{selectedCountry.toLowerCase()} h-[13px]! w-5!"
              aria-hidden="true"
            ></span>
          {:else if looksLikePhone}
            <Phone size={16} aria-hidden="true" />
          {:else}
            <Mail size={16} aria-hidden="true" />
          {/if}
        </span>
      </SelectTrigger>
      <SelectPopup class="w-72">
        <SelectItem value="email" label="Email">
          <Mail size={16} class="shrink-0" aria-hidden="true" />
          <span class="truncate">Email</span>
        </SelectItem>
        {#each countries as country (country.id)}
          <SelectItem value={country.iso2} label={country.label}>
            <span
              class="flag flag-{country.iso2.toLowerCase()} h-[13px]! w-5! shrink-0"
              aria-hidden="true"
            ></span>
            <span class="truncate">{country.label}</span>
          </SelectItem>
        {/each}
      </SelectPopup>
    </Select>
    <GroupSeparator />
    <span
      data-slot="input-control"
      class="border-input bg-background text-foreground not-dark:bg-clip-padding ring-ring/24 dark:bg-input/32 relative inline-flex w-full rounded-lg border text-base shadow-xs/5 transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] not-has-disabled:not-has-focus-visible:before:shadow-[0_1px_--theme(--color-black/4%)] has-focus-visible:border-ring has-focus-visible:shadow-none has-focus-visible:ring-[3px] has-disabled:opacity-64 sm:text-sm dark:not-has-disabled:not-has-focus-visible:before:shadow-[0_-1px_--theme(--color-white/6%)]"
    >
      <input
        id={uid}
        required
        type="text"
        inputmode={isPhone ? 'tel' : 'email'}
        autocomplete={isPhone ? 'tel' : 'email'}
        placeholder="Email or phone number"
        class="h-8.5 sm:h-7.5 sm:leading-7.5 placeholder:text-muted-foreground/72 w-full min-w-0 rounded-[inherit] px-[calc(--spacing(3)-1px)] leading-8.5 outline-none disabled:cursor-not-allowed disabled:opacity-50"
        {value}
        oninput={onInput}
      />
    </span>
  </Group>
</div>
