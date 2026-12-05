<script lang="ts">
  import * as publicEnv from '$app/env/public';
  import { Field, FieldLabel } from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import {
    PlacesAutocomplete,
    type PlaceResult
  } from '#lib/components/ui/places-autocomplete/index.js';

  const empty = { street: '', city: '', region: '', postcode: '', country: '' };
  let address = $state({ ...empty });

  function fill(place: PlaceResult) {
    const next = { ...empty };
    let streetNumber = '';
    let route = '';
    for (const c of place.addressComponents ?? []) {
      switch (c.types[0]) {
        case 'street_number':
          streetNumber = c.longText;
          break;
        case 'route':
          route = c.longText;
          break;
        case 'postal_town':
        case 'locality':
          next.city = c.longText;
          break;
        case 'administrative_area_level_1':
          next.region = c.shortText;
          break;
        case 'postal_code':
          next.postcode = c.longText;
          break;
        case 'country':
          next.country = c.longText;
          break;
      }
    }
    next.street = [streetNumber, route].filter(Boolean).join(' ');
    address = next;
  }
</script>

<div class="flex w-full max-w-xl flex-col gap-4">
  <Field>
    <FieldLabel>Search your address</FieldLabel>
    <PlacesAutocomplete
      apiKey={publicEnv.GOOGLE_MAPS_API_KEY}
      fetchFields={['formattedAddress', 'addressComponents']}
      options={{ placeholder: 'Start typing your address' }}
      onPlaceSelect={fill}
    />
  </Field>
  <Field>
    <FieldLabel>Street</FieldLabel>
    <Input bind:value={address.street} />
  </Field>
  <div class="grid grid-cols-2 gap-4">
    <Field>
      <FieldLabel>City</FieldLabel>
      <Input bind:value={address.city} />
    </Field>
    <Field>
      <FieldLabel>State / region</FieldLabel>
      <Input bind:value={address.region} />
    </Field>
    <Field>
      <FieldLabel>Postcode</FieldLabel>
      <Input bind:value={address.postcode} />
    </Field>
    <Field>
      <FieldLabel>Country</FieldLabel>
      <Input bind:value={address.country} />
    </Field>
  </div>
</div>
