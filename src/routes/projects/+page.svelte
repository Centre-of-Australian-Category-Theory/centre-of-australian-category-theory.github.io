<script>
 export let data;

 const groups = [
   { heading: 'Current', projects: data.current },
   { heading: 'Recent', projects: data.past },
 ];
</script>

<svelte:head>
  <title>Projects · Centre of Australian Category Theory</title>
</svelte:head>

<div class="py-4">
  Here are the funded research projects held at CoACT, current and recent.
</div>

{#each groups as group, i}
  <h2 class="bg-sand px-2.5 py-2 font-bold text-lg {i > 0 ? 'mt-3' : ''}">{group.heading}</h2>
  <div class="flex flex-col gap-1.5">
    {#each group.projects as project}
      <div class="bg-sand-light px-2.5 py-2">
        <h3 class="font-bold text-red text-pretty">{project.title}</h3>
        <div>{project.investigators.join(', ')}</div>
        <div class="text-gray-500">{project.scheme} {project.grant}<span class="mx-1" />·<span class="mx-1" />{project.start}–{project.end}</div>
        <p class="mt-1.5 text-pretty">{project.summary}</p>
      </div>
    {/each}
  </div>
{/each}
