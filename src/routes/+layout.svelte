<script>
 import "../app.css";
 
 import { page } from '$app/stores';
 import { base } from '$app/paths';

 const sections = [
   { label: 'About', href: `${base}/` },
   { label: 'Seminar', href: `${base}/seminar` },
 ];

 let path;
 $: path = $page.url.pathname;
</script>

<svelte:head>
  <title>Centre of Australian Category Theory</title>
</svelte:head>

<div class="w-screen flex items-center justify-center px-3">
  <div class="w-full max-w-prose mx-auto flex flex-col gap-1.5 py-5">
    <h1 class="text-3xl text-center font-semibold text-red mt-3 mb-5 text-balance">Centre of Australian Category Theory</h1>
    <nav class="flex w-full text-center gap-0.5">
      {#each sections as section}
        <a class="flex-1 py-2 {path === section.href || path.startsWith(section.href + '/') ? 'bg-sand font-medium' : 'bg-sand-light'}"
           href={section.href}>{section.label}</a>
      {/each}
    </nav>
    <slot />
  </div>
</div>
