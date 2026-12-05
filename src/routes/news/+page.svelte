<script>
 export let data;
</script>

<svelte:head>
  <title>News · Centre of Australian Category Theory</title>
</svelte:head>

<div class="py-4">
  Recent, current and upcoming visitors to CoACT. For visitors over the years, see the People page.
</div>

<h2 class="bg-sand px-2.5 py-2 font-bold text-lg">Visitors</h2>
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
