<script lang="ts">
  import * as publicEnv from '$app/env/public';
  import {
    PlacesAutocomplete,
    type PlaceResult
  } from '#lib/components/ui/places-autocomplete/index.js';

  let selected = $state<PlaceResult | null>(null);

  // Bias results around central London and show the distance of each suggestion.
  const requestParams = {
    origin: { lat: 51.5072, lng: -0.1276 },
    locationBias: { lat: 51.5072, lng: -0.1276 }
  };
</script>

<div class="flex w-full max-w-xl flex-col gap-4">
  <PlacesAutocomplete
    apiKey={publicEnv.GOOGLE_MAPS_API_KEY}
    options={{ distance: true, distance_units: 'miles', placeholder: 'Search near London' }}
    {requestParams}
    onPlaceSelect={(place) => (selected = place)}
  />
  {#if selected}
    <p class="text-xs text-muted-foreground">Selected: {selected.formattedAddress}</p>
  {/if}
</div>
