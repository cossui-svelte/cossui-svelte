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

<Carousel orientation="vertical" opts={{ align: 'start' }} class="w-full max-w-48">
  <CarouselContent class="h-56">
    {#each Array.from({ length: 5 }, (_, i) => i + 1) as n (n)}
      <CarouselItem class="basis-1/2">
        <div class="p-1">
          <Card>
            <CardContent class="flex items-center justify-center p-6">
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
