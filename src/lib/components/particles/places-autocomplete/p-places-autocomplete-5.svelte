<script lang="ts">
  import * as publicEnv from '$app/env/public';
  import {
    PlacesAutocomplete,
    type PlaceResult
  } from '#lib/components/ui/places-autocomplete/index.js';

  let selected = $state<PlaceResult | null>(null);
</script>

<div class="flex w-full max-w-xl flex-col gap-4">
  <PlacesAutocomplete
    apiKey={publicEnv.GOOGLE_MAPS_API_KEY}
    fetchFields={['formattedAddress', 'displayName', 'location', 'primaryType']}
    options={{ show_place_type: true, placeholder: 'Search restaurants, hotels, shops...' }}
    onPlaceSelect={(place) => (selected = place)}
  />
  {#if selected}
    <p class="text-xs text-muted-foreground">
      {selected.displayName}: {selected.formattedAddress}
    </p>
  {/if}
</div>
