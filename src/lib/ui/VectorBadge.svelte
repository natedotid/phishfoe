<script lang="ts">
  import { getVectorLabel, type Vector } from '$lib/bulletins/index.js';

  const { vector }: { vector: Vector } = $props();

  const icons: Record<Vector, string> = {
    email: '📧',
    sms: '📱',
    call: '📞',
    social: '💬',
    mail: '✉️',
    web: '🌐'
  };
</script>

<span class="vector-badge vector-badge-{vector}">
  {icons[vector]} {getVectorLabel(vector)}
</span>
