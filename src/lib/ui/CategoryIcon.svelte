<script lang="ts">
	import type { Component } from 'svelte';
	import type { CategoryID } from '$lib/scamopedia/categories';
	import Briefcase from '@lucide/svelte/icons/briefcase';
	import CreditCard from '@lucide/svelte/icons/credit-card';
	import HandHeart from '@lucide/svelte/icons/hand-heart';
	import Heart from '@lucide/svelte/icons/heart';
	import Landmark from '@lucide/svelte/icons/landmark';
	import Laptop from '@lucide/svelte/icons/laptop';
	import LifeBuoy from '@lucide/svelte/icons/life-buoy';
	import Package from '@lucide/svelte/icons/package';
	import RefreshCw from '@lucide/svelte/icons/refresh-cw';
	import ShoppingCart from '@lucide/svelte/icons/shopping-cart';
	import Stethoscope from '@lucide/svelte/icons/stethoscope';
	import Ticket from '@lucide/svelte/icons/ticket';
	import TrendingUp from '@lucide/svelte/icons/trending-up';
	import Users from '@lucide/svelte/icons/users';

	const { id, size = 24 }: { id: CategoryID; size?: number } = $props();

	const icons: Record<CategoryID, Component<{ size?: number; strokeWidth?: number }>> = {
		banking: CreditCard,
		government: Landmark,
		tech_support: Laptop,
		romance: Heart,
		package_delivery: Package,
		lottery_winner: Ticket,
		online_shopping: ShoppingCart,
		employment: Briefcase,
		family_emergency: Users,
		investment: TrendingUp,
		subscription: RefreshCw,
		healthcare: Stethoscope,
		charity: HandHeart,
		recovery: LifeBuoy
	};

	const Icon = $derived(icons[id]);
</script>

<Icon {size} strokeWidth={1.75} />
