<script lang="ts">
  import * as publicEnv from '$app/env/public';
  import {
    PlacesAutocomplete,
    type PlaceResult
  } from '#lib/components/ui/places-autocomplete/index.js';
  import { toastManager } from '#lib/components/ui/toast/index.js';

  let selected = $state<PlaceResult | null>(null);
</script>

<div class="flex w-full flex-col items-center gap-4 md:gap-6">
  <PlacesAutocomplete
    // use your own Google Maps API key here, or set it in your environment variables
    apiKey={publicEnv.GOOGLE_MAPS_API_KEY}
    options={{ placeholder: 'Start typing an address', clear_input: false }}
    onError={(message) =>
      toastManager.add({ title: 'Places error', description: message, type: 'error' })
    }
    onPlaceSelect={(place) => {
      selected = place;
      toastManager.add({
        title: 'Place selected',
        description: place.formattedAddress,
        type: 'success'
      });
    }}
  />
  {#if selected}
    <p class="max-w-xl text-center text-xs text-muted-foreground">
      Selected: {selected.formattedAddress}
    </p>
  {/if}
</div>
