<script lang="ts">
  import * as publicEnv from '$app/env/public';
  import type { PlaceAutocomplete } from 'places-autocomplete-svelte';
  import { untrack } from 'svelte';
  import {
    PlacesAutocomplete,
    type PlaceResult
  } from '#lib/components/ui/places-autocomplete/index.js';
  import {
    Select,
    SelectItem,
    SelectPopup,
    SelectTrigger
  } from '#lib/components/ui/select/index.js';

  const countries = [
    { label: 'United Kingdom', value: 'GB', language: 'en-GB' },
    { label: 'United States', value: 'US', language: 'en-US' },
    { label: 'France', value: 'FR', language: 'fr' },
    { label: 'Japan', value: 'JP', language: 'ja' }
  ];

  let country = $state('GB');
  let selected = $state<PlaceResult | null>(null);
  let autocomplete = $state<PlaceAutocomplete | undefined>();

  const current = $derived(countries.find((c) => c.value === country) ?? countries[0]);

  // Update the search criteria whenever the country changes. The calls on `autocomplete` write
  // state it also reads, so they run untracked: only `current` triggers this effect.
  $effect(() => {
    const { value, language } = current;
    untrack(() => {
      autocomplete?.setRequestParams({
        region: value,
        language,
        includedRegionCodes: [value]
      });
      autocomplete?.clear();
    });
  });
</script>

<div class="flex w-full max-w-xl flex-col gap-4">
  <Select value={country} onValueChange={(v) => (country = v)}>
    <SelectTrigger aria-label="Country">
      <span class="flex-1 truncate">{current.label}</span>
    </SelectTrigger>
    <SelectPopup>
      {#each countries as { label, value } (value)}
        <SelectItem {value}>{label}</SelectItem>
      {/each}
    </SelectPopup>
  </Select>
  <PlacesAutocomplete
    bind:ref={autocomplete}
    apiKey={publicEnv.GOOGLE_MAPS_API_KEY}
    options={{ placeholder: `Search addresses in ${current.label}` }}
    requestParams={{
      region: current.value,
      language: current.language,
      includedRegionCodes: [current.value]
    }}
    onPlaceSelect={(place) => (selected = place)}
  />
  {#if selected}
    <p class="text-xs text-muted-foreground">Selected: {selected.formattedAddress}</p>
  {/if}
</div>
