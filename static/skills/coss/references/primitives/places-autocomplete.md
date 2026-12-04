# coss Places Autocomplete (cossui-svelte only)

## When to use

- Address entry with Google Places suggestions, returning a place id and coordinates.

## When NOT to use

- For suggestions from your own data -> use [Autocomplete](autocomplete.md).

## Install

```bash
npx shadcn-svelte@latest add https://cossui-svelte.com/r/places-autocomplete.json
```

Requires a Google Maps API key with the Places API enabled; the Google script is loaded on demand. Built on Autocomplete.

## Canonical imports

```svelte
<script lang="ts">
  import {
    PlacesAutocomplete,
    type PlaceResult
  } from '#lib/components/ui/places-autocomplete/index.js';
</script>
```

## Minimal pattern

```svelte
<script lang="ts">
  let place = $state<PlaceResult | null>(null);
</script>

<PlacesAutocomplete
  apiKey={GOOGLE_MAPS_API_KEY}
  requestParams={{ includedRegionCodes: ['us'] }}
  onPlaceSelect={(p) => (place = p)}
/>
```

Read the key from a **public** env var (the particle imports `GOOGLE_MAPS_API_KEY` from `$app/env/public`), and restrict it by HTTP referrer and to the Places API in Google Cloud — it ships to the browser.

Wraps `places-autocomplete-svelte`. Props: `apiKey`, `onPlaceSelect`, `onError`, `fetchFields`, `requestParams` (`language`, `region`, `includedRegionCodes`, `origin`...), `options` (`placeholder`, `debounce`, `distance`, `show_place_type`, `clear_input`, `classes`...), bindable `ref` (`clear()`, `focus()`, `setRequestParams()`), `class`. `PlaceResult` has `formattedAddress`, `addressComponents`, `location`, `displayName`.

## Common pitfalls

- Using an unrestricted key, or a server-only secret env module (the key is needed client-side).
- Requesting extra `fetchFields` you do not use: Google bills per field.
- Enabling `distance` and `show_place_type` together: they are mutually exclusive.
- Not wrapping it in `Field` + `FieldLabel` in forms.

## Useful particle references

- basic: `p-places-autocomplete-1`
- reactive params: `p-places-autocomplete-2`
- checkout form: `p-places-autocomplete-3`
- proximity and distance: `p-places-autocomplete-4`
- place types: `p-places-autocomplete-5`
