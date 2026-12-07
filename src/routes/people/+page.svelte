<script>
 import { base } from '$app/paths';

 export let data;
</script>

<div class="flex flex-col gap-1.5 pt-4">
  {#each data.staff as person}
    <div class="bg-sand-light px-2.5 py-2 flow-root">
      {#if person.image}<img class="float-right ml-3 mb-1.5 w-28" src="{base}/{person.image}" alt={person.name} />{/if}
      <h3 class="font-bold text-red">
        {#if person.url}<a class="hover:text-deep-red" href={person.url}>{person.name}</a>{:else}{person.name}{/if}
      </h3>
      <div class="text-gray-500">{person.title}</div>
      <div class="mt-1.5 space-y-1.5 text-pretty">
        {#each person.paragraphs as paragraph}<p>{@html paragraph}</p>{/each}
      </div>
    </div>
  {/each}
</div>
