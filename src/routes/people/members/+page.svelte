<script>
 import PersonList from '$lib/PersonList.svelte';

 export let data;
</script>

<div class="py-4">
  The current members of CoACT, staff and students. Click on a name for a profile or homepage.
</div>

<PersonList rows={data.members} />
