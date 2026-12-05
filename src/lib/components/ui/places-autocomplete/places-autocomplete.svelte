<script lang="ts">
  import { PlaceAutocomplete } from 'places-autocomplete-svelte';
  import { hasGMapsContext } from 'places-autocomplete-svelte/gmaps';
  import type {
    ComponentOptions,
    PlaceResult,
    RequestParams
  } from 'places-autocomplete-svelte/interfaces';
  import { cn } from '#lib/utils.js';

  interface Props {
    /** Google Maps API key. Optional when the loader is initialised by a parent (see `places-autocomplete-svelte/gmaps`). */
    apiKey?: string;
    class?: string;
    /** Place Data Fields requested on selection. Affects Google billing. */
    fetchFields?: string[];
    /** UI and behaviour options. `options.classes` is merged over the built-in Tailwind classes. */
    options?: ComponentOptions;
    onError?: (error: string) => void;
    onPlaceSelect: (place: PlaceResult) => void;
    /** Autocomplete request parameters: language, region, includedRegionCodes, origin... */
    requestParams?: RequestParams;
    /** Instance of the underlying component, exposing clear(), focus(), setRequestParams()... */
    ref?: PlaceAutocomplete | undefined;
  }

  let {
    apiKey,
    class: className,
    fetchFields,
    onError = () => {},
    onPlaceSelect,
    options,
    ref = $bindable(),
    requestParams
  }: Props = $props();

  const kbd =
    'inline-flex h-5 min-w-5 items-center justify-center rounded border bg-muted px-1 font-sans text-[10px] text-muted-foreground transition-colors';

  const defaultClasses = {
    section: 'w-full',
    container: 'relative w-full',
    label: 'mb-1.5 block text-sm font-medium text-foreground',
    icon_container:
      'pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center ps-3 text-muted-foreground [&_svg]:size-4',
    input:
      'h-8.5 w-full rounded-lg border border-input bg-background ps-9 pe-24 text-base text-foreground shadow-xs/5 outline-none transition-shadow placeholder:text-muted-foreground/72 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/24 sm:h-7.5 sm:text-sm dark:bg-input/32',
    kbd_container: 'absolute end-1.5 top-1.5 flex gap-1',
    kbd_escape: cn(kbd, 'px-1.5'),
    kbd_up: kbd,
    kbd_down: kbd,
    kbd_active: 'bg-primary text-primary-foreground',
    ul: 'absolute z-50 mt-1 max-h-72 w-full overflow-auto rounded-lg border bg-popover not-dark:bg-clip-padding p-1 text-popover-foreground shadow-lg/5',
    li: 'rounded-sm',
    li_current: 'bg-accent text-accent-foreground',
    li_button:
      'flex w-full cursor-default items-center justify-between gap-3 px-2 py-1.5 text-start',
    li_button_current: '',
    li_div_container: 'min-w-0 flex-1',
    li_div_one: 'flex min-w-0 items-center gap-3',
    li_div_p_container: 'min-w-0 flex-1',
    li_div_one_p: 'truncate text-sm',
    li_div_one_p_secondaryText: 'truncate text-xs text-muted-foreground',
    li_div_two: 'flex shrink-0 flex-col items-end',
    li_div_two_p: 'text-xs text-muted-foreground',
    li_div_two_p_place_type: 'flex items-center gap-1 text-muted-foreground',
    li_div_two_p_place_type_icon: 'size-4 [&_svg]:size-4',
    li_div_two_p_place_type_label: 'text-xs font-medium',
    highlight: 'font-semibold text-foreground'
  };

  // Without a key (and without a parent-initialised loader) Google cannot load.
  // svelte-ignore state_referenced_locally
  const hasLoaderContext = hasGMapsContext();
  const missingKey = $derived(!apiKey && !hasLoaderContext);

  // Google can reject a key that is set (referrer restriction, API not enabled, billing).
  // The inner component only reports that through `onError`, so keep it and show it inline.
  let loadError = $state<string | null>(null);

  function handleError(message: string) {
    loadError = message;
    onError(message);
  }

  const mergedOptions = $derived<ComponentOptions>({
    ...options,
    classes: { ...defaultClasses, ...options?.classes }
  });
</script>

<div class={cn('w-full max-w-xl', className)} data-slot="places-autocomplete">
  {#if missingKey}
    <div class="flex flex-col gap-1.5">
      <input
        class="h-8.5 w-full rounded-lg border border-input bg-background px-3 text-base opacity-64 sm:h-7.5 sm:text-sm"
        disabled
        placeholder={options?.placeholder ?? 'Start typing an address'}
      />
      <p class="text-xs text-destructive-foreground" role="alert">
        Google Maps API key is missing. Set <code>GOOGLE_MAPS_API_KEY</code> in your environment, or
        pass <code>apiKey</code>.
      </p>
    </div>
  {:else}
    <PlaceAutocomplete
      bind:this={ref}
      PUBLIC_GOOGLE_MAPS_API_KEY={apiKey}
      {fetchFields}
      onError={handleError}
      onResponse={(place) => {
        loadError = null;
        onPlaceSelect(place);
      }}
      options={mergedOptions}
      {requestParams}
    />
    {#if loadError}
      <p class="mt-1.5 text-xs text-destructive-foreground" role="alert">
        Address search is unavailable right now. Check that the Google Maps API key is valid, allows
        this site, and has the Places API (New) enabled.
      </p>
    {/if}
  {/if}
</div>
