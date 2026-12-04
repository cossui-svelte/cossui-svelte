<script lang="ts">
  import { Card, CardContent } from '#lib/components/ui/card/index.js';
  import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious
  } from '#lib/components/ui/carousel/index.js';
</script>

<Carousel opts={{ align: 'start' }} class="w-full max-w-48 sm:max-w-sm md:max-w-md">
  <CarouselContent>
    {#each Array.from({ length: 6 }, (_, i) => i + 1) as n (n)}
      <CarouselItem class="basis-1/2 lg:basis-1/3">
        <div class="p-1">
          <Card>
            <CardContent class="flex aspect-square items-center justify-center p-6">
              <span class="text-3xl font-semibold">{n}</span>
            </CardContent>
          </Card>
        </div>
      </CarouselItem>
    {/each}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
