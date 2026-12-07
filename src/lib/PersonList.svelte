<script>
 // Each row is { name, url, detail }; a row without a url shows its name unlinked.
 export let rows;
</script>

<ul class="bg-sand-light px-2.5 py-2 flex flex-col gap-0.5">
  {#each rows as person}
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
