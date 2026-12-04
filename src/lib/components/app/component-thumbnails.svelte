<script lang="ts">
  import ArrowUp from '@lucide/svelte/icons/arrow-up';
  import Bold from '@lucide/svelte/icons/bold';
  import Calendar from '@lucide/svelte/icons/calendar';
  import Check from '@lucide/svelte/icons/check';
  import ChevronDown from '@lucide/svelte/icons/chevron-down';
  import ChevronLeft from '@lucide/svelte/icons/chevron-left';
  import ChevronRight from '@lucide/svelte/icons/chevron-right';
  import CircleAlert from '@lucide/svelte/icons/circle-alert';
  import Ellipsis from '@lucide/svelte/icons/ellipsis';
  import FileIcon from '@lucide/svelte/icons/file';
  import GripVertical from '@lucide/svelte/icons/grip-vertical';
  import ImageIcon from '@lucide/svelte/icons/image';
  import Info from '@lucide/svelte/icons/info';
  import Italic from '@lucide/svelte/icons/italic';
  import ListIcon from '@lucide/svelte/icons/list';
  import MapPin from '@lucide/svelte/icons/map-pin';
  import Minus from '@lucide/svelte/icons/minus';
  import Pipette from '@lucide/svelte/icons/pipette';
  import Plus from '@lucide/svelte/icons/plus';
  import Search from '@lucide/svelte/icons/search';
  import Star from '@lucide/svelte/icons/star';
  import TextCursor from '@lucide/svelte/icons/text-cursor';
  import Underline from '@lucide/svelte/icons/underline';
  import Upload from '@lucide/svelte/icons/upload';
  import UserRound from '@lucide/svelte/icons/user-round';
  import X from '@lucide/svelte/icons/x';
  import { type Component } from 'svelte';
  import { cn } from '#lib/utils.js';

  interface Props {
    slug: string;
  }

  let { slug }: Props = $props();

  // ── Helper class generators ─────────────────────────────────────────────────

  function cardCls(cls?: string, withGradient = true) {
    return cn(
      'relative flex w-full max-w-72 flex-col rounded-2xl border not-dark:bg-clip-padding text-card-foreground shadow-md/5 before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:shadow-[0_-1px_--theme(--color-white/6%),0_1px_--theme(--color-black/6%)]',
      withGradient
        ? 'bg-linear-to-b from-[color-mix(in_srgb,var(--card)_96%,var(--color-white))] to-[color-mix(in_srgb,var(--card)_99%,var(--color-black))] dark:to-[color-mix(in_srgb,var(--card)_98%,var(--color-white))]'
        : 'bg-card/99 dark:bg-card',
      cls
    );
  }

  function cpCls(cls?: string) {
    return cn('flex-1 p-6', cls);
  }
</script>

<!-- ── Primitive snippets ──────────────────────────────────────────────────── -->

