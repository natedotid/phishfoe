/**
 * Shows a U.S. number the way a phone does: +13035550172 becomes +1 (303) 555-0172.
 * Short codes, email addresses and anything else stay as they are.
 */
export function displayNumber(sender: string): string {
	const match = sender.match(/^\+1(\d{3})(\d{3})(\d{4})$/);
	return match ? `+1 (${match[1]}) ${match[2]}-${match[3]}` : sender;
}
