<script>
 import { base } from '$app/paths';

 export let data;
</script>

<svelte:head>
  <title>News · Centre of Australian Category Theory</title>
</svelte:head>

<div class="py-4">
  Recent achievements and awards, upcoming events, visitors and so on. For historical visitors, see the People page.
</div>

{#if data.news.length}
  <h2 class="bg-sand px-2.5 py-2 font-bold text-lg">News</h2>
  <div class="flex flex-col gap-1.5">
    {#each data.news as item}
      <div class="bg-sand-light px-2.5 py-2 flow-root">
        {#if item.image}<img class="float-right ml-3 mb-1.5 w-28" src="{base}/{item.image}" alt={item.title} />{/if}
        <h3 class="font-bold text-red text-pretty">{item.title}</h3>
        <div class="text-gray-500">{item.date}</div>
        <div class="mt-1.5 space-y-1.5 text-pretty [&_a]:text-deep-red [&_a:hover]:text-red">
          {#each item.paragraphs as paragraph}<p>{@html paragraph}</p>{/each}
        </div>
      </div>
    {/each}
  </div>
{/if}

<h2 class="bg-sand px-2.5 py-2 font-bold text-lg {data.news.length ? 'mt-3' : ''}">Visitors</h2>
{#if data.visits.length}
  <div class="flex flex-col gap-1.5">
    {#each data.visits as visit}
      <div class="bg-sand-light px-2.5 py-2">
        <h3 class="font-bold text-red">{visit.name}</h3>
        {#if visit.affiliation}<div>{visit.affiliation}</div>{/if}
        <div class="text-gray-500">{visit.dates}</div>
      </div>
    {/each}
  </div>
{:else}
  <div class="bg-sand-light px-2.5 py-2">No visitors at the moment.</div>
{/if}
