<script>
 import { base } from '$app/paths';

 export let data;

 const groups = [
   { heading: 'Current members', rows: data.current.map(person => ({ ...person, detail: person.title })) },
   { heading: 'Alumni', rows: data.alumni.map(person => ({ ...person, detail: person.years })) },
   { heading: 'Visitors', rows: data.visitors.map(person => ({ ...person, detail: person.years })) },
 ];
</script>

<svelte:head>
  <title>People · Centre of Australian Category Theory</title>
</svelte:head>

<div class="py-4">
  Below are the current members of CoACT, and some of our alumni and visitors. Click on a name for a profile or homepage.
</div>

<h2 class="bg-sand px-2.5 py-2 font-bold text-lg">Staff</h2>
<div class="flex flex-col gap-1.5">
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

{#each groups as group}
  <h2 class="bg-sand px-2.5 py-2 font-bold text-lg mt-3">{group.heading}</h2>
  <ul class="bg-sand-light px-2.5 py-2 flex flex-col gap-0.5">
    {#each group.rows as person}
      <li class="grid grid-cols-2 w-full">
        {#if person.url}
          <a class="pr-2 hover:text-red" href={person.url}>{person.name}</a>
        {:else}
          <div class="pr-2">{person.name}</div>
        {/if}
        <div>{person.detail}</div>
      </li>
    {/each}
  </ul>
{/each}
