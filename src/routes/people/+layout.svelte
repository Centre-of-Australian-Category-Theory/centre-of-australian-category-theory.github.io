<script>
 import { page } from '$app/stores';
 import { base } from '$app/paths';

 const pages = [
   { label: 'Staff', route: '/people' },
   { label: 'Current members', route: '/people/members' },
   { label: 'Alumni', route: '/people/alumni' },
   { label: 'Visitors', route: '/people/visitors' },
 ];

 let routeId;
 $: routeId = $page.route.id;
</script>

<svelte:head>
  <title>People · Centre of Australian Category Theory</title>
</svelte:head>

<nav class="flex w-full text-center gap-0.5 -mt-1">
  {#each pages as subpage}
    <a class="flex-1 py-2 {routeId === subpage.route ? 'bg-sand font-medium' : 'bg-sand-light'}"
       href="{base}{subpage.route}">{subpage.label}</a>
  {/each}
</nav>
<slot />
