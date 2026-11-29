<script>
 import { page } from '$app/stores';
 import { base } from '$app/paths';

 const pages = [
   { label: 'Overview', href: `${base}/seminar` },
   { label: 'Recent', href: `${base}/seminar/recent-talks` },
   { label: 'Past', href: `${base}/seminar/past-talks` },
   { label: 'Speakers', href: `${base}/seminar/speakers` },
 ];

 let path;
 $: path = $page.url.pathname;
</script>

<svelte:head>
  <title>Australian Category Seminar</title>
</svelte:head>

<nav class="flex w-full text-center gap-0.5 -mt-1">
  {#each pages as subpage}
    <a class="flex-1 py-2 {path === subpage.href ? 'bg-sand font-medium' : 'bg-sand-light'}"
       href={subpage.href}>{subpage.label}</a>
  {/each}
</nav>
<slot />
