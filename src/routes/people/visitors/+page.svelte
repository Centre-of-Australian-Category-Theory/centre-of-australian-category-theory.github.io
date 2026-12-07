<script>
 import PersonList from '$lib/PersonList.svelte';

 export let data;
</script>

<div class="py-4">
  Some of our visitors, with the years of their visits. Click on a name for a profile or homepage.
</div>

<PersonList rows={data.visitors} />
