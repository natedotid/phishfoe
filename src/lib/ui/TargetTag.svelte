<script lang="ts">
  import { getTargetLabel } from '$lib/bulletins/index.js';

  const { target }: { target: string } = $props();

  const display = $derived(getTargetLabel(target));
</script>

<span class="target-tag">{display}</span>
