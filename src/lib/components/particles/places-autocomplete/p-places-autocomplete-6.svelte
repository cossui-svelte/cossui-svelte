<script lang="ts">
  import * as publicEnv from '$app/env/public';
  import {
    importLibrary,
    initialiseGMaps,
    setGMapsContext
  } from 'places-autocomplete-svelte/gmaps';
  import { onMount } from 'svelte';
  import {
    PlacesAutocomplete,
    type PlaceResult
  } from '#lib/components/ui/places-autocomplete/index.js';

  // Minimal shapes for the parts of the Google Maps API used below.
  type LatLng = { lat: number; lng: number };
  type GoogleMap = { setCenter(position: unknown): void; setZoom(zoom: number): void };
  type GoogleMarker = { position: unknown; map: unknown };

  const apiKey = publicEnv.GOOGLE_MAPS_API_KEY;
  const initialCenter: LatLng = { lat: 51.5072, lng: -0.1276 };

  let mapElement = $state<HTMLDivElement>();
  let map: GoogleMap | undefined;
  let marker: GoogleMarker | undefined;
  let selected = $state<PlaceResult | null>(null);
  let failure = $state<string | null>(null);

  // Share one Google Maps loader between the autocomplete and the map.
  // `setGMapsContext()` must run synchronously while the component initialises.
  setGMapsContext();

  onMount(() => {
    if (!apiKey || !mapElement) return;

    // Google reports a rejected key (wrong key, blocked referrer, API not enabled) through this global.
    const windowWithAuth = window as Window & { gm_authFailure?: () => void };
    windowWithAuth.gm_authFailure = () => (failure = 'Google rejected the API key.');

    void setup(mapElement);
    return () => {
      delete windowWithAuth.gm_authFailure;
    };
  });

  async function setup(element: HTMLDivElement) {
    try {
      await initialiseGMaps({ key: apiKey, v: 'weekly' });
      const { Map } = await importLibrary('maps');
      const { AdvancedMarkerElement } = await importLibrary('marker');
      map = new Map(element, {
        center: initialCenter,
        zoom: 10,
        // A map ID is required for advanced markers. `DEMO_MAP_ID` is Google's demo ID: use your own in production.
        mapId: 'DEMO_MAP_ID',
        disableDefaultUI: true,
        zoomControl: true
      }) as GoogleMap;
      marker = new AdvancedMarkerElement({ map: map as never, position: initialCenter });
    } catch (error) {
      failure = error instanceof Error ? error.message : 'Google Maps failed to load.';
    }
  }

  function showPlace(place: PlaceResult) {
    selected = place;
    const location = place.location;
    if (!location || !map || !marker) return;
    map.setCenter(location);
    map.setZoom(15);
    marker.position = location;
  }
</script>

<div class="flex w-full max-w-xl flex-col gap-4">
  <PlacesAutocomplete
    fetchFields={['formattedAddress', 'displayName', 'location']}
    options={{ placeholder: 'Search a place to show it on the map' }}
    onError={(message) => (failure = message)}
    onPlaceSelect={showPlace}
  />
  {#if !apiKey}
    <p class="text-xs text-destructive-foreground" role="alert">
      Google Maps API key is missing. Set <code>GOOGLE_MAPS_API_KEY</code> in your environment to see
      the map.
    </p>
  {:else}
    <div
      bind:this={mapElement}
      class="h-72 w-full overflow-hidden rounded-lg border bg-muted/50"
      aria-label="Map showing the selected place"
      role="application"
    ></div>
    {#if failure}
      <p class="text-xs text-destructive-foreground" role="alert">
        The map is unavailable right now. Check that the Google Maps API key allows this site and
        has the Maps JavaScript API and Places API (New) enabled.
      </p>
    {/if}
  {/if}
  {#if selected}
    <p class="text-xs text-muted-foreground">Selected: {selected.formattedAddress}</p>
  {/if}
</div>
