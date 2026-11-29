<script>
 import { page } from '$app/stores';
 import { base } from '$app/paths';

 const pages = [
   { label: 'Overview', route: '/seminar' },
   { label: 'Recent', route: '/seminar/recent-talks' },
   { label: 'Past', route: '/seminar/past-talks' },
   { label: 'Speakers', route: '/seminar/speakers' },
 ];

 let routeId;
 $: routeId = $page.route.id;
</script>

<svelte:head>
  <title>Australian Category Seminar</title>
</svelte:head>

<nav class="flex w-full text-center gap-0.5 -mt-1">
  {#each pages as subpage}
    <a class="flex-1 py-2 {routeId === subpage.route ? 'bg-sand font-medium' : 'bg-sand-light'}"
       href="{base}{subpage.route}">{subpage.label}</a>
  {/each}
</nav>
<slot />
