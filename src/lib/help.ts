export interface HelpLink {
	label: string;
	href: string;
	note?: string;
	trackId?: string;
}

export interface HelpStep {
	id: string;
	title: string;
	body: string[]; // paragraphs, plain text
	links?: HelpLink[];
}

export const HELP_INTRO =
	"It happens to careful, smart people every day. It is not your fault. Acting quickly can limit the damage. Work through these steps in order. You don't have to do everything at once.";

export const HELP_STEPS: HelpStep[] = [
	{
		id: 'stop',
		title: 'Stop all contact',
		body: [
			"Stop replying, hang up, and don't send any more money, even if they promise to give back what you've lost, or threaten you if you don't pay.",
			'If they have remote access to your computer, turn it off or disconnect it from the internet until someone you trust can check it.'
		]
	},
	{
		id: 'bank',
		title: 'Call your bank or card company',
		body: [
			"Use the phone number on the back of your card or on your statement. Never use a number the scammer gave you. Tell them it's fraud and ask them to stop or reverse the payment.",
			'Paid with a gift card? Call the company that issued the card right away (the number is on the back) and keep the card and your receipt. Sent a wire transfer or used a payment app? Ask your bank or the app to recall the payment. Paid with cryptocurrency? Contact the exchange or the crypto ATM company.'
		]
	},
	{
		id: 'accounts',
		title: 'Secure your accounts',
		body: [
			'Change the password on any account you shared details for. Start with your email and your bank. Use a new password you have never used before.',
			'If you shared a one-time security code, change that account’s password now. Turn on two-step verification wherever it is offered.'
		]
	},
	{
		id: 'identity',
		title: 'Protect your identity',
		body: [
			'If you shared your Social Security number, ID, or bank details, get a free personal recovery plan from the Federal Trade Commission.',
			'Freezing your credit is free and stops anyone from opening new accounts in your name. Do it at all three credit bureaus.'
		],
		links: [
			{ label: 'IdentityTheft.gov', href: 'https://www.identitytheft.gov/', note: 'Recovery plan from the FTC' },
			{ label: 'Equifax credit freeze', href: 'https://www.equifax.com/personal/credit-report-services/credit-freeze/' },
			{ label: 'Experian credit freeze', href: 'https://www.experian.com/freeze/center.html' },
			{ label: 'TransUnion credit freeze', href: 'https://www.transunion.com/credit-freeze' }
		]
	},
	{
		id: 'report',
		title: 'Report it',
		body: ['Reporting helps stop scammers and can support your claim with your bank. If you lost money, a report to your local police can help too.'],
		links: [
			{ label: 'ReportFraud.ftc.gov', href: 'https://reportfraud.ftc.gov/', note: 'Federal Trade Commission' },
			{ label: 'ic3.gov', href: 'https://www.ic3.gov/', note: "FBI's Internet Crime Complaint Center, for scams online, by email, or by text" }
		]
	},
	{
		id: 'support',
		title: 'Talk to someone',
		body: [
			'You don’t have to sort this out alone. These free helplines can walk you through what to do next. Talking it over with someone you trust helps, too.'
		],
		links: [
			{
				label: 'AARP Fraud Watch Network Helpline: 877-908-3360',
				href: 'tel:+18779083360',
				note: 'Free. Monday–Friday, 8 a.m.–8 p.m. Eastern',
				trackId: 'aarp'
			},
			{
				label: 'National Elder Fraud Hotline: 833-372-8311',
				href: 'tel:+18333728311',
				note: 'U.S. Department of Justice, for people 60 and older. Monday–Friday, 10 a.m.–6 p.m. Eastern',
				trackId: 'doj'
			}
		]
	},
	{
		id: 'second-scam',
		title: 'Watch out for a second scam',
		body: [
			'People who have just been scammed are often contacted by fake “recovery” services that promise to get your money back for a fee. Real government agencies and law enforcement never charge you to recover money.'
		],
		links: [{ label: 'Read about recovery scams', href: '/scamopedia/fund_recovery_scam' }]
	}
];
