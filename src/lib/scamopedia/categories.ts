// Scamopedia categories: 14 scam categories

export type CategoryID =
	| 'banking' | 'government' | 'tech_support' | 'romance'
	| 'package_delivery' | 'lottery_winner' | 'online_shopping' | 'employment'
	| 'family_emergency' | 'investment' | 'subscription'
	| 'healthcare' | 'charity' | 'recovery';

export interface ScamopediaCategory {
	id: CategoryID;
	title: string;
	description: string;
	entryCount: number;
}

export const categories: ScamopediaCategory[] = [
	{ id: 'banking', title: 'Banking & Finance', description: 'Fake messages from banks, credit unions, or financial services asking you to verify your account.', entryCount: 4 },
	{ id: 'government', title: 'Government Impostors', description: 'Fraudulent emails claiming to be from the IRS, SSA, USPS, or other government agencies.', entryCount: 4 },
	{ id: 'tech_support', title: 'Tech Support Scams', description: 'Messages warning of viruses, hacked accounts, or broken software that require immediate action.', entryCount: 3 },
	{ id: 'romance', title: 'Romance & Friendship', description: 'People pretending to be interested in you, eventually asking for money or personal information.', entryCount: 3 },
	{ id: 'package_delivery', title: 'Package Delivery', description: 'Fake notifications about missed deliveries, customs fees, or package hold-ups, plus QR code scams you\'ll encounter in public.', entryCount: 4 },
	{ id: 'lottery_winner', title: 'Lottery & Prize Winners', description: 'You\'ve won a contest you never entered! Fake lotteries, giveaways, and surprise inheritances.', entryCount: 3 },
	{ id: 'online_shopping', title: 'Online Shopping', description: 'Fake online stores, copycat business websites, and scam ads in search results and on social media that take your money and send nothing back.', entryCount: 2 },
	{ id: 'employment', title: 'Job & Employment', description: 'Too-good-to-be-true job offers that ask for personal information, fees, or bank details.', entryCount: 3 },
	{ id: 'family_emergency', title: 'Family Emergencies', description: 'Someone claiming to be a relative in urgent need of money, often an impersonated grandparent. Includes AI voice cloning scams.', entryCount: 4 },
	{ id: 'investment', title: 'Investment & Crypto', description: 'Guaranteed returns, secret trading strategies, or cryptocurrency opportunities that sound too good to be true (because they are).', entryCount: 3 },
	{ id: 'subscription', title: 'Subscription & Renewal', description: 'Fake renewal notices for Netflix, Amazon Prime, software licenses, or insurance that need "immediate" action.', entryCount: 3 },
	{ id: 'healthcare', title: 'Healthcare & Medicare', description: 'Fraudulent calls and messages about your Medicare, prescriptions, or health coverage, especially during enrollment season.', entryCount: 3 },
	{ id: 'charity', title: 'Charity & Disaster Relief', description: 'Fake charities and fundraisers that use sound-alike names, disasters, or emotional stories to collect donations that never reach the cause.', entryCount: 1 },
	{ id: 'recovery', title: 'Recovery Scams', description: 'After you\'ve been scammed, these criminals promise to get your money back, for a fee. The recovery scam is a second fraud targeting prior victims.', entryCount: 3 }
];

// Get all category IDs for the dropdown/builder
export const allCategoryIds = categories.map(c => c.id);