{#snippet iconSnip(IconComp: Component, cls?: string)}
  <IconComp class={cn('size-4 text-muted-foreground/88', cls)} />
{/snippet}

{#snippet textSnip(cls?: string, variant: 'main' | 'secondary' = 'main')}
  <div
    class={cn(
      'h-1.5 rounded-full',
      variant === 'main' ? 'bg-muted-foreground/40' : 'bg-muted-foreground/20',
      cls
    )}
  ></div>
{/snippet}

{#snippet btnSnip(variant: 'primary' | 'secondary' = 'secondary', cls?: string)}
  <div
    class={cn(
      variant === 'primary' ? 'h-4' : 'h-1.5',
      'w-7 rounded-sm',
      variant === 'primary'
        ? 'bg-linear-to-b from-(--btn-from) to-(--btn-to)'
        : 'bg-muted-foreground/20',
      cls
    )}
  ></div>
{/snippet}

{#snippet checkboxItem(checked = false, cls?: string)}
  <div class={cn('flex items-center gap-2', cls)}>
    <div
      class={cn(
        'size-4 shrink-0 rounded',
        checked ? 'bg-linear-to-b from-(--btn-from) to-(--btn-to)' : 'bg-muted-foreground/20'
      )}
    ></div>
    {@render textSnip('w-full', 'secondary')}
  </div>
{/snippet}

{#snippet radioItem(checked = false, cls?: string)}
  <div class={cn('flex items-center gap-2', cls)}>
    <div
      class={cn(
        'size-4 shrink-0 rounded-full',
        checked ? 'bg-linear-to-b from-(--btn-from) to-(--btn-to)' : 'bg-muted-foreground/20'
      )}
    ></div>
    {@render textSnip('w-full', 'secondary')}
  </div>
{/snippet}

{#snippet formField(labelWidth = 'w-16', showError = false)}
  <div class="flex flex-col gap-2">
    {@render textSnip(labelWidth)}
    <div class={cardCls('[--radius-2xl:10px]', false)}>
      <div class={cpCls('py-3.5')}></div>
    </div>
    {#if showError}
      {@render textSnip('w-[80%]', 'secondary')}
    {/if}
  </div>
{/snippet}

{#snippet tableRow(showCheckbox = true)}
  <div class="flex items-center gap-2 p-3">
    {#if showCheckbox}
      {@render textSnip('size-2.5 rounded-xs')}
    {/if}
    {@render textSnip('flex-1')}
    {@render textSnip('flex-1', 'secondary')}
    {@render textSnip('flex-1', 'secondary')}
    {@render textSnip('flex-1', 'secondary')}
    {@render textSnip('flex-1', 'secondary')}
  </div>
{/snippet}

{#snippet commandItem()}
  <div class="flex items-center justify-between gap-2">
    {@render textSnip('w-[65%]', 'secondary')}
    {@render textSnip('w-4', 'secondary')}
  </div>
{/snippet}

<!-- ── Thumbnail gallery ───────────────────────────────────────────────────── -->

{#if slug === 'accordion'}
  <div class={cardCls('max-w-50')}>
    <div class={cpCls('divide-y divide-border p-0')}>
      <div class="p-3">
        <div class="flex items-center gap-2">
          {@render iconSnip(ChevronDown)}
          {@render textSnip('w-[60%]')}
        </div>
      </div>
      <div class="p-3">
        <div class="flex items-center gap-2">
          {@render iconSnip(ChevronDown, 'rotate-180')}
          <div class="flex flex-1 flex-col gap-2">
            {@render textSnip('w-[50%]')}
            {@render textSnip('w-[90%]', 'secondary')}
          </div>
        </div>
      </div>
      <div class="p-3">
        <div class="flex items-center gap-2">
          {@render iconSnip(ChevronDown)}
          {@render textSnip('w-[60%]')}
        </div>
      </div>
    </div>
  </div>
{:else if slug === 'alert'}
  <div class={cardCls()}>
    <div class={cpCls('flex items-center gap-2 p-3')}>
      {@render iconSnip(CircleAlert)}
      {@render textSnip('w-[70%]', 'secondary')}
    </div>
  </div>
{:else if slug === 'alert-dialog'}
  <div class={cardCls('max-w-50')}>
    <div class={cpCls('flex flex-col gap-5 p-4')}>
      <div class="flex flex-col gap-2">
        {@render textSnip('w-[50%]')}
        {@render textSnip('w-[90%]', 'secondary')}
      </div>
      <div class="flex items-center justify-end gap-2">
        {@render btnSnip('secondary')}
        {@render btnSnip('primary')}
      </div>
    </div>
  </div>
{:else if slug === 'aspect-ratio'}
  <div class={cardCls('w-full [--radius-2xl:12px]')}>
    <div class="aspect-video flex items-center justify-center">
      {@render iconSnip(ImageIcon, 'size-8 text-muted-foreground/25')}
    </div>
  </div>
{:else if slug === 'autocomplete'}
  <div class="flex max-w-50 flex-1 flex-col gap-2">
    <div class={cardCls('[--radius-2xl:12px]', false)}>
      <div class={cpCls('flex items-center gap-2 px-4 py-2')}>
        {@render textSnip('w-[40%]')}
        {@render iconSnip(TextCursor)}
      </div>
    </div>
    <div class={cardCls('[--radius-2xl:10px]')}>
      <div class={cpCls('flex flex-col gap-4 p-4')}>
        {@render textSnip(undefined, 'secondary')}
        {@render textSnip(undefined, 'secondary')}
        {@render textSnip(undefined, 'secondary')}
      </div>
    </div>
  </div>
{:else if slug === 'avatar'}
  <div class={cardCls('size-12 [--radius-2xl:9999px]')}>
    <div class={cpCls('flex items-center justify-center p-0')}>
      <div class="flex size-full items-center justify-center rounded-full">
        {@render iconSnip(UserRound)}
      </div>
    </div>
  </div>
{:else if slug === 'badge'}
  <div class={cardCls('max-w-24 [--radius-2xl:9999px]')}>
    <div class={cpCls('flex items-center gap-2 px-2.5 py-2')}>
      <div class="size-2 rounded-full bg-muted-foreground/88"></div>
      {@render textSnip('flex-1')}
    </div>
  </div>
{:else if slug === 'breadcrumb'}
  <div class={cardCls()}>
    <div class={cpCls('flex items-center gap-1 p-3')}>
      {@render textSnip('flex-1')}
      {@render iconSnip(ChevronRight)}
      {@render textSnip('flex-1', 'secondary')}
      {@render iconSnip(ChevronRight)}
      {@render textSnip('flex-1', 'secondary')}
    </div>
  </div>
{:else if slug === 'button'}
  <div
    class={cardCls(
      'max-w-24 border-none bg-linear-to-b from-(--btn-from) to-(--btn-to) [--radius-2xl:14px]',
      false
    )}
  >
    <div class={cpCls('px-6 py-4')}>
      {@render textSnip('bg-primary-foreground/40')}
    </div>
  </div>
{:else if slug === 'calendar'}
  <div class={cardCls('max-w-36 [--radius-2xl:14px]')}>
    <div class={cpCls('flex flex-col gap-4 p-4')}>
      <div class="flex items-center gap-2">
        {@render iconSnip(ChevronLeft)}
        {@render textSnip('w-[60%]', 'secondary')}
        {@render iconSnip(ChevronRight)}
      </div>
      <div class="flex items-center gap-2">
        {@render textSnip('flex-1', 'secondary')}
        {@render textSnip('flex-1', 'secondary')}
        {@render textSnip('flex-1')}
        {@render textSnip('flex-1 bg-transparent')}
        {@render textSnip('flex-1')}
      </div>
      <div class="flex items-center gap-2">
        {@render textSnip('flex-1')}
        {@render textSnip('flex-1 bg-transparent')}
        {@render textSnip('flex-1')}
        {@render textSnip('flex-1')}
        {@render textSnip('flex-1')}
      </div>
      <div class="flex items-center gap-2">
        {@render textSnip('flex-1 bg-transparent')}
        {@render textSnip('flex-1')}
        <div class="h-1.5 flex-1 rounded-full bg-primary"></div>
        {@render textSnip('flex-1')}
        {@render textSnip('flex-1 bg-transparent')}
      </div>
      <div class="flex items-center gap-2">
        {@render textSnip('flex-1')}
        {@render textSnip('flex-1')}
        {@render textSnip('flex-1 bg-transparent')}
        {@render textSnip('flex-1', 'secondary')}
        {@render textSnip('flex-1', 'secondary')}
      </div>
    </div>
  </div>
{:else if slug === 'card'}
  <div class={cardCls('max-w-36 [--radius-2xl:14px]')}>
    <div class={cpCls('flex flex-col gap-4 p-4')}>
      <div class="flex flex-col gap-2">
        {@render textSnip('w-[60%]')}
        {@render textSnip('w-[90%]', 'secondary')}
      </div>
      <div class="flex flex-col gap-2">
        <div class="h-4 rounded-sm bg-muted-foreground/8"></div>
        <div class="h-4 rounded-sm bg-muted-foreground/8"></div>
        {@render btnSnip('primary', 'w-full rounded-sm')}
      </div>
    </div>
  </div>
{:else if slug === 'carousel'}
  <div class={cardCls('max-w-50')}>
    <div class={cpCls('flex items-center gap-2 p-3')}>
      {@render iconSnip(ChevronLeft)}
      <div class="flex flex-1 items-center gap-1.5">
        <div class="h-10 w-full rounded-sm bg-muted-foreground/20"></div>
        <div class="h-10 w-1/3 shrink-0 rounded-sm bg-muted-foreground/8"></div>
      </div>
      {@render iconSnip(ChevronRight)}
    </div>
  </div>
{:else if slug === 'chart'}
  <div class={cardCls('max-w-36 [--radius-2xl:14px]')}>
    <div class={cpCls('flex items-end gap-2 p-4')}>
      <div class="h-6 w-full rounded-sm bg-muted-foreground/20"></div>
      <div class="h-10 w-full rounded-sm bg-muted-foreground/20"></div>
      <div class="h-16 w-full rounded-sm bg-linear-to-b from-(--btn-from) to-(--btn-to)"></div>
      <div class="h-8 w-full rounded-sm bg-muted-foreground/20"></div>
      <div class="h-12 w-full rounded-sm bg-muted-foreground/20"></div>
    </div>
  </div>
{:else if slug === 'checkbox'}
  <div class="flex max-w-28 flex-1 flex-col gap-3">
    {@render checkboxItem()}
    {@render checkboxItem(true)}
  </div>
{:else if slug === 'checkbox-group'}
  <div class="flex max-w-28 flex-1 flex-col gap-3">
    {@render checkboxItem(true)}
    {@render checkboxItem(false, 'ps-4')}
    {@render checkboxItem(true, 'ps-4')}
    {@render checkboxItem()}
  </div>
{:else if slug === 'collapsible'}
  <div class={cardCls()}>
    <div class={cpCls('divide-y divide-border p-0')}>
      <div class="flex items-center justify-between px-4 py-3">
        {@render textSnip('w-[60%]')}
        {@render iconSnip(ChevronDown)}
      </div>
      <div class="flex flex-col gap-2 p-4">
        {@render textSnip('w-[80%]', 'secondary')}
        {@render textSnip('w-[70%]', 'secondary')}
      </div>
    </div>
  </div>
{:else if slug === 'colorpicker'}
  <div class={cardCls('[--radius-2xl:14px]', false)}>
    <div class={cpCls('flex items-center gap-3 px-4 py-3.5')}>
      <div
        class="size-7 shrink-0 rounded-md ring-1 ring-inset ring-black/10 dark:ring-white/10"
        style="background: conic-gradient(from 90deg, oklch(0.7 0.24 0), oklch(0.7 0.24 60), oklch(0.7 0.24 120), oklch(0.7 0.24 180), oklch(0.7 0.24 240), oklch(0.7 0.24 300), oklch(0.7 0.24 360))"
      ></div>
      {@render textSnip('flex-1')}
      {@render iconSnip(Pipette)}
    </div>
  </div>
{:else if slug === 'combobox'}
  <div class={cardCls('[--radius-2xl:14px]', false)}>
    <div class={cpCls('flex items-center gap-2 px-3 py-[calc(--spacing(2.5)-1px)]')}>
      <div class="flex h-5 items-center gap-1 rounded-sm bg-muted-foreground/8 py-0.5 ps-2 pe-1">
        {@render textSnip('w-6')}
        {@render iconSnip(X)}
      </div>
      <div class="flex h-5 items-center gap-1 rounded-sm bg-muted-foreground/8 py-0.5 ps-2 pe-1">
        {@render textSnip('w-6')}
        {@render iconSnip(X)}
      </div>
    </div>
  </div>
{:else if slug === 'command'}
  <div class={cardCls('max-w-50')}>
    <div class={cpCls('divide-y divide-border p-0')}>
      <div class="flex items-center gap-2 px-4 py-3">
        {@render iconSnip(Search)}
        {@render textSnip('w-[40%]')}
      </div>
      <div class="flex flex-col gap-4 p-4">
        {@render commandItem()}
        {@render commandItem()}
        {@render commandItem()}
      </div>
    </div>
  </div>
{:else if slug === 'cropper'}
  <div class="flex max-w-50 flex-1 flex-col items-center gap-4">
    <div class="relative flex w-full items-center justify-center p-5">
      <div
        class="absolute inset-0 rounded-lg border-2 border-dashed border-muted-foreground/25"
      ></div>
      <div class={cardCls('w-24 [--radius-2xl:12px]')}>
        <div class={cpCls('flex items-center justify-center p-5')}>
          {@render iconSnip(ImageIcon, 'size-6 text-muted-foreground/30')}
        </div>
      </div>
    </div>
    <div class="flex w-[60%] items-center">
      <div class="h-px flex-1 bg-muted-foreground/20"></div>
      <div
        class="size-4 shrink-0 rounded-full bg-linear-to-b from-card to-card/90 shadow-xs dark:from-background/90 dark:to-background border border-border"
      ></div>
      <div class="h-px flex-1 bg-muted-foreground/20"></div>
    </div>
  </div>
{:else if slug === 'date-picker'}
  <div class={cardCls('[--radius-2xl:14px]', false)}>
    <div class={cpCls('flex items-center gap-2 p-3')}>
      {@render iconSnip(Calendar)}
      {@render textSnip('w-[60%]')}
    </div>
  </div>
{:else if slug === 'dialog'}
  <div class={cardCls('max-w-36 [--radius-2xl:14px]')}>
    <div class={cpCls('flex flex-col gap-4 p-4')}>
      <div class="flex flex-col gap-2">
        {@render textSnip('w-[60%]')}
      </div>
      <div class="flex flex-col gap-2">
        <div class="h-4 rounded-sm bg-muted-foreground/8"></div>
        <div class="h-4 rounded-sm bg-muted-foreground/8"></div>
      </div>
      <div class="flex items-center justify-end gap-2">
        {@render btnSnip('secondary')}
        {@render btnSnip('primary')}
      </div>
    </div>
  </div>
{:else if slug === 'drawer'}
  <div class="flex h-full w-full flex-1 flex-col justify-end gap-2">
    <div class="flex-1 rounded-xl border border-input border-dashed"></div>
    <div class={cardCls('max-w-none shrink-0 [--radius-2xl:14px]')}>
      <div class={cpCls('pt-1 pb-12')}>
        <div class="flex justify-center py-2">
          <div class="h-1 w-12 rounded-full bg-muted-foreground/30"></div>
        </div>
      </div>
    </div>
  </div>
{:else if slug === 'empty'}
  <div class={cardCls('border-input border-dashed bg-none shadow-none before:hidden')}>
    <div class={cpCls('flex flex-col items-center gap-2')}>
      <div class="size-8 rounded-full bg-muted-foreground/20"></div>
      {@render textSnip('w-[60%]')}
      {@render textSnip('w-[80%]', 'secondary')}
    </div>
  </div>
{:else if slug === 'field'}
  <div class="flex max-w-50 flex-1 flex-col gap-3">
    {@render formField('w-16', true)}
  </div>
{:else if slug === 'fieldset'}
  <div class="flex max-w-50 flex-1 flex-col gap-4">
    {@render formField()}
    {@render formField()}
  </div>
{:else if slug === 'file-upload'}
  <div class="flex max-w-50 flex-1 flex-col gap-2">
    <div
      class="flex flex-col items-center gap-2 rounded-xl border-2 border-dashed border-muted-foreground/25 px-4 py-5"
    >
      {@render iconSnip(Upload, 'size-5')}
      {@render textSnip('w-[60%]')}
      {@render textSnip('w-[40%]', 'secondary')}
    </div>
    <div class={cardCls('[--radius-2xl:10px]')}>
      <div class={cpCls('flex items-center gap-2 p-2')}>
        {@render iconSnip(FileIcon)}
        {@render textSnip('w-[50%]')}
      </div>
    </div>
  </div>
{:else if slug === 'form'}
  <div class="flex max-w-50 flex-1 flex-col gap-4">
    {@render formField()}
    <div
      class={cardCls(
        'border-none bg-linear-to-b from-(--btn-from) to-(--btn-to) [--radius-2xl:10px]',
        false
      )}
    >
      <div class={cpCls('py-3.5')}></div>
    </div>
  </div>
{:else if slug === 'frame'}
  <div class="flex-1 rounded-[calc(var(--radius-2xl)+2px)] bg-muted/72 p-1">
    <div class="flex flex-col gap-2 p-4">
      {@render textSnip('w-[70%]')}
    </div>
    <div class={cardCls('max-w-none')}>
      <div class={cpCls('p-5')}>
        <div class="flex flex-col gap-2">
          {@render textSnip('w-[70%]')}
          {@render textSnip('w-[90%]', 'secondary')}
        </div>
      </div>
    </div>
  </div>
{:else if slug === 'group'}
  <div class={cardCls('max-w-48 flex-row divide-x [--radius-2xl:14px]')}>
    <div class={cpCls('px-6 py-4')}>
      {@render textSnip()}
    </div>
    <div class={cpCls('px-6 py-4')}>
      {@render textSnip()}
    </div>
  </div>
{:else if slug === 'input'}
  <div class={cardCls('[--radius-2xl:14px]', false)}>
    <div class={cpCls('px-6 py-4')}>
      {@render textSnip('w-[60%]')}
    </div>
  </div>
{:else if slug === 'otp-field'}
  <div class="flex max-w-50 flex-1 items-center gap-2">
    <div class={cardCls('size-10 [--radius-2xl:12px]', false)}>
      <div class={cpCls('flex items-center justify-center p-0')}>
        {@render textSnip('size-1.5')}
      </div>
    </div>
    <div class={cardCls('size-10 [--radius-2xl:12px]', false)}>
      <div class={cpCls('flex items-center justify-center p-0')}>
        {@render textSnip('size-1.5')}
      </div>
    </div>
    <div class={cardCls('size-10 [--radius-2xl:12px]', false)}>
      <div class={cpCls('flex items-center justify-center p-0')}>
        {@render textSnip('size-1.5')}
      </div>
    </div>
    <div class={cardCls('size-10 [--radius-2xl:12px]', false)}>
      <div class={cpCls('flex items-center justify-center p-0')}>
        {@render iconSnip(TextCursor)}
      </div>
    </div>
  </div>
{:else if slug === 'input-group'}
  <div class={cardCls('[--radius-2xl:14px]', false)}>
    <div class={cpCls('flex gap-2 p-0')}>
      <div class="flex flex-1 items-center gap-2 py-2.5 ps-4">
        {@render iconSnip(Search)}
        {@render textSnip('w-[60%]')}
      </div>
      <div class="flex items-center py-2.5 pe-4">
        <div class="size-4 shrink-0 rounded bg-muted-foreground/20"></div>
      </div>
    </div>
  </div>
{:else if slug === 'kbd'}
  <div class="flex items-center justify-center gap-2">
    <div class={cardCls('size-10 [--radius-2xl:10px]')}>
      <div
        class={cpCls('flex items-center justify-center p-0 text-muted-foreground/88 leading-none')}
      >
        ⌘
      </div>
    </div>
    <div class={cardCls('size-10 [--radius-2xl:10px]')}>
      <div
        class={cpCls('flex items-center justify-center p-0 text-muted-foreground/88 leading-none')}
      >
        K
      </div>
    </div>
  </div>
{:else if slug === 'label'}
  <div class="flex max-w-50 flex-1 flex-col gap-3">
    <div class="h-1.5 w-16 rounded-full bg-primary"></div>
    <div class={cardCls('[--radius-2xl:10px]', false)}>
      <div class={cpCls('py-3.5')}></div>
    </div>
  </div>
{:else if slug === 'link-preview'}
  <div class="flex max-w-50 flex-1 flex-col items-start gap-2">
    <div class="border-b border-primary pb-0.5">
      <div class="h-1.5 w-14 rounded-full bg-primary/70"></div>
    </div>
    <div class={cardCls('[--radius-2xl:10px]')}>
      <div class={cpCls('flex gap-3 p-3')}>
        <div
          class="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted-foreground/10"
        >
          {@render iconSnip(ImageIcon, 'text-muted-foreground/25')}
        </div>
        <div class="flex flex-1 flex-col gap-2">
          {@render textSnip('w-[70%]')}
          {@render textSnip(undefined, 'secondary')}
          {@render textSnip('w-[60%]', 'secondary')}
        </div>
      </div>
    </div>
  </div>
{:else if slug === 'context-menu'}
  <div class="flex max-w-50 flex-1 flex-col">
    <div
      class={cardCls(
        'border-input border-dashed bg-none shadow-none [--radius-2xl:10px] before:hidden'
      )}
    >
      <div class={cpCls('min-h-20')}></div>
    </div>
    <div class={cardCls('ms-auto -mt-3 w-fit [--radius-2xl:10px]')}>
      <div class={cpCls('flex flex-col gap-3 p-3')}>
        {@render textSnip('w-16', 'secondary')}
        {@render textSnip('w-16', 'secondary')}
        {@render textSnip('w-16', 'secondary')}
      </div>
    </div>
  </div>
{:else if slug === 'map'}
  <div class={cardCls('overflow-hidden [--radius-2xl:14px]', false)}>
    <div class="relative h-28 w-full shrink-0 grow-0 overflow-hidden bg-muted-foreground/6">
      <svg
        viewBox="0 0 320 128"
        preserveAspectRatio="xMidYMid slice"
        class="absolute inset-0 h-full w-full"
      >
        <!-- park -->
        <path
          d="M-10,18 C42,-8 76,12 58,50 C42,82 -8,72 -14,44 Z"
          class="fill-muted-foreground/10"
        />
        <!-- river -->
        <path
          d="M-10,8 C36,26 18,52 66,64 C124,78 116,44 172,40 C226,36 232,72 288,78 C308,80 320,88 330,94"
          class="stroke-muted-foreground/14"
          stroke-width="13"
          stroke-linecap="round"
          fill="none"
        />
        <path
          d="M-10,8 C36,26 18,52 66,64 C124,78 116,44 172,40 C226,36 232,72 288,78 C308,80 320,88 330,94"
          class="stroke-muted-foreground/26"
          stroke-width="3"
          stroke-linecap="round"
          fill="none"
        />
        <!-- city blocks -->
        <rect
          x="96"
          y="6"
          width="46"
          height="30"
          rx="3"
          transform="rotate(-8 119 21)"
          class="fill-muted-foreground/16"
        />
        <rect
          x="18"
          y="80"
          width="42"
          height="32"
          rx="3"
          transform="rotate(-3 39 96)"
          class="fill-muted-foreground/16"
        />
        <!-- relief / elevation contours -->
        <path
          d="M215,70 C240,55 275,58 292,80 C305,98 285,118 255,115 C225,112 205,95 215,70 Z"
          class="stroke-muted-foreground/12"
          stroke-width="1.3"
          fill="none"
        />
        <path
          d="M228,72 C246,62 270,64 282,80 C291,93 278,106 258,104 C238,102 224,90 228,72 Z"
          class="stroke-muted-foreground/17"
          stroke-width="1.3"
          fill="none"
        />
        <path
          d="M240,76 C250,70 264,72 270,82 C275,90 267,98 256,97 C246,96 237,86 240,76 Z"
          class="stroke-muted-foreground/22"
          stroke-width="1.3"
          fill="none"
        />
        <!-- avenues -->
        <path
          d="M-10,54 C60,44 112,62 172,52 C224,44 272,56 330,50"
          class="stroke-muted-foreground/30"
          stroke-width="3"
          stroke-linecap="round"
          fill="none"
        />
        <path
          d="M146,-10 C132,32 152,66 128,138"
          class="stroke-muted-foreground/30"
          stroke-width="3"
          stroke-linecap="round"
          fill="none"
        />
        <!-- streets -->
        <path d="M-10,96 L330,84" class="stroke-muted-foreground/18" stroke-width="1.5" />
        <path d="M78,-10 L100,138" class="stroke-muted-foreground/18" stroke-width="1.5" />
        <path d="M242,-10 L222,138" class="stroke-muted-foreground/18" stroke-width="1.5" />
        <path d="M-10,10 L330,112" class="stroke-muted-foreground/12" stroke-width="1.5" />
      </svg>
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="relative flex flex-col items-center">
          <div class="absolute bottom-0.5 h-1.5 w-4 rounded-full bg-foreground/25 blur-[2px]"></div>
          {@render iconSnip(
            MapPin,
            'relative size-9 fill-current text-foreground/55 stroke-foreground/20 drop-shadow-sm'
          )}
        </div>
      </div>
    </div>
  </div>
{:else if slug === 'menu'}
  <div class="flex max-w-50 flex-1 flex-col items-end gap-2">
    <div class={cardCls('w-fit [--radius-2xl:12px]')}>
      <div class={cpCls('flex items-center gap-2 p-2')}>
        {@render iconSnip(Ellipsis)}
      </div>
    </div>
    <div class={cardCls('[--radius-2xl:10px]')}>
      <div class={cpCls('flex flex-col gap-4 p-4')}>
        <div class="me-6">
          {@render textSnip('w-full', 'secondary')}
        </div>
        <div class="flex items-center gap-4">
          <div class="flex-1">
            {@render textSnip(undefined, 'secondary')}
          </div>
          {@render iconSnip(ChevronRight, '-m-1')}
        </div>
        <div class="me-6">
          {@render textSnip('w-full', 'secondary')}
        </div>
      </div>
    </div>
  </div>
{:else if slug === 'meter'}
  <div class="flex max-w-50 flex-1 flex-col gap-2">
    <div class="flex items-center justify-between">
      {@render textSnip('w-[50%]')}
      {@render textSnip('w-8')}
    </div>
    <div class="h-2 w-full rounded-full bg-muted-foreground/20">
      <div class="h-2 w-[65%] rounded-s-full bg-linear-to-b from-(--btn-from) to-(--btn-to)"></div>
    </div>
  </div>
{:else if slug === 'number-field'}
  <div class={cardCls('[--radius-2xl:14px]')}>
    <div class={cpCls('flex items-center gap-2 px-4 py-2.5')}>
      {@render iconSnip(Minus, 'shrink-0')}
      <div class="flex flex-1 justify-center">
        {@render textSnip('w-12')}
      </div>
      {@render iconSnip(Plus, 'shrink-0')}
    </div>
  </div>
{:else if slug === 'pagination'}
  <div class="flex flex-1 items-center gap-4">
    <div class={cardCls('w-fit [--radius-2xl:12px]')}>
      <div class={cpCls('flex items-center gap-2 p-2')}>
        {@render iconSnip(ChevronLeft)}
      </div>
    </div>
    <div class="flex flex-1 gap-2">
      {@render textSnip('flex-1', 'secondary')}
      {@render textSnip('flex-1', 'secondary')}
      {@render textSnip('flex-1', 'secondary')}
    </div>
    <div class={cardCls('w-fit [--radius-2xl:12px]')}>
      <div class={cpCls('flex items-center gap-2 p-2')}>
        {@render iconSnip(ChevronRight)}
      </div>
    </div>
  </div>
{:else if slug === 'places-autocomplete'}
  <div class="flex max-w-50 flex-1 flex-col gap-2">
    <div class={cardCls('[--radius-2xl:12px]', false)}>
      <div class={cpCls('flex items-center gap-2 px-4 py-2')}>
        {@render iconSnip(MapPin)}
        {@render textSnip('w-[55%]')}
      </div>
    </div>
    <div class={cardCls('[--radius-2xl:10px]')}>
      <div class={cpCls('flex flex-col gap-3 p-3')}>
        <div class="flex items-start gap-2">
          {@render iconSnip(MapPin, 'mt-0.5 shrink-0')}
          <div class="flex flex-1 flex-col gap-1.5">
            {@render textSnip('w-[70%]')}
            {@render textSnip('w-[50%]', 'secondary')}
          </div>
        </div>
        <div class="flex items-start gap-2">
          {@render iconSnip(MapPin, 'mt-0.5 shrink-0')}
          <div class="flex flex-1 flex-col gap-1.5">
            {@render textSnip('w-[60%]')}
            {@render textSnip('w-[45%]', 'secondary')}
          </div>
        </div>
      </div>
    </div>
  </div>
{:else if slug === 'popover'}
  <div class="flex max-w-50 flex-1 flex-col items-center gap-2">
    <div class={cardCls('w-fit [--radius-2xl:12px]')}>
      <div class={cpCls('flex items-center gap-2 px-4 py-3')}>
        {@render textSnip('w-12')}
      </div>
    </div>
    <div class={cardCls('[--radius-2xl:10px]')}>
      <div class={cpCls('flex flex-col gap-3 p-4')}>
        {@render textSnip('w-[70%]')}
        <div class="flex flex-col gap-1.5">
          {@render textSnip('w-[80%]', 'secondary')}
          {@render textSnip('w-[60%]', 'secondary')}
        </div>
      </div>
    </div>
  </div>
{:else if slug === 'preview-card'}
  <div class={cardCls('max-w-50')}>
    <div class={cpCls('flex items-center gap-3 p-4')}>
      <div class="size-9 shrink-0 rounded-full bg-muted-foreground/20"></div>
      <div class="flex flex-1 flex-col gap-2">
        {@render textSnip('w-[70%]')}
        {@render textSnip(undefined, 'secondary')}
        {@render textSnip('w-[90%]', 'secondary')}
      </div>
    </div>
  </div>
{:else if slug === 'progress'}
  <div class="flex max-w-50 flex-1 flex-col gap-2">
    <div class="h-2 w-full rounded-full bg-muted-foreground/20">
      <div class="h-2 w-[45%] rounded-s-full bg-linear-to-b from-(--btn-from) to-(--btn-to)"></div>
    </div>
  </div>
{:else if slug === 'radio-group'}
  <div class="flex max-w-28 flex-1 flex-col gap-3">
    {@render radioItem()}
    {@render radioItem(true)}
  </div>
{:else if slug === 'rich-editor'}
  <div class={cardCls('max-w-50 [--radius-2xl:14px]')}>
    <div class={cpCls('flex flex-col gap-0 p-0')}>
      <div class="flex items-center gap-1 border-b border-border p-2">
        <div class="flex size-6 items-center justify-center rounded-sm bg-muted-foreground/8">
          {@render iconSnip(Bold, 'size-3')}
        </div>
        {@render iconSnip(Italic, 'size-3')}
        {@render iconSnip(Underline, 'size-3')}
        {@render iconSnip(ListIcon, 'size-3')}
      </div>
      <div class="flex flex-col gap-2 p-4">
        {@render textSnip('w-[70%]')}
        {@render textSnip('w-[90%]', 'secondary')}
        {@render textSnip('w-[60%]', 'secondary')}
      </div>
    </div>
  </div>
{:else if slug === 'scroll-area'}
  <div class={cardCls('max-w-36 [--radius-2xl:14px]')}>
    <div class={cpCls('relative p-0')}>
      <div class="flex flex-col gap-2 p-3">
        {@render textSnip('w-[80%]', 'secondary')}
        {@render textSnip('w-[90%]', 'secondary')}
        {@render textSnip('w-[70%]', 'secondary')}
        {@render textSnip('w-[85%]', 'secondary')}
        {@render textSnip('w-[90%]', 'secondary')}
        {@render textSnip('w-[80%]', 'secondary')}
      </div>
      <div class="absolute top-2 right-1 h-8 w-1 rounded-full bg-muted-foreground/40"></div>
    </div>
  </div>
{:else if slug === 'segmented-control'}
  <div class="flex rounded-lg bg-muted-foreground/12 p-0.5">
    <div class="rounded-[calc(var(--radius-lg)-1px)] p-3">
      {@render textSnip('w-6', 'secondary')}
    </div>
    <div
      class="rounded-[calc(var(--radius-lg)-1px)] bg-linear-to-b from-card to-card/90 p-3 shadow-xs/5 dark:from-background/90 dark:to-background"
    >
      <div class="h-1.5 w-6 rounded-full bg-primary"></div>
    </div>
    <div class="rounded-[calc(var(--radius-lg)-1px)] p-3">
      {@render textSnip('w-6', 'secondary')}
    </div>
    <div class="rounded-[calc(var(--radius-lg)-1px)] p-3">
      {@render textSnip('w-6', 'secondary')}
    </div>
  </div>
{:else if slug === 'select'}
  <div class={cardCls('[--radius-2xl:14px]', false)}>
    <div class={cpCls('flex gap-2 p-0')}>
      <div class="flex flex-1 items-center justify-between gap-2 py-2.5 ps-4 pe-2.5">
        {@render textSnip('w-[60%]')}
        {@render iconSnip(ChevronDown)}
      </div>
    </div>
  </div>
{:else if slug === 'separator'}
  <div class="max-w-50 flex-1 divide-y">
    <div class="flex flex-col gap-2 py-3">
      {@render textSnip('w-[60%]')}
      {@render textSnip(undefined, 'secondary')}
    </div>
    <div class="flex items-center gap-2 divide-x py-3">
      <div class="-mx-2 flex-1 px-2 py-1">
        {@render textSnip(undefined, 'secondary')}
      </div>
      <div class="flex-1 px-2 py-1">
        {@render textSnip(undefined, 'secondary')}
      </div>
      <div class="-mx-2 flex-1 px-2 py-1">
        {@render textSnip(undefined, 'secondary')}
      </div>
      <div class="flex-1 px-2 py-1">
        {@render textSnip(undefined, 'secondary')}
      </div>
    </div>
  </div>
{:else if slug === 'sheet'}
  <div class="flex h-full flex-1 gap-2">
    <div class="flex-1 rounded-xl border border-input border-dashed"></div>
    <div class={cardCls('h-full max-w-1/3 [--radius-2xl:14px]')}>
      <div class={cpCls('flex flex-col gap-4 p-3')}>
        <div class="flex flex-1 flex-col gap-2">
          {@render textSnip('w-[60%]')}
          {@render textSnip(undefined, 'secondary')}
        </div>
        <div class="flex items-center justify-end gap-2">
          {@render btnSnip('primary')}
        </div>
      </div>
    </div>
  </div>
{:else if slug === 'sidebar'}
  <div class="flex h-full flex-1 gap-2">
    <div class={cardCls('h-full max-w-16 shrink-0 [--radius-2xl:14px]')}>
      <div class={cpCls('flex flex-col gap-3 p-3')}>
        <div class="rounded-sm bg-primary p-2">
          {@render iconSnip(ListIcon, 'text-primary-foreground')}
        </div>
        {@render iconSnip(Search, 'mx-auto')}
        {@render iconSnip(Calendar, 'mx-auto')}
        {@render iconSnip(UserRound, 'mx-auto')}
      </div>
    </div>
    <div class="flex-1 rounded-xl border border-input border-dashed"></div>
  </div>
{:else if slug === 'skeleton'}
  <div
    class="mask-[linear-gradient(100deg,black_0%,rgba(0,0,0,0.2)_20%,rgba(0,0,0,0.2)_80%,rgba(0,0,0,0.6)_100%)] flex max-w-50 flex-1 items-center gap-3"
  >
    <div class="size-8 rounded-full bg-muted-foreground/20"></div>
    <div class="flex flex-1 flex-col gap-2">
      {@render textSnip('w-full', 'secondary')}
      {@render textSnip('w-full', 'secondary')}
    </div>
  </div>
{:else if slug === 'slider'}
  <div class="flex w-full max-w-50 items-center gap-1">
    <div class="h-1.5 w-[35%] rounded-full bg-linear-to-b from-(--btn-from) to-(--btn-to)"></div>
    <div class="size-4 rounded-full bg-linear-to-b from-(--btn-from) to-(--btn-to)"></div>
    {@render textSnip('flex-1', 'secondary')}
  </div>
{:else if slug === 'spinner'}
  <div
    class="size-8 rotate-45 rounded-full border-3 border-muted-foreground/20 border-t-primary"
  ></div>
{:else if slug === 'split-pane'}
  <div class="flex max-w-50 flex-1 gap-1.5">
    <div class={cardCls('flex-1 [--radius-2xl:12px]')}>
      <div class={cpCls('flex flex-col gap-2 p-3')}>
        {@render textSnip('w-[70%]')}
        {@render textSnip('w-[90%]', 'secondary')}
        {@render textSnip('w-[60%]', 'secondary')}
      </div>
    </div>
    <div class="flex items-center">
      <div class="flex h-8 w-3 items-center justify-center rounded-full border bg-card shadow-sm">
        {@render iconSnip(GripVertical, 'size-2.5')}
      </div>
    </div>
    <div class={cardCls('flex-1 [--radius-2xl:12px]')}>
      <div class={cpCls('flex flex-col gap-2 p-3')}>
        {@render textSnip('w-[55%]', 'secondary')}
        {@render textSnip('w-[80%]', 'secondary')}
        {@render textSnip('w-[65%]', 'secondary')}
      </div>
    </div>
  </div>
{:else if slug === 'questionnaire'}
  <div class="flex w-40 flex-col gap-1.5">
    <div
      class="flex items-center gap-2 rounded-md border border-foreground/40 bg-muted px-2 py-1.5"
    >
      <div class="size-2.5 rounded-full bg-foreground"></div>
      <div class="h-1.5 w-14 rounded-full bg-foreground/60"></div>
    </div>
    <div class="flex items-center gap-2 rounded-md border px-2 py-1.5">
      <div class="size-2.5 rounded-full border"></div>
      <div class="h-1.5 w-10 rounded-full bg-muted-foreground/30"></div>
    </div>
  </div>
{:else if slug === 'starrating'}
  <div class="flex items-center gap-1">
    {@render iconSnip(Star, 'fill-current text-foreground')}
    {@render iconSnip(Star, 'fill-current text-foreground')}
    {@render iconSnip(Star, 'fill-current text-foreground')}
    {@render iconSnip(Star, 'fill-current text-foreground')}
    {@render iconSnip(Star, 'text-muted-foreground/20')}
  </div>
{:else if slug === 'stepper'}
  <div class="flex max-w-50 flex-1 items-center">
    <div class="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground">
      {@render iconSnip(Check, 'size-3 text-background')}
    </div>
    <div class="h-px flex-1 bg-muted-foreground/20"></div>
    <div
      class="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background"
    >
      2
    </div>
    <div class="h-px flex-1 bg-muted-foreground/20"></div>
    <div
      class="flex size-8 shrink-0 items-center justify-center rounded-full border bg-card text-xs font-medium text-muted-foreground/60 shadow-sm"
    >
      3
    </div>
    <div class="h-px flex-1 bg-muted-foreground/20"></div>
    <div
      class="flex size-8 shrink-0 items-center justify-center rounded-full border bg-card text-xs font-medium text-muted-foreground/40 shadow-sm"
    >
      4
    </div>
  </div>
{:else if slug === 'switch'}
  <div class="h-6 w-10 rounded-full bg-muted-foreground/20 p-0.5">
    <div
      class="size-5 rounded-full bg-linear-to-b from-card to-card/90 shadow-xs/5 dark:from-background/90 dark:to-background"
    ></div>
  </div>
{:else if slug === 'table'}
  <div class={cardCls()}>
    <div class={cpCls('p-0')}>
      <div class="divide-y divide-border">
        {@render tableRow()}
        {@render tableRow()}
        {@render tableRow()}
      </div>
    </div>
  </div>
{:else if slug === 'tabs'}
  <div class="flex max-w-50 flex-col gap-4">
    <div class="flex rounded-lg bg-muted-foreground/12 p-0.5">
      <div
        class="rounded-[calc(var(--radius-lg)-1px)] bg-linear-to-b from-card to-card/90 p-3 shadow-xs/5 dark:from-background/90 dark:to-background"
      >
        <div class="h-1.5 w-6 rounded-full bg-primary"></div>
      </div>
      <div class="rounded-[calc(var(--radius-lg)-1px)] p-3">
        {@render textSnip('w-6', 'secondary')}
      </div>
      <div class="rounded-[calc(var(--radius-lg)-1px)] p-3">
        {@render textSnip('w-6', 'secondary')}
      </div>
    </div>
    <div class="flex flex-col gap-2">
      {@render textSnip('w-[70%]')}
      {@render textSnip(undefined, 'secondary')}
    </div>
  </div>
{:else if slug === 'textarea'}
  <div class={cardCls('[--radius-2xl:14px]', false)}>
    <div class={cpCls('flex flex-col gap-2 px-6 py-4')}>
      {@render textSnip('w-[60%]')}
      {@render textSnip('opacity-0')}
      {@render textSnip('opacity-0')}
    </div>
  </div>
{:else if slug === 'timeline'}
  <div class="flex max-w-50 flex-1 items-center">
    <div
      class="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-primary/20"
    >
      {@render iconSnip(Check, 'size-3 text-primary')}
    </div>
    <div class="h-0.5 flex-1 bg-primary/20"></div>
    <div class={cardCls('size-10 shrink-0 [--radius-2xl:9999px]')}>
      <div class={cpCls('flex items-center justify-center p-0')}>
        <div class="flex size-full items-center justify-center rounded-full">
          {@render iconSnip(Check)}
        </div>
      </div>
    </div>
    <div class="h-0.5 flex-1 bg-primary/20"></div>
    <div
      class="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-primary/20"
    >
      {@render iconSnip(Check, 'size-3 text-muted-foreground/40')}
    </div>
  </div>
{:else if slug === 'toast'}
  <div class="relative flex flex-1 justify-center">
    <div class={cardCls('-top-6 absolute scale-80')}>
      <div class={cpCls('flex items-center gap-2 p-3')}></div>
    </div>
    <div class={cardCls('-top-3 absolute scale-90')}>
      <div class={cpCls('flex items-center gap-2 p-3')}></div>
    </div>
    <div class={cardCls()}>
      <div class={cpCls('flex items-start gap-2 p-3')}>
        {@render iconSnip(CircleAlert)}
        <div class="flex flex-1 flex-col gap-2">
          {@render textSnip('w-[40%]')}
          {@render textSnip('w-[70%]', 'secondary')}
        </div>
      </div>
    </div>
  </div>
{:else if slug === 'toggle'}
  <div class="flex flex-1 flex-col items-center justify-center gap-2">
    <div class={cardCls('max-w-12 [--radius-2xl:14px]')}>
      <div class={cpCls('rounded-[inherit] p-4')}>
        {@render textSnip()}
      </div>
    </div>
    <div class={cardCls('max-w-12 shadow-none [--radius-2xl:14px] before:hidden')}>
      <div class={cpCls('rounded-[inherit] bg-muted-foreground/8 p-4')}>
        <div class="h-1.5 rounded-full bg-primary"></div>
      </div>
    </div>
  </div>
{:else if slug === 'toggle-group'}
  <div class={cardCls('w-auto flex-row divide-x [--radius-2xl:14px]')}>
    <div class={cpCls('bg-clip-padding p-4')}>
      {@render textSnip('w-4')}
    </div>
    <div class={cpCls('bg-muted-foreground/8 bg-clip-padding p-4')}>
      <div class="h-1.5 w-4 rounded-full bg-foreground"></div>
    </div>
    <div class={cpCls('bg-clip-padding p-4')}>
      {@render textSnip('w-4')}
    </div>
  </div>
{:else if slug === 'toolbar'}
  <div class="flex items-center gap-1 rounded-xl border p-1">
    <div class={cardCls('w-fit [--radius-2xl:12px]')}>
      <div class={cpCls('p-3.5')}>
        {@render textSnip('w-4')}
      </div>
    </div>
    <div class={cardCls('w-fit [--radius-2xl:12px]')}>
      <div class={cpCls('p-3.5')}>
        {@render textSnip('w-4')}
      </div>
    </div>
    <div class={cardCls('w-fit [--radius-2xl:12px]')}>
      <div class={cpCls('p-3.5')}>
        {@render textSnip('w-4')}
      </div>
    </div>
  </div>
{:else if slug === 'composer'}
  <div class={cardCls('max-w-60 [--radius-2xl:14px]')}>
    <div class={cpCls('flex flex-col gap-3 p-3')}>
      <div class="flex items-center gap-1.5 px-1 pt-1">
        <span class="rounded-sm bg-primary/12 px-1.5 py-px text-[0.5rem] font-medium text-primary"
          >@Alex</span
        >
        {@render textSnip('w-[45%]')}
      </div>
      <div class="flex items-center justify-between">
        {@render iconSnip(Plus, 'size-3')}
        <div
          class="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground"
        >
          <ArrowUp class="size-3" />
        </div>
      </div>
    </div>
  </div>
{:else if slug === 'chat'}
  <div class="flex w-full max-w-52 flex-col gap-2">
    <div class="h-6 w-[70%] rounded-xl rounded-ss-sm bg-foreground/4"></div>
    <div class="h-6 w-[55%] self-end rounded-xl rounded-se-sm bg-foreground/12"></div>
    <div class="h-6 w-[40%] rounded-xl rounded-ss-sm bg-foreground/4"></div>
  </div>
{:else if slug === 'tooltip'}
  <div class="flex max-w-32 flex-1 flex-col items-center gap-2">
    <div class={cardCls('[--radius-2xl:10px]')}>
      <div class={cpCls('p-4')}>
        {@render textSnip()}
      </div>
    </div>
    {@render iconSnip(Info)}
  </div>
{:else if slug === 'tree'}
  <div class={cardCls('max-w-44 [--radius-2xl:14px]')}>
    <div class={cpCls('flex flex-col gap-2.5 p-3')}>
      <div class="flex items-center gap-1.5">
        {@render iconSnip(ChevronDown, 'size-3 shrink-0')}
        {@render textSnip('w-[55%]')}
      </div>
      <div class="flex items-center gap-1.5 ps-3.5">
        {@render iconSnip(ChevronRight, 'size-3 shrink-0')}
        {@render textSnip('w-[45%]', 'secondary')}
      </div>
      <div class="flex items-center gap-1.5 ps-3.5">
        {@render iconSnip(ChevronDown, 'size-3 shrink-0')}
        {@render textSnip('w-[50%]', 'secondary')}
      </div>
      <div class="flex items-center gap-1.5 ps-7">
        <div class="size-3 shrink-0"></div>
        <div class="h-1.5 w-[40%] rounded-full bg-primary"></div>
      </div>
      <div class="flex items-center gap-1.5 ps-7">
        <div class="size-3 shrink-0"></div>
        {@render textSnip('w-[45%]', 'secondary')}
      </div>
    </div>
  </div>
{/if}
