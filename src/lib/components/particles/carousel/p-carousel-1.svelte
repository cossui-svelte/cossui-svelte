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

<Carousel class="w-full max-w-48 sm:max-w-xs">
  <CarouselContent>
    {#each Array.from({ length: 5 }, (_, i) => i + 1) as n (n)}
      <CarouselItem>
        <div class="p-1">
          <Card>
            <CardContent class="flex aspect-square items-center justify-center p-6">
              <span class="text-4xl font-semibold">{n}</span>
            </CardContent>
          </Card>
        </div>
      </CarouselItem>
    {/each}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
