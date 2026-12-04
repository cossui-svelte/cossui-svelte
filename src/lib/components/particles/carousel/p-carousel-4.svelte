<script lang="ts">
  import { Card, CardContent } from '#lib/components/ui/card/index.js';
  import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    type CarouselAPI
  } from '#lib/components/ui/carousel/index.js';

  let api = $state<CarouselAPI>();
  let current = $state(0);
  let count = $state(0);

  $effect(() => {
    const emblaApi = api;
    if (!emblaApi) return;
    count = emblaApi.scrollSnapList().length;
    current = emblaApi.selectedScrollSnap() + 1;
    const onSelect = () => (current = emblaApi.selectedScrollSnap() + 1);
    emblaApi.on('select', onSelect);
    return () => emblaApi.off('select', onSelect);
  });
</script>

<div class="mx-auto w-full max-w-48 sm:max-w-xs">
  <Carousel setApi={(emblaApi) => (api = emblaApi)}>
    <CarouselContent>
      {#each Array.from({ length: 5 }, (_, i) => i + 1) as n (n)}
        <CarouselItem>
          <Card>
            <CardContent class="flex aspect-square items-center justify-center p-6">
              <span class="text-4xl font-semibold">{n}</span>
            </CardContent>
          </Card>
        </CarouselItem>
      {/each}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
  <div class="py-2 text-center text-sm text-muted-foreground">
    Slide {current} of {count}
  </div>
</div>
