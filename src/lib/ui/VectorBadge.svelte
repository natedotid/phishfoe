<script lang="ts">
  import type { Component } from 'svelte';
  import Globe from '@lucide/svelte/icons/globe';
  import Mail from '@lucide/svelte/icons/mail';
  import Mailbox from '@lucide/svelte/icons/mailbox';
  import MessagesSquare from '@lucide/svelte/icons/messages-square';
  import Phone from '@lucide/svelte/icons/phone';
  import Smartphone from '@lucide/svelte/icons/smartphone';
  import { getVectorLabel, type Vector } from '$lib/bulletins/index.js';

  const { vector }: { vector: Vector } = $props();

  const icons: Record<Vector, Component<{ size?: number }>> = {
    email: Mail,
    sms: Smartphone,
    call: Phone,
    social: MessagesSquare,
    mail: Mailbox,
    web: Globe
  };

  const Icon = $derived(icons[vector]);
</script>

<span class="vector-badge vector-badge-{vector}">
  <Icon size={16} />
  {getVectorLabel(vector)}
</span>
