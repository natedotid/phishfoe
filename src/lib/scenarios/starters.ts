import type { Scenario } from './index';

/**
 * Short text messages for the question on the home page. They live outside the main list
 * so the home page can show one straight away without loading every scenario. The first
 * one is in the page's HTML, so it has no link and doesn't pose as a company.
 */
export const starters: Scenario[] = [
	{
		id: 'bank_007',
		type: 'sms',
		difficulty: 2,
		category: 'banking',
		isScam: true,
		tags: ['scam'],
		scamopediaEntryId: 'payment_app_scam',
		renderData: { senderName: 'Sarah M.', senderAddress: '+19876540987', subject: '', bodyText: 'Hi, I just realized I sent you $450 by mistake — I only meant to send $250. Could you please Zelle back the extra $200? So sorry about this!' },
		feedback: { explanation: 'This is an "accidental payment" scam. The money you received may come from a stolen account or a payment that gets reversed later. If you send money back, you can lose your own money.', redFlags: ['Payment from a stranger', 'Request to send money back', 'Friendly apology that pushes you to act'], takeaway: 'Don\'t send money back to a stranger. Contact your bank or payment app through the app itself and let them handle the transaction.' }
	},
	{
		id: 'fam_013',
		type: 'sms',
		difficulty: 2,
		category: 'family_emergency',
		isScam: false,
		tags: ['legit'],
		scamopediaEntryId: 'grandparent_scam',
		renderData: { senderName: 'Emma', senderAddress: '+17205550133', subject: '', bodyText: 'Hi Grandma, it\'s Emma! I\'m at urgent care with Dad, I twisted my ankle at soccer. I\'m fine, just getting an X-ray. Dad said to text you so you wouldn\'t worry. Love you!' },
		feedback: { explanation: 'This is an emergency, but not a scam. It asks for no money or secrecy, and it mentions a parent who\'s with her, someone you can easily call.', redFlags: [], takeaway: 'Real family emergencies rarely come with a demand for money and secrecy. When money is involved, call another family member first.' }
	},
	{
		id: 'gov_017',
		type: 'sms',
		difficulty: 2,
		category: 'government',
		isScam: true,
		tags: ['scam'],
		scamopediaEntryId: 'unpaid_toll_text',
		renderData: { senderName: 'Toll Services', senderAddress: '+14695550182', subject: '', bodyText: 'Final reminder: Our records show an unpaid toll balance of $6.99 for your vehicle. Pay by 11:59 PM tonight to avoid a $50 late fee and possible suspension of your registration: {{URL:https://tollpay-services.com}}' },
		feedback: { explanation: 'Unpaid toll texts are one of the most widespread text scams. The FTC\'s advice is not to click, and to check with your state\'s toll agency using a phone number or website you already know is real.', redFlags: ['Unexpected text about an unpaid toll', 'Tonight deadline with a fee and registration threat', 'Payment link on an unfamiliar website'], takeaway: 'Don\'t click toll links in texts. Check your account through the toll agency\'s official website or app, report the text by forwarding it to 7726 (SPAM), then delete it.' }
	},
	{
		id: 'bank_016',
		type: 'sms',
		difficulty: 2,
		category: 'banking',
		isScam: false,
		tags: ['legit'],
		scamopediaEntryId: 'credit_card_phishing',
		renderData: { senderName: 'Maple Hollow Bank', senderAddress: '72166', subject: '', bodyText: 'Maple Hollow Bank: Your debit card ending 4410 was used for $86.12 at SHELL OIL. If you don\'t recognize this, open the Maple Hollow app or call the number on the back of your card.' },
		feedback: { explanation: 'This alert reports a purchase and sends you to channels you already trust: the bank\'s app or the number on your card. It has no link, no number to call, and asks for nothing.', redFlags: [], takeaway: 'Real alerts can be acted on safely when they point you to your app or your card. Never use a number or link inside the alert itself.' }
	},
	{
		id: 'rom_001',
		type: 'sms',
		difficulty: 1,
		category: 'romance',
		isScam: true,
		tags: ['scam'],
		scamopediaEntryId: 'pig_butchering',
		renderData: { senderName: 'Unknown', senderAddress: '+19876543999', subject: '', bodyText: 'Hey Dave, are we still on for dinner Saturday?' },
		feedback: { explanation: 'A friendly "wrong number" text is a common opener for scams that build a relationship and later pitch an investment. The scammer is hoping you\'ll reply.', redFlags: ['Unexpected text from an unknown number', 'Friendly message meant to start a conversation'], takeaway: 'Don\'t reply to wrong-number texts from strangers. Delete or block the number.' }
	}
];
