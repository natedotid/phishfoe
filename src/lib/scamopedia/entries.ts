// Scamopedia content: 14 scam categories

import { categories, type CategoryID } from './categories';

export { categories, allCategoryIds } from './categories';
export type { CategoryID, ScamopediaCategory } from './categories';

export interface ScamopediaEntry {
	id: string;
	categoryId: CategoryID;
	title: string;
	subtitle: string;
	description: string;
	redFlags: string[];
	examples: ScamExample[];
	whatToDo: string;
}

interface ScamExample {
	text: string;
	whyItWorks: string;
}

export const entries: ScamopediaEntry[] = [
	// ── Banking & Finance ───────────────────────────────────────────────
	{
		id: 'fake_bank_login',
		categoryId: 'banking',
		title: 'Fake Bank Login Alerts',
		subtitle: 'Your account has been temporarily locked',
		description: 'Scammers send emails that look like they come from your bank, claiming unusual activity on your account. The link leads to a fake login page designed to steal your credentials.',
		redFlags: [
			'Sender address does not match your bank\'s official domain',
			'Urgent language threatening to lock your account',
			'Link destination differs from the displayed text',
			'Generic greeting ("Dear Customer") instead of your name'
		],
		examples: [
			{
				text: '"Dear Customer, unusual login activity detected on your account. Click here to verify within 24 hours or your access will be suspended."',
				whyItWorks: 'Combines urgency ("24 hours") with fear ("suspended"), emotions that make you click before thinking.'
			}
		],
		whatToDo: 'Do not click any links in the email. Open your bank\'s app directly or type their official website address into your browser. If there really is a problem, it will show up when you log in normally.'
	},
	{
		id: 'unauthorized_transfer',
		categoryId: 'banking',
		title: 'Unauthorized ACH/Wire Transfer Alerts',
		subtitle: 'A transfer of $2,500 was initiated from your account',
		description: 'You receive an email or text claiming a large transfer has been initiated from your account. The message asks you to click a link and confirm your login details or banking password to "cancel" the transaction.',
		redFlags: [
			'Banks never ask you to verify credentials via email to cancel a transaction',
			'The link goes to a domain that looks similar but isn\'t your bank',
			'Message references a partial account number to seem legitimate',
			'Creates panic about losing a large sum of money'
		],
		examples: [
			{
				text: '"ALERT: An ACH transfer of $2,500.00 has been initiated from account ending in 4821. If this was not you, confirm your identity at secure-chase-bank.com to cancel immediately."',
				whyItWorks: 'Mentions a specific dollar amount and partial account number, making it feel real. The urgency of "cancel immediately" pushes you to act without checking.'
			}
		],
		whatToDo: 'Call your bank directly using the number on the back of your card or their official website. Do not click any links in the message. Legitimate fraud alerts from your bank will direct you to call them, not to visit a website.'
	},
	{
		id: 'credit_card_phishing',
		categoryId: 'banking',
		title: 'Credit Card Verification Scams',
		subtitle: 'Your credit card will be suspended unless verified',
		description: 'Emails claiming to be from Visa, Mastercard, or your credit card issuer, stating that your card will be frozen unless you verify your identity. They ask for your full card number, CVV code, and sometimes your SSN.',
		redFlags: [
			'Card networks (Visa, Mastercard) never ask for your full card details via email',
			'Request for your CVV code, which no legitimate company asks for by email',
			'Verification page asks for information beyond what\'s needed',
			'Sender email uses a free email provider or suspicious domain'
		],
		examples: [
			{
				text: '"Your Visa card will be suspended due to incomplete verification. To maintain your account, visit visa-card-verify.com and enter your card details within 12 hours."',
				whyItWorks: 'Uses the Visa brand name and creates a short deadline. The threat of card suspension makes people comply quickly.'
			}
		],
		whatToDo: 'Card networks never email you asking for card details. If you\'re concerned about your card, log in to your card issuer\'s official website directly or call the number on the back of your card.',
	},
	{
		id: 'payment_app_scam',
		categoryId: 'banking',
		title: 'Payment App Scams (Zelle, Venmo, Cash App, PayPal)',
		subtitle: 'I sent you money by mistake. Can you send it back?',
		description: 'Scams that get you to send money through a payment app, where a payment works like cash and is very hard to get back. In one common version, a stranger "accidentally" pays you and asks for a refund. In another, someone pretending to be your bank tells you to move your money to a new account in your name to keep it safe. Others ask you to pay through an app to claim a prize or to help a relative in an emergency.',
		redFlags: [
			'A stranger says they paid you by mistake and asks you to send the money back',
			'Someone claiming to be your bank tells you to move money to a new account to protect it',
			'You have to pay through an app to claim a prize or collect winnings',
			'A relative or friend asks for money by text or social media, out of the blue',
			'A buyer insists on paying through an app and sends a payment notice before the money shows up in your account'
		],
		examples: [
			{
				text: '"Hi, sorry to bother you! I just sent you $300 on Cash App by mistake. It was meant for my landlord. Could you please send it back? Thank you so much!"',
				whyItWorks: 'It plays on your honesty. The "payment" may be a fake notice, or it may come from a stolen account and be taken back later. If you send money back, the only money that\'s gone is yours.'
			},
			{
				text: '"This is the fraud department at your bank. We stopped a suspicious charge, and your account isn\'t safe. To protect your money, we\'ll walk you through moving it to a new account in your name using Zelle."',
				whyItWorks: 'The caller sounds helpful and urgent, and caller ID may even show your bank\'s name. But the new account belongs to the scammer. Your bank will never call to tell you to transfer money.'
			}
		],
		whatToDo: 'Treat a payment app like cash: send money only to people you know, and double-check who you\'re paying before you tap send. If a stranger pays you by mistake, don\'t send money back yourself. Contact the payment app through the app and let it handle the payment. If someone claiming to be your bank calls, hang up and call the number on the back of your card. If you sent money to a scammer, report it to the app right away, then report it to the FTC at ReportFraud.ftc.gov.'
	},

	// ── Government Impostors ────────────────────────────────────────────
	{
		id: 'irs_threat',
		categoryId: 'government',
		title: 'IRS / Tax Scams',
		subtitle: 'You owe taxes and must pay immediately',
		description: 'Fraudulent messages claiming you owe back taxes or are eligible for a refund. They create urgency by threatening legal action, deportation, or driver\'s license suspension.',
		redFlags: [
			'IRS never contacts you first via email about tax issues',
			'Link leads to a domain that is not irs.gov',
			'Requires payment via gift card, wire transfer, or cryptocurrency',
			'Spelling and grammar errors in official-looking government communication'
		],
		examples: [
			{
				text: '"FINAL NOTICE: Our records show you owe $1,847 in unpaid federal taxes. Pay today at irs-payment-portal.com to avoid arrest. Failure to respond within 48 hours will result in legal action."',
				whyItWorks: 'Uses official-sounding language ("FINAL NOTICE"), fake urgency ("48 hours"), and a domain that looks almost real but isn\'t the actual IRS website.'
			}
		],
		whatToDo: 'The IRS will never threaten you by email. If concerned, visit irs.gov directly or call their official number. Report any suspicious emails to phishing@irs.gov.',
	},
	{
		id: 'ssa_suspended',
		categoryId: 'government',
		title: 'Social Security Number Suspended',
		subtitle: 'Your SSN will be suspended — verify now!',
		description: 'Emails or letters claiming your Social Security number has been suspended or flagged for fraud. The message demands you verify your identity by clicking a link that leads to a fake SSA website designed to steal your personal information.',
		redFlags: [
			'The SSA never notifies you by email about your Social Security number',
			'Links go to domains like "ssa-verify.gov.com" instead of ssa.gov',
			'Verification page asks for your full SSN, date of birth, and address',
			'Threatens suspension of benefits or legal action if you don\'t comply'
		],
		examples: [
			{
				text: '"IMPORTANT NOTICE: Your Social Security Number has been suspended due to suspicious activity. To reinstate your SSN, visit ssa-secure-verify.gov.com within 72 hours."',
				whyItWorks: 'The fear of losing access to your Social Security number is powerful. The fake domain looks close enough to ssa.gov to seem real at a glance.'
			}
		],
		whatToDo: 'The SSA will never email you about your SSN. If you have questions, visit ssa.gov directly or call 1-800-772-1213. You can also visit your local Social Security office in person.'
	},
	{
		id: 'usps_imposter',
		categoryId: 'government',
		title: 'USPS Debt/Package Impersonation',
		subtitle: 'You owe unpaid shipping costs for a package you never received',
		description: 'Emails or text messages claiming to be from the United States Postal Service, stating you owe money for unpaid shipping, customs fees, or a package delivery fee. They demand payment to avoid legal action.',
		redFlags: [
			'The USPS never demands payment by email or text for shipping costs',
			'Requests payment via gift cards, cryptocurrency, or wire transfers',
			'Threatens legal action or arrest for non-payment',
			'The text has a link. Real USPS tracking texts never do, and they only come if you signed up for them'
		],
		examples: [
			{
				text: '"USPS: Unpaid shipping costs of $47.50 for package #LP99284710. Payment must be made within 5 business days or legal action will be taken. Pay at usps-fees-online.com."',
				whyItWorks: 'Uses the USPS name and a specific tracking number to seem legitimate. The small amount makes it feel like it\'s not worth fighting.'
			}
		],
		whatToDo: 'The USPS will never demand payment by email. If you\'re expecting a package, check tracking at usps.com directly. Report fake USPS emails and texts to the Postal Inspection Service at spam@uspis.gov.'
	},
	{
		id: 'unpaid_toll_text',
		categoryId: 'government',
		title: 'Unpaid Toll Texts',
		subtitle: 'You have an unpaid toll balance. Pay today to avoid a late fee.',
		description: 'Text messages that pretend to come from a toll program like E-ZPass, SunPass, FasTrak, or TxTag, saying you owe a small amount for an unpaid toll. The link goes to a fake payment page that collects your card number and personal details, such as your driver\'s license number. The FTC says reports of government impostor scams rose 40% in 2025, partly because of these texts.',
		redFlags: [
			'A text you weren\'t expecting about an unpaid toll, often for a few dollars',
			'A deadline of today or tonight, with a late fee or a threat to suspend your vehicle registration',
			'A link to a website that isn\'t your toll program\'s real website',
			'A request for your driver\'s license number or card details to clear the balance'
		],
		examples: [
			{
				text: '"Final notice: Your vehicle has an unpaid toll balance of $4.15. To avoid a $40 late fee and suspension of your registration, pay by 11:59 PM today at toll-balance-pay.com"',
				whyItWorks: 'Most drivers have used a toll road at some point, so a small balance sounds believable. The amount is low enough to pay without thinking twice, and the deadline and registration threat push you to do it right away.'
			}
		],
		whatToDo: 'Don\'t click the link or reply. If you think you might owe a toll, contact your state\'s toll program using a phone number or website you already know is real, not anything in the text. Report the text with your phone\'s "report junk" option or by forwarding it to 7726 (SPAM), then delete it. If you entered card details, call your card company right away.'
	},

	// ── Package Delivery ────────────────────────────────────────────────
	{
		id: 'fake_delivery',
		categoryId: 'package_delivery',
		title: 'Fake Package Delivery Notifications',
		subtitle: 'We attempted to deliver your package',
		description: 'One of the most common scams. You get a text or email claiming a delivery company (USPS, FedEx, DHL) tried to deliver a package. The link leads to a phishing page.',
		redFlags: [
			'Tracking link domain does not match the claimed carrier',
			'Messages creating urgency about your package expiring soon',
			'Request for "shipping fees" or "customs duties" to receive free packages',
			'No tracking number, or tracking number is fake'
		],
		examples: [
			{
				text: '"USPS: We were unable to deliver your package. Your address information may be incorrect. Please update your details at usps-delivery-tracking.com."',
				whyItWorks: 'Mimics USPS branding and creates a sense of ownership: you\'re worried about a real package arriving soon.'
			}
		],
		whatToDo: 'Check your packages through the carrier\'s official app or website directly. Never click links in delivery notifications unless you were expecting that exact package.'
	},
	{
		id: 'fake_amazon_return',
		categoryId: 'package_delivery',
		title: 'Fake Amazon Return Requests',
		subtitle: 'Your refund is pending — confirm your return address',
		description: 'Emails claiming to be from Amazon, stating that a return has been initiated or a refund is pending. They ask you to click a link to "confirm" your return address or payment method to receive the refund.',
		redFlags: [
			'Sender domain is not amazon.com or its verified subdomains',
			'Reference to a purchase you didn\'t make or a return you didn\'t initiate',
			'Link goes to a suspicious domain like "amazon-return-center.tk"',
			'Asks for payment method details to "process" a refund'
		],
		examples: [
			{
				text: '"Your Amazon refund of $134.99 is pending. To confirm your return shipping address and receive your refund, click here: amazon-refund-verify.tk"',
				whyItWorks: 'The promise of a refund triggers excitement. People who have shopped at Amazon recently are especially susceptible.'
			}
		],
		whatToDo: 'Log in to your Amazon account directly to check order and return status. Amazon never asks you to confirm refund details by email. Check your actual order history at amazon.com.'
	},
	{
		id: 'customs_fees',
		categoryId: 'package_delivery',
		title: 'Fake Customs/Import Fees',
		subtitle: 'Your international package is held — pay clearance fees',
		description: 'Emails or texts claiming your international package is being held at customs and you must pay import duties, taxes, or clearance fees before it can be delivered. Often uses DHL, FedEx, or national postal service branding.',
		redFlags: [
			'The payment link doesn\'t go to the carrier\'s own website',
			'Requires payment via gift cards, cryptocurrency, or wire transfer',
			'The tracking number doesn\'t work on the carrier\'s real website',
			'Package description is vague ("electronics" or "documents")'
		],
		examples: [
			{
				text: '"DHL Customs: Your international shipment #DHL8827461 is being held at customs. Pay the import duty of $29.99 at dhl-customs-clearance.com to release your package."',
				whyItWorks: 'The small fee amount ($29.99) seems reasonable for customs. People who order internationally expect to pay duties, so the request feels normal.'
			}
		],
		whatToDo: 'Don\'t pay through the link. Some carriers, including DHL, do send real requests for duties and taxes by email or text, so check it yourself: type the carrier\'s web address into your browser and enter the tracking number, or call the number listed there. If the tracking number doesn\'t work, or you aren\'t expecting a package from another country, delete the message.'
	},

	// ── Tech Support ────────────────────────────────────────────────────
	{
		id: 'virus_warning',
		categoryId: 'tech_support',
		title: 'Fake Virus Warnings',
		subtitle: 'Your device is infected — call now!',
		description: 'Pop-up warnings, emails, or pop-up ads claiming your computer has a virus. The message tells you to call a phone number or visit a website for "help."',
		redFlags: [
			'Browser pop-ups that scare you into calling or clicking',
			'Phone numbers in the message are not official vendor support',
			'The warning appears as a browser pop-up, not from installed security software',
			'Urgent demand to act immediately before "data is lost"'
		],
		examples: [
			{
				text: '"ALERT: Trojan virus detected on your device! Your personal data is at risk. Call Microsoft Support at 1-800-FAKE-NOW immediately."',
				whyItWorks: 'Uses fear of data loss and impersonates a trusted brand (Microsoft) to create panic.'
			}
		],
		whatToDo: 'Close the browser tab. Never call phone numbers in pop-up warnings. Run a scan with your actual antivirus software. If you installed real security software, it will show up in your system settings, not as a browser window.'
	},
	{
		id: 'spoofed_call',
		categoryId: 'tech_support',
		title: 'Spoofed Tech Support Calls',
		subtitle: 'Your number was flagged for a security alert',
		description: 'Incoming calls that appear to be from Apple, Microsoft, Amazon, or your bank (the caller ID is faked). The caller claims your account has been compromised, your device has malware, or a suspicious purchase was made, and they need remote access to "fix" the problem.',
		redFlags: [
			'Legitimate companies never call unsolicited offering tech support',
			'Caller asks you to download remote access software (AnyDesk, TeamViewer, etc.)',
			'Caller ID shows a real company number (it\'s been spoofed)',
			'Claims there\'s a pending charge or security issue that needs immediate resolution'
		],
		examples: [
			{
				text: '"Hello, this is Apple Support. We\'ve detected unusual activity on your Apple ID. To secure your account, please download AnyDesk so we can help you reset your password."',
				whyItWorks: 'The caller ID shows a legitimate Apple number (spoofed). People trust brands and want to protect their accounts, making the request for remote access seem helpful.'
			}
		],
		whatToDo: 'Hang up immediately. Apple, Microsoft, and other legitimate companies never call you unsolicited about account issues. Never give anyone remote access to your computer. If concerned, contact the company directly through their official website.',
	},
	{
		id: 'fake_software_update',
		categoryId: 'tech_support',
		title: 'Fake Browser & Software Updates',
		subtitle: 'Your browser is out of date — update now to stay secure',
		description: 'Browser pop-ups or emails claiming your Chrome, Safari, or other software needs an urgent security update. The "update" is actually malware. These pop-ups often appear full-screen while you\'re browsing and can\'t be easily closed.',
		redFlags: [
			'Software updates happen automatically or through the official app, not via browser pop-ups',
			'Pop-up appears while browsing a website (it\'s an ad, not from your browser)',
			'Pop-up appears full-screen and can\'t be easily closed',
			'Update button downloads an .exe or .dmg file instead of opening settings'
		],
		examples: [
			{
				text: '"Google Chrome: Your version is out of date! Click here to update to the latest version now. Warning: Your computer is vulnerable to attacks without the latest security patches."',
				whyItWorks: 'People know browser updates are important for security, so the request feels legitimate. The pop-up mimics Chrome\'s design and color scheme to look authentic.'
			}
		],
		whatToDo: 'Never download browser updates from pop-up ads. Chrome and Safari update themselves automatically. If you want to check, open your browser\'s settings menu and look for "About Chrome" or "About Safari."'
	},

	// ── Subscription & Renewal ──────────────────────────────────────────
	{
		id: 'fake_renewal',
		categoryId: 'subscription',
		title: 'Fake Subscription Renewals',
		subtitle: 'Your membership is expiring — renew now!',
		description: 'Emails pretending to be from streaming services, software companies, or retailers claiming your subscription will renew at a high price unless you cancel. Some create urgency with countdown timers.',
		redFlags: [
			'Sender domain does not match the claimed company',
			'Pressure to cancel within a very short time window',
			'Renewal price far higher than what you actually pay (or were told you pay)',
			'Links lead to unfamiliar domains, not the official company site'
		],
		examples: [
			{
				text: '"Your Amazon Prime membership will renew at $299.99 in 48 hours. To cancel, go to prime-cancel-amazon.tk/cancel."',
				whyItWorks: 'Creates financial urgency with a large dollar amount and short deadline. The domain looks legitimate until you notice the fake TLD.'
			}
		],
		whatToDo: 'Log into your account through the official website or app directly. If you have an active subscription, it will show there regardless of what the email says.'
	},
	{
		id: 'fake_insurance',
		categoryId: 'subscription',
		title: 'Fake Insurance Renewals',
		subtitle: 'Your auto/home insurance is expiring — renew today',
		description: 'Emails that look like they come from your insurance company (State Farm, GEICO, Progressive, etc.), claiming your policy is expiring and you need to renew. The renewal page is a phishing site designed to steal your payment information.',
		redFlags: [
			'Sender email comes from a domain slightly different from the real insurer',
			'Policy details in the email don\'t match your actual coverage',
			'Renewal link goes to a suspicious URL, not your insurer\'s website',
			'Asks for information you\'ve already provided (full DOB, SSN, bank routing numbers)'
		],
		examples: [
			{
				text: '"Your State Farm auto insurance policy #SF-882947 expires in 7 days. Renew now at statefarm-renew.com to avoid a lapse in coverage and a $200 late fee."',
				whyItWorks: 'Fear of losing insurance coverage is a strong motivator. The fake domain is one character different from the real one, which most people won\'t notice.'
			}
		],
		whatToDo: 'Log in to your insurance company\'s official website or app directly to check your policy status. Never click renewal links in unsolicited emails. If you\'re unsure, call your agent using a number from your policy documents.'
	},
	{
		id: 'software_license_expiry',
		categoryId: 'subscription',
		title: 'Software License "Expiry" Warnings',
		subtitle: 'Your Adobe / Microsoft 365 / Norton license expires in 24 hours',
		description: 'Emails or pop-up warnings claiming your software license is about to expire and you must renew immediately. Some claim you\'ll lose access to all your files if you don\'t act. The "renewal" page steals your credit card information.',
		redFlags: [
			'Software companies send renewal notices through their own platform, not random emails',
			'Urgency language with countdown timers or "last chance" warnings',
			'Renewal price is significantly different from what you\'ve been charged',
			'Pop-ups that appear while you\'re using the software (they\'re browser ads, not from the program)'
		],
		examples: [
			{
				text: '"URGENT: Your Microsoft 365 license expires in 24 hours. All your files will be locked. Renew now for $89.99 at office365-renewal.com before it\'s too late."',
				whyItWorks: 'The threat of losing access to your files (documents, photos) creates panic. People who rely on these programs daily are especially vulnerable.'
			}
		],
		whatToDo: 'Check your subscription status by signing in to the software company\'s official account portal. Microsoft, Adobe, and Norton never threaten to lock your files via email. Your files are stored locally and are safe regardless of subscription status.'
	},

	// ── Investment & Crypto ─────────────────────────────────────────────
	{
		id: 'crypto_scam',
		categoryId: 'investment',
		title: 'Cryptocurrency Investment Scams',
		subtitle: 'Double your money in 30 days!',
		description: 'Unsolicited messages offering guaranteed investment returns, often involving cryptocurrency. They may be from "financial advisors" on social media or dating apps.',
		redFlags: [
			'Guaranteed returns (no real investment guarantees anything)',
			'Pressure to invest quickly before the opportunity expires',
			'Unverifiable "advisor" with no licensed credentials',
			'Cryptocurrency platforms not registered with the SEC or CFTC'
		],
		examples: [
			{
				text: '"I\'ve been making 300% returns on my crypto investments. This exclusive platform is only open to a few people right now. Invest $500 and get $2000 in 30 days."',
				whyItWorks: 'Promises extraordinary returns with no risk. If it sounds too good to be true, it absolutely is.'
			}
		],
		whatToDo: 'If an investment opportunity guarantees returns, walk away. Legitimate investments always carry risk. Verify any "advisor" with your state securities regulator before sending money anywhere.',
	},
	{
		id: 'fake_trading_platform',
		categoryId: 'investment',
		title: 'Fake Trading Platforms/Apps',
		subtitle: 'Download our app — see profits grow, then try to withdraw',
		description: 'Scammers create sophisticated-looking trading apps and websites that look like legitimate investment platforms. You deposit money, see fake profits grow on screen, but when you try to withdraw, you\'re told you must pay "taxes" or "fees" first. The money is gone.',
		redFlags: [
			'Platform is not registered with the SEC, FINRA, or CFTC',
			'You were recruited through social media, a dating app, or a group chat',
			'Withdrawal requests are blocked with demands for more payments ("taxes", "fees")',
			'The platform shows unrealistically consistent gains'
		],
		examples: [
			{
				text: '"Download TradeMax Pro — our AI-powered trading platform has generated an average of 15% monthly returns for our users. First-time depositors get a bonus of $500 in trading credits."',
				whyItWorks: 'The platform looks professional and shows real-time (but fake) profit numbers. Victims watch their "balance" grow, building trust before the scammer asks for more deposits.'
			}
		],
		whatToDo: 'Before using any trading platform, verify it\'s registered with the SEC (sec.gov/investor) and FINRA (brokercheck.finra.org). If you can\'t verify the platform, it\'s not legitimate. Never send money to an unregistered investment platform.',
	},
	{
		id: 'pump_and_dump',
		categoryId: 'investment',
		title: 'Pump-and-Dump Groups',
		subtitle: 'Join our exclusive group — we know which coins will 10x',
		description: 'Scammers create Telegram, WhatsApp, or Discord groups where they "share insider tips" about stocks or cryptocurrencies about to skyrocket. The group members (mostly bots) create excitement. In reality, the scammers have already bought the asset and are counting on group members to drive up the price so they can sell at a profit.',
		redFlags: [
			'Anonymous "gurus" with no verifiable track record',
			'Focus on obscure, low-volume coins or penny stocks',
			'Group members unanimously agree the asset will explode (they\'re paid shills)',
			'Urgency to buy "before it\'s too late" or "before we tell everyone"'
		],
		examples: [
			{
				text: '"Hey guys, we just got wind of a new coin called MoonShot (MSH). It\'s listed on 3 exchanges and about to be added to Coinbase. Get in now — this will easily 10x this week. Don\'t tell anyone outside the group."',
				whyItWorks: 'Creates exclusivity ("don\'t tell anyone") and FOMO. The group chat is filled with excited messages from bots, making the opportunity seem real and time-sensitive.'
			}
		],
		whatToDo: 'Be extremely skeptical of investment tips from anonymous sources in group chats. The SEC warns that pump-and-dump schemes are one of the most common forms of securities fraud. If someone is telling you to buy quickly, they\'re probably about to sell.'
	},

	// ── Family Emergency ────────────────────────────────────────────────
	{
		id: 'grandparent_scam',
		categoryId: 'family_emergency',
		title: 'Grandparent Scam',
		subtitle: "Grandma is in trouble — send money!",
		description: 'Scammers pretend to be a grandchild or family member in an emergency. They claim to have been arrested, hospitalized, or stranded and need money sent quickly.',
		redFlags: [
			'Family member calls or texts asking for money but won\'t answer regular questions',
			'Insistence on sending money via gift cards, wire transfer, or cryptocurrency',
			'Asks you not to tell other family members ("this is between us")',
			'Different phone number than the person normally uses'
		],
		examples: [
			{
				text: '"Hi Grandma! It\'s me, Tommy. I got into trouble at college and need $500 sent right away through Walmart gift cards. Please don\'t tell anyone — they will kick me out!"',
				whyItWorks: 'Uses emotional manipulation (family member in distress), urgency ("right away"), and secrecy ("don\'t tell anyone") to prevent verification.'
			}
		],
		whatToDo: 'Call your family member directly on their regular phone number. If they can\'t answer, call another family member to verify. Never send money through gift cards or wire transfers at a relative\'s request without confirming first.',
	},
	{
		id: 'hospital_scam',
		categoryId: 'family_emergency',
		title: 'Fake Hospital/Doctor Calls',
		subtitle: 'Your child was in an accident — we need money for treatment',
		description: 'Scammers call claiming to be a doctor or hospital staff member, saying a family member has been injured in an accident and is being treated at the hospital. They ask for money for treatment, surgery, or room deposits.',
		redFlags: [
			'Hospitals do not demand payment over the phone for emergency treatment',
			'Caller won\'t let you speak to the patient, nurse, or hospital administrator',
			'Insists on immediate payment via wire transfer, gift cards, or cryptocurrency',
			'Cannot provide verifiable hospital name, doctor name, or room number'
		],
		examples: [
			{
				text: '"Hello, this is Dr. Williams from City General Hospital. Your daughter was involved in a car accident and is in surgery. We need $2,000 deposited now for her room and medications. Please wire the money as soon as possible."',
				whyItWorks: 'The image of a family member in an accident and surgery triggers immediate panic. Parents want to do anything to help, even before confirming the situation is real.'
			}
		],
		whatToDo: 'Ask for the hospital\'s name and call it directly using a number from their official website, not one the caller provides. Ask to speak to the patient, their nurse, or the hospital billing department. In the US, emergency rooms treat patients regardless of ability to pay.'
	},
	{
		id: 'voicemail_impersonation',
		categoryId: 'family_emergency',
		title: 'Voicemail Impersonation',
		subtitle: 'This is Sarah — I\'m at the hospital, please call me back',
		description: 'You receive a voicemail from an unfamiliar number, but the voice sounds exactly like your child, grandchild, or other family member. They say they\'re in trouble, borrowed a phone, and need you to call them back ASAP.',
		redFlags: [
			'AI voice cloning technology can now replicate voices from social media photos',
			'Urgency combined with secrecy ("call me back on this number, don\'t tell anyone")',
			'Family member has a normal phone that should be accessible',
			'Requests money, gift cards, or personal information when you call back'
		],
		examples: [
			{
				text: '"Hi Mom, it\'s Sarah. I know this isn\'t my number — I borrowed this phone. I\'m okay but I need your help. I\'m at the airport and I need $200 for a plane ticket home. Please call me back on this number. Love you."',
				whyItWorks: 'Hearing a loved one\'s voice (even a cloned one) triggers an emotional response. The casual tone ("I\'m okay") lowers suspicion, while the request creates urgency.'
			}
		],
		whatToDo: 'Call your family member on their known phone number. If it\'s really them, they\'ll be able to explain. Create a family code word that only real family members know. If the person on the other end asks for money, it\'s a scam. Legitimate emergencies don\'t work that way.'
	},

	// ── Romance Scams ───────────────────────────────────────────────────
	{
		id: 'romance_scam',
		categoryId: 'romance',
		title: 'Online Romance Scams',
		subtitle: 'I found love online — they need help with money',
		description: 'Scammers build romantic relationships online, then fabricate emergencies requiring financial help. They may spend months building trust before asking for money.',
		redFlags: [
			'New relationship that moves very quickly emotionally',
			'Someone you\'ve never met in person asking for money',
			'Their "emergency" always involves wire transfers or gift cards',
			'Video calls are always "hard to arrange" but photos are available'
		],
		examples: [
			{
				text: '"I love you so much, but I need your help. My bank account is frozen and I can\'t afford the hospital bill. Can you send $300 through Western Union? I promise I\'ll pay you back."',
				whyItWorks: 'Love + desperation = powerful combination that makes rational thinking very difficult.'
			}
		],
		whatToDo: 'Never send money to someone you haven\'t met in person. If a romantic interest asks for money, they are scamming you regardless of how genuine the relationship feels.',
	},
	{
		id: 'pig_butchering',
		categoryId: 'romance',
		title: '"Pig Butchering" Crypto Romance',
		subtitle: 'I have an investment opportunity — you\'ll love the returns',
		description: 'A blend of romance scam and investment fraud. After building trust (sometimes over months), the scammer "casually" mentions their success with cryptocurrency or stock trading. They encourage you to invest on a specific platform (which they control). You see fake profits, invest more, then can\'t withdraw anything.',
		redFlags: [
			'New "friend" or romantic interest brings up investing unprompted',
			'Recommends a specific trading platform you\'ve never heard of',
			'Shares screenshots of big profits to build credibility',
			'Offers to "help" you invest or even invest on your behalf'
		],
		examples: [
			{
				text: '"By the way, I\'ve been investing in crypto through this platform and I\'ve made over $50,000 in the last few months. I set up an account for you — you should see a lot of growth. The more you invest, the better the returns."',
				whyItWorks: 'Combines the emotional bond of a relationship with the financial appeal of easy money. Victims are called "pigs" and the buildup is called "fatting," and the final loss is the "butchering."'
			}
		],
		whatToDo: 'Never invest money on a platform recommended by someone you met online. Verify any investment platform with the SEC and FINRA. If a romantic interest is pushing you to invest, it\'s a scam.',
	},
	{
		id: 'military_romance',
		categoryId: 'romance',
		title: 'Military Romance Scams',
		subtitle: 'I\'m a soldier overseas — I need money to see you',
		description: 'Scammers pose as military personnel deployed overseas, building romantic relationships through emails or dating sites. Once trust is established, they fabricate reasons they need money: supplies, travel expenses, hotel bills, or medical emergencies.',
		redFlags: [
			'Claims to be deployed overseas but communication is inconsistent',
			'Profile photos are stolen military stock photos (searchable online)',
			'Requests money for hotel stays, food, gifts, or travel to visit you',
			'Asks you to open a PO Box or receive packages on their behalf'
		],
		examples: [
			{
				text: '"Dear, I\'ve been deployed overseas for 6 months now. I\'ve fallen deeply in love with you through our emails. I need $500 for a hotel when I get leave to visit you. Can you help me? I\'ll pay you back as soon as I see you."',
				whyItWorks: 'Military service inspires respect and trust. The deployment story explains why they can\'t video chat or meet in person. Victims feel they\'re helping a hero.'
			}
		],
		whatToDo: 'Active-duty military members are paid and provided for by the military. They don\'t need money from people they met online. Reverse-image-search any profile photos. Report a fake service member at ic3.gov and ReportFraud.ftc.gov.',
	},

	// ── Employment Scams ────────────────────────────────────────────────
	{
		id: 'fake_job',
		categoryId: 'employment',
		title: 'Fake Job Offers',
		subtitle: 'Work from home — earn $5,000/week!',
		description: 'Job offers that seem perfect for your skills but require you to pay for training materials, background checks, or equipment upfront. Or they collect your personal data (SSN, bank info) for identity theft.',
		redFlags: [
			'No interview process or extremely brief screening',
			'Requires payment for anything before starting work',
			'Salary far exceeds market rate for the position described',
			'Company has no online presence or only recently created website'
		],
		examples: [
			{
				text: '"Congratulations! You\'ve been selected for a remote data entry position paying $45/hour. To begin, pay a $75 processing fee for your work-from-home kit."',
				whyItWorks: 'High pay for minimal effort appeals directly to financial need, and the small "processing fee" seems like a reasonable investment.'
			}
		],
		whatToDo: 'Legitimate employers never ask you to pay money. Research the company thoroughly, verify the job posting on their official career page, and never send personal information or money before signing an employment contract.'
	},
	{
		id: 'fake_paycheck',
		categoryId: 'employment',
		title: 'Fake Paycheck Cashing Scams',
		subtitle: 'We\'ve sent you a check for equipment — deposit it and send the surplus',
		description: 'After being "hired," you receive a check from your "employer" to buy equipment or software. You\'re told to deposit the full amount, keep what you need, and wire the rest back to the company. The check bounces weeks later, and you\'re responsible for the full amount.',
		redFlags: [
			'Employer sends you a check and asks you to wire money back',
			'Check amount is more than expected ("keep the difference for supplies")',
			'Urgency to wire money back quickly before the check clears',
			'Communication shifts to text messaging or encrypted apps (Signal, Wire)'
		],
		examples: [
			{
				text: '"Here\'s your first paycheck for $4,750. Deposit it today and wire $2,000 back to our equipment vendor. Keep the rest for your home office setup. We need the wire sent by end of day."',
				whyItWorks: 'The deposited check shows as "available balance" before it actually clears, making it seem real. Victims think they\'ve been paid and are happy to comply.'
			}
		],
		whatToDo: 'Never wire money back to an "employer." Legitimate companies buy their own equipment. If a check seems too large or the situation feels unusual, contact your bank. When the check bounces (and it will), you\'re liable for the full amount, not just what you wired.',
	},
	{
		id: 'data_entry_scam',
		categoryId: 'employment',
		title: 'Check Writing / Data Entry Scams',
		subtitle: 'Easy work-from-home — $50/hr, no experience needed',
		description: 'Job postings for "data entry," "virtual assistant," or "product tester" positions that require no experience and pay far above market rate. After "hiring," they collect your SSN, bank account information, and sometimes a background check fee, then disappear or use your information for identity theft.',
		redFlags: [
			'Position requires zero qualifications but pays $40–60/hour',
			'Hired within hours of applying, often without any real interview',
			'Asks for bank account info, SSN, or driver\'s license before any work begins',
			'Job posting has grammatical errors or vague job descriptions'
		],
		examples: [
			{
				text: '"REMOTE WORK — Data Entry Specialist — $50/hour — No Experience. Start immediately. Send your SSN and bank routing number for payroll setup. Training starts tomorrow."',
				whyItWorks: 'The combination of high pay, no experience, and immediate start is irresistible to someone job hunting. The urgency skips the verification step.'
			}
		],
		whatToDo: 'Real jobs require real interviews. Never give your SSN or bank information before you\'ve verified the employer. Research the company on the BBB website, LinkedIn, and Glassdoor. If it sounds too good to be true, it is.'
	},

	// ── Lottery Scams ───────────────────────────────────────────────────
	{
		id: 'lottery_scam',
		categoryId: 'lottery_winner',
		title: 'Fake Lottery & Prize Notifications',
		subtitle: 'You won $1 million! Just pay the fee!',
		description: 'Messages telling you won a lottery, sweepstakes, or prize you never entered. You must pay "taxes," "processing fees," or "customs duties" to claim your winnings.',
		redFlags: [
			'You never entered any contest but somehow won',
			'You must pay money to receive money (real lotteries deduct fees from winnings)',
			'Payment required via gift cards, wire transfer, or cryptocurrency',
			'Personal information you provided was never made public yet they know your details'
		],
		examples: [
			{
				text: '"CONGRATULATIONS! You have been selected as the winner of the International Lottery! Your prize of $1,000,000 is ready. Please send a processing fee of $250 to claim."',
				whyItWorks: 'The sheer amount of money promised makes rational thinking difficult. Combined with urgency and a small "processing fee," it appeals to greed and hope.'
			}
		],
		whatToDo: 'You cannot win a lottery you did not enter. Real lotteries never ask you to pay fees upfront. Ignore the message and delete it immediately.'
	},
	{
		id: 'social_media_giveaway',
		categoryId: 'lottery_winner',
		title: 'Fake Social Media Giveaways',
		subtitle: 'You won the iPhone 16 Pro — verify your address to claim!',
		description: 'Notifications, direct messages, or comments on social media platforms (Instagram, X/Twitter, Facebook) claiming you\'ve won a giveaway, contest, or prize. Fake accounts impersonate brands like Apple, Tesla, or Samsung, offering free products if you just "verify" your shipping details.',
		redFlags: [
			'The account has fewer followers than the real brand (or slightly altered username)',
			'Giveaway link uses a free form service (Google Forms, Bitly) instead of the brand\'s site',
			'Asks for personal information beyond a shipping address',
			'You didn\'t enter any contest but were "randomly selected"'
		],
		examples: [
			{
				text: '"@apple: CONGRATULATIONS! You\'ve been selected as our monthly giveaway winner! Claim your free iPhone 16 Pro Max by verifying your address at apple-giveaway-winner.com. Limited time only!"',
				whyItWorks: 'Social media is full of real giveaways, so fake ones blend in. The promise of a free high-value product is irresistible, and the fake domain looks convincing enough.'
			}
		],
		whatToDo: 'Check the account carefully and compare the username character by character. Verified badges can be stolen or bought, so a checkmark is no proof an account is official. Apple, Tesla, and other major brands never conduct giveaways via DMs. If in doubt, go to the brand\'s official website and check for the promotion there.',
	},
	{
		id: 'inheritance_scam',
		categoryId: 'lottery_winner',
		title: 'Inheritance Scams',
		subtitle: 'A distant relative has left you an inheritance — pay legal fees to claim',
		description: 'Emails from "lawyers" or "notaries" claiming a distant relative or deceased acquaintance has left you a large inheritance. To receive the money, you must pay upfront "legal fees," "taxes," or "court costs." The inheritance doesn\'t exist.',
		redFlags: [
			'You\'ve never heard of the relative or estate they mention',
			'Large sum of money ($500,000+) with a relatively small "fee" ($3,000)',
			'Lawyer is located in a different country from where you live',
			'Payment requested via wire transfer to an offshore account'
		],
		examples: [
			{
				text: '"Dear Sir/Madam, I am Attorney Mensah of Golden Gate Law Firm, Ghana. Your uncle passed away recently and left you an inheritance of $750,000. To process the transfer, we need you to pay legal fees of $4,500. Please wire this amount urgently."',
				whyItWorks: 'The promise of a large inheritance is life-changing. The fee seems small compared to the potential payout. People rationalize: "What if it\'s real?"'
			}
		],
		whatToDo: 'If a stranger contacts you about an inheritance, it\'s a scam. Real estates are handled through probate courts, and lawyers will verify your identity through proper legal channels, not by asking for wire transfers. Delete the message and move on.'
	},

	// ── AI & QR Code entries added to existing categories ──────────────

	{
		id: 'quishing_qr_code',
		categoryId: 'package_delivery',
		title: 'QR Code Phishing ("Quishing")',
		subtitle: 'That sticker on the parking meter could be stealing your data',
		description: 'Scammers place fake QR code stickers over legitimate ones on parking meters, restaurant menus, package delivery notices, and bus stops. When you scan the code, it takes you to a phishing site designed to look like the real thing.',
		redFlags: [
			'QR code sticker looks newer or placed on top of an older code',
			'Scanning takes you to a URL that doesn\'t match the expected company',
			'The site asks for login credentials, payment info, or personal data',
			'No way to verify who placed the sticker or when'
		],
		examples: [
			{
				text: 'A sticker on your office building\'s parking pay kiosk reads: "New system! Scan to pay parking." Scanning opens a page that looks like the real parking portal but has a slightly different URL.',
				whyItWorks: 'People scan QR codes without checking the destination URL. The parking pay context makes the request feel routine and safe.'
			}
		],
		whatToDo: 'Before entering any information, check the URL that the QR code opens. Does it match the company\'s official website? When in doubt, type the address manually instead of scanning. Never enter passwords or payment info on a site reached via a QR code.',
	},

	{
		id: 'ai_voice_deepfake',
		categoryId: 'family_emergency',
		title: 'AI Voice Cloning & Deepfake Video',
		subtitle: 'The voice on the phone sounds just like your grandchild, but it\'s AI',
		description: 'Scammers use AI technology to clone the voices (and now video faces) of your loved ones. They gather audio from social media posts, family videos, and voice messages.',
		redFlags: [
			'Voice sounds slightly "off": too smooth, robotic edge, or unusual pauses',
			'Background noise on the call used to mask AI artifacts',
			'Immediate request for money combined with "don\'t tell anyone"',
			'Refusal to video chat (or a video chat that also looks slightly unnatural)',
			'Call comes from a number you don\'t recognize, even if the voice is familiar'
		],
		examples: [
			{
				text: 'A voicemail arrives from an unfamiliar number. The voice sounds exactly like your son: "Hi Mom, I\'m in trouble. I borrowed this phone. I need $500 for a hotel. Please call me back on this number. Don\'t tell Dad."',
				whyItWorks: 'Hearing your child\'s voice triggers an emotional response before rational thinking kicks in. The cloned voice is convincing enough to pass in a brief message, especially when you\'re already worried.'
			}
		],
		whatToDo: 'Establish a family code word that only real family members know. If you get an emergency call from an unknown number, hang up and call the person directly on their known number. Remember: a convincing voice is no longer proof of identity.',
	},

	// ── Online Shopping ──────────────────────────────────────────────────

	{
		id: 'social_media_shopping',
		categoryId: 'online_shopping',
		title: 'Social Media Shopping Scams',
		subtitle: 'That designer item at 80% off on Instagram isn\'t real',
		description: 'Fraudulent advertisements on Facebook, Instagram, TikTok, and other platforms promote products that either never arrive or are completely different from what was advertised. Scammers create convincing storefronts with professional photos, fake reviews, and countdown timers.',
		redFlags: [
			'Prices drastically lower than any legitimate retailer (80-90% off retail)',
			'Website domain is brand new or slightly misspelled version of a real brand',
			'Payment accepted only via wire transfer, cryptocurrency, or gift cards',
			'No physical address, customer service phone number, or return policy',
			'Fake countdown timers and "only 3 left!" urgency tactics'
		],
		examples: [
			{
				text: 'An Instagram ad shows AirPods Pro for $29 (normally $249). The site looks professional with customer reviews and a secure checkout badge. You pay via the link, but nothing ever arrives and the website goes dark a week later.',
				whyItWorks: 'The deal seems too good to pass up. The site looks real, the reviews look genuine (they\'re fake), and the urgency ("limited quantity") prevents you from researching the seller.'
			}
		],
		whatToDo: 'If the price seems too good to be true, it is. Research the website on independent review sites (not reviews on the store\'s own site). Use a credit card (not a debit card) for better fraud protection. Legitimate retailers never offer discounts of 80% or more on current products.',
	},

	{
		id: 'fake_online_store',
		categoryId: 'online_shopping',
		title: 'Fake Online Stores and Scam Ads',
		subtitle: 'The top search result for that hard-to-find gift is a store that doesn\'t exist',
		description: 'Scammers build online stores that look real, or copy the website of a real business, then promote them with paid search ads and social media ads. Those ads can appear right next to ads from real companies, or at the very top of your search results. Shoppers who pay may get nothing at all, or hand their payment details to a scammer.',
		redFlags: [
			'A store you\'ve never heard of that turned up in a search ad or a social media ad',
			'A web address that is slightly different from the real company\'s, or a site that copies a real business\'s name and logo',
			'Prices far below other sellers, or a "preorder" for a product that isn\'t out yet',
			'A deposit or full payment required before you can see the item in person',
			'Payment only by wire transfer, gift card, cryptocurrency, or a payment app',
			'Searching the store\'s name with the word "complaint" or "scam" turns up reports from other shoppers'
		],
		examples: [
			{
				text: 'Searching for a sold-out toy, you click the first result: a store you\'ve never heard of that has it in stock at a normal price. You pay and get a confirmation email, then nothing. A few weeks later the site is gone.',
				whyItWorks: 'The ad sat at the top of the results, so the store felt checked and trustworthy. Search engines and social media sites don\'t vet every ad before it runs, and a hard-to-find item makes people less careful about where they buy it.'
			},
			{
				text: 'A dealership website lists the exact truck you want at a good price. The salesperson asks for a deposit by wire transfer to hold it before you visit. The site looks just like the real dealer\'s, but the phone number and payment details belong to a scammer.',
				whyItWorks: 'Copying a real business\'s website borrows its reputation. A deposit to "hold" a good deal feels normal, and a wire transfer is very hard to get back once it\'s sent.'
			}
		],
		whatToDo: 'Go straight to a store by typing a web address you know into your browser, instead of clicking ads. If you\'re not sure about a store, search its name plus "complaint" or "scam" before you buy. Pay with a credit card, which lets you dispute the charge if the item never arrives, and never pay by wire transfer, gift card, or cryptocurrency. Report scam stores to the FTC at ReportFraud.ftc.gov.',
	},

	// ── Healthcare & Medicare ──────────────────────────────────────────

	{
		id: 'medicare_impersonator',
		categoryId: 'healthcare',
		title: 'Fake Medicare Representatives',
		subtitle: 'Your Medicare card has been cancelled — verify now!',
		description: 'Scammers call or text claiming to be from Medicare, the Centers for Medicare & Medicaid Services (CMS), or a "Medicare eligibility specialist." They claim your card has been compromised, your benefits will be suspended, or you qualify for an exclusive plan upgrade. They want your Medicare number, Social Security number, or bank information.',
		redFlags: [
			'Medicare will never call you unsolicited asking for your Medicare number',
			'Caller ID shows "Medicare" or a government number (it\'s spoofed)',
			'Threats that your coverage or benefits will be cancelled',
			'Pressure to act immediately during "open enrollment" or "system updates"',
			'Caller knows your name or zip code (your information was leaked elsewhere)'
		],
		examples: [
			{
				text: '"Hello, this is Sarah from Medicare member services. We\'ve detected that your Medicare card has been compromised in a data breach. To issue a replacement, I need to verify your Social Security number and date of birth."',
				whyItWorks: 'Uses Medicare-specific terminology ("data breach," "replacement card") to sound authentic. The caller ID is spoofed to show a real Medicare number.'
			}
		],
		whatToDo: 'Medicare will never call you asking for your Medicare number or SSN. Hang up and call 1-800-MEDICARE (1-800-633-4227) yourself using the official number. If you\'re concerned about your card, visit medicare.gov directly.',
	},

	{
		id: 'free_medical_equipment',
		categoryId: 'healthcare',
		title: '"Free" Medical Equipment Scams',
		subtitle: 'Claim your free wellness watch / CPAP machine / flu shot!',
		description: 'Emails, texts, or door-to-door offers for "free" medical equipment (wellness watches, CPAP machines, blood pressure monitors, or flu shots) in exchange for your Medicare ID number. The equipment costs the scammer $5-20. Your Medicare number is worth far more, as scammers use it to bill Medicare for services and equipment that were never provided.',
		redFlags: [
			'Requires your Medicare ID number to "qualify" for a free item',
			'Offer comes via email, text, mailer, or door-to-door solicitor',
			'No legitimate company gives away medical equipment for free',
			'The "wellness watch" or device is a cheap gadget worth pennies',
			'Offers seem too generous, especially during Medicare open enrollment (Oct–Dec)'
		],
		examples: [
			{
				text: '"CONGRATULATIONS! As a Medicare beneficiary, you\'ve been selected to receive a FREE Apple Watch Ultra ($799 value) to monitor your health! Simply provide your Medicare number to verify eligibility and claim your watch at free-health-watch.com."',
				whyItWorks: 'The promise of a high-value free item appeals to generosity and curiosity. Medicare beneficiaries are targeted because scammers know they have valid Medicare numbers to exploit for fraudulent billing.'
			}
		],
		whatToDo: 'Never give your Medicare number in exchange for a "free" item. Medicare does not give away watches, equipment, or gifts. Report these offers to Medicare at 1-800-MEDICARE or to the HHS Office of Inspector General at oig.hhs.gov.'
	},

	{
		id: 'prescription_drug_scam',
		categoryId: 'healthcare',
		title: 'Fake Pharmacy & Prescription Scams',
		subtitle: 'We need your insurance info for prior authorization',
		description: 'Calls or texts claiming to be from your pharmacy or doctor\'s office, saying your prescription needs "prior authorization," "insurance verification," or has been "flagged for review." The scammer asks for your insurance card details, credit card information, or personal information under the guise of processing your medication.',
		redFlags: [
			'Your pharmacy will never call asking for your credit card or full insurance details',
			"Caller can't provide your doctor's name or prescription details",
			'Pressure to provide information immediately or your medication will be delayed',
			'Caller asks you to read information from your insurance card',
			'Phone number doesn\'t match your pharmacy\'s official number'
		],
		examples: [
			{
				text: '"Hi, this is CVS Pharmacy. We\'re calling about your prescription for metformin. We need to verify your insurance information and get a credit card on file for your copay. Can you read me the numbers on the back of your insurance card?"',
				whyItWorks: 'Uses a common medication name to seem legitimate. People are concerned about their medications and want to ensure they don\'t miss a refill. The pharmacy name (spoofed) adds trust.'
			}
		],
		whatToDo: 'Hang up and call your pharmacy directly using the number on your prescription bottle or their official website. Pharmacies have your insurance information on file. They don\'t need you to provide it over the phone.'
	},

	// ── Recovery Scams ─────────────────────────────────────────────────

	{
		id: 'fund_recovery_scam',
		categoryId: 'recovery',
		title: 'Fund Recovery Services',
		subtitle: 'We can recover your lost money — for a fee',
		description: 'After you\'ve lost money to a scam, recovery scammers contact you posing as private investigators, cybersecurity experts, or "fund recovery specialists." They promise to trace and recover your stolen funds for an upfront "investigation fee" or "service fee." The recovery service doesn\'t exist, and the fee is the scam.',
		redFlags: [
			'The recovery service contacts you before you\'ve hired them',
			'Upfront fees required before any "investigation" begins',
			'Guarantees they can recover your money (no one can guarantee this)',
			'Payment requested via cryptocurrency, wire transfer, or gift cards',
			'Company has no verifiable physical address or business license'
		],
		examples: [
			{
				text: '"We noticed you filed a complaint about investment fraud. Our team has successfully recovered funds for 200+ victims. For a one-time fee of $1,500, we can trace and recover your lost crypto. 95% success rate."',
				whyItWorks: 'You\'ve already been scammed and are desperate to get your money back. The "95% success rate" (unverifiable) and specific numbers ("200+ victims") create an illusion of legitimacy. The fee seems small compared to what you lost.'
			}
		],
		whatToDo: 'Free resources for fraud recovery already exist: the FBI IC3 (ic3.gov), the FTC (reportfraud.ftc.gov), and your state Attorney General. Anyone charging you to recover scam losses is operating a second fraud.',
	},

	{
		id: 'fake_fbi_recovery',
		categoryId: 'recovery',
		title: 'Fake FBI / IC3 Recovery Agents',
		subtitle: 'This is Agent Williams from the FBI — we can trace your stolen funds',
		description: 'Scammers impersonate FBI agents or Internet Crime Complaint Center (IC3) staff, sometimes using AI-generated video calls with deepfake faces. They may already know how much you lost or that you filed a complaint, which makes them seem credible. They promise to investigate your case and recover funds, then request "secure account deposits" or "investigation fees."',
		redFlags: [
			'IC3 never contacts people by phone, email, or social media',
			'IC3 does not have a "recovery division" that charges fees',
			'Caller mentions details of your loss to prove the call is real',
			'AI-generated video calls with fake FBI badges or backgrounds',
			'Requests payment via cryptocurrency to a "secure government account"'
		],
		examples: [
			{
				text: '"This is Special Agent Williams with the FBI Internet Crime Complaint Center. I\'m calling about your complaint #IC2025-XXXX. We\'ve traced the funds to an offshore account. To secure them, you need to deposit $3,000 into a secure holding account. I\'ll show you our FBI credentials on video."',
				whyItWorks: 'The caller seems to know about your case, sometimes because the same criminals took the money, so the call feels legitimate. The video call with a convincing (but AI-generated) FBI badge adds to the deception.'
			}
		],
		whatToDo: 'Hang up or stop replying. The FBI never charges a fee to recover money. If you just sent money to a scammer, call your bank right away and ask it to reverse the payment, then file a report at ic3.gov, typed in yourself. The FBI can sometimes freeze a transfer when it\'s reported quickly.',
	},

	{
		id: 'fake_law_firm_recovery',
		categoryId: 'recovery',
		title: 'Fake Law Firm Recovery Scams',
		subtitle: 'Our law firm specializes in cryptocurrency recovery — send a retainer',
		description: 'Criminals create fake law firms with professional websites, LinkedIn profiles, and fabricated client testimonials. They advertise on social media and search engines, targeting people who have lost money to investment or crypto scams. They request a "retainer fee" (often in cryptocurrency) and then disappear or pressure you for more payments.',
		redFlags: [
			'Law firm website was created recently (check domain registration dates)',
			'Attorneys are not licensed in any U.S. state (verify with your state bar)',
			'Retainer requested via cryptocurrency or wire transfer, not by check or credit card',
			'No physical office address, or the address is a virtual office',
			'Guarantees specific recovery amounts or timelines'
		],
		examples: [
			{
				text: '"Meridian Recovery Partners has recovered over $40 million in lost cryptocurrency for our clients. Our blockchain forensic team can trace your funds. Initial retainer: $5,000 (accepted via Bitcoin or Ethereum). Success fee: 20% of recovered funds."',
				whyItWorks: 'The law firm looks professional with a polished website, case studies, and attorney bios. The specific dollar amount ($40 million recovered) sounds impressive. Requesting crypto as a retainer is unusual for a real law firm but victims may not realize this is a red flag.'
			}
		],
		whatToDo: 'Verify any law firm with your state bar association before paying anything. Real attorneys accept retainers by check, wire to a verified trust account, or credit card, not cryptocurrency.',
	},
	{
		id: 'fake_charity',
		categoryId: 'charity',
		title: 'Fake Charities and Disaster Relief Scams',
		subtitle: 'Families lost everything in the flood. Please give today.',
		description: 'Scammers pose as charities, especially after a disaster and at the end of the year, when many people give. They use names that sound like well-known charities, impersonate real charities on crowdfunding sites, or call to thank you for a pledge you never made. The donations go to them, not to the cause.',
		redFlags: [
			'A name that sounds like a well-known charity, but isn\'t quite the same',
			'Pressure to give right away, especially over the phone',
			'Thanks for a pledge you don\'t remember making',
			'Asks you to pay only by cash, gift card, wire transfer, cryptocurrency, or a payment app',
			'A charity that seems to have appeared overnight after a disaster or a news story',
			'A prize or sweepstakes entry promised in return for a donation'
		],
		examples: [
			{
				text: '"Hi, I\'m calling from the veterans\' relief fund to thank you for your pledge last year. Can we count on you for $50 again today? The quickest way is a gift card or a payment app."',
				whyItWorks: 'Thanking you for a past pledge makes it feel like you already know them, and a cause like veterans is hard to turn down. Real charities accept checks and credit cards, and they don\'t mind if you take time to look them up first.'
			},
			{
				text: '"Hurricane victims need your help tonight. Families have lost everything. Give $25 now at hurricane-relief-families.org"',
				whyItWorks: 'After a disaster, people want to help quickly, and scammers count on that. A new website with an emotional story but no details about who runs it or how the money is used is a warning sign.'
			}
		],
		whatToDo: 'Take your time. Before you give, search the charity\'s name plus "complaint," "review," "rating," or "scam," and look it up with BBB Wise Giving Alliance (Give.org) or Charity Watch. Donate through the charity\'s own website, typed in yourself, and pay by credit card or check, which are the safest ways to give. If someone asks you to donate by text, confirm the number on the charity\'s website. Report charity scams to the FTC at ReportFraud.ftc.gov and to your state\'s charity regulator, which you can find at nasconet.org.'
	}
];

// Helper: get entries by category
export function getEntriesByCategory(categoryId: CategoryID): ScamopediaEntry[] {
	return entries.filter(e => e.categoryId === categoryId);
}

// ── Search ──────────────────────────────────────────────────────────

// Words people type that the articles phrase differently. Each key also
// matches the words in its list.
const SEARCH_SYNONYMS: Record<string, string[]> = {
	grandson: ['grandchild', 'grandparent'],
	granddaughter: ['grandchild', 'grandparent'],
	grandkid: ['grandchild', 'grandparent'],
	grandkids: ['grandchild', 'grandparent'],
	grandchildren: ['grandchild', 'grandparent'],
	grandma: ['grandparent'],
	grandpa: ['grandparent'],
	grandmother: ['grandparent'],
	grandfather: ['grandparent'],
	bitcoin: ['crypto'],
	ssn: ['social security'],
	sms: ['text'],
	'e-mail': ['email'],
	ezpass: ['e-zpass'],
	cashapp: ['cash app'],
	donation: ['donat'],
	donations: ['donat']
};

function escapeRegExp(s: string): string {
	return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Everything a reader can see about an entry, including its category, as one lowercase string. */
function searchText(e: ScamopediaEntry): string {
	const category = categories.find((c) => c.id === e.categoryId);
	return [
		e.title,
		e.subtitle,
		e.description,
		...e.redFlags,
		...e.examples.flatMap((ex) => [ex.text, ex.whyItWorks]),
		e.whatToDo,
		category?.title ?? '',
		category?.description ?? ''
	]
		.join(' ')
		.toLowerCase();
}

/**
 * Finds entries that match every word of the query. A word matches when some
 * word in the entry starts with it, or when one of its synonyms does: "check"
 * matches "checks", but "irs" doesn't match "first" and "ups" doesn't match
 * "pop-ups". Entries whose title matches come first; otherwise the original
 * order is kept.
 */
export function searchEntries(query: string): ScamopediaEntry[] {
	const words = query
		.toLowerCase()
		.split(/\s+/)
		.map((w) => w.replace(/^[^\p{L}\p{N}$]+|[^\p{L}\p{N}]+$/gu, ''))
		.filter(Boolean);
	if (words.length === 0) return [];

	const patterns = words.map((w) =>
		[w, ...(SEARCH_SYNONYMS[w] ?? [])].map((term) => new RegExp(`(^|[^\\p{L}\\p{N}-])${escapeRegExp(term)}`, 'u'))
	);
	const matchesWord = (text: string, i: number) => patterns[i].some((re) => re.test(text));

	return entries
		.map((entry, index) => ({ entry, index, text: searchText(entry), title: entry.title.toLowerCase() }))
		.filter(({ text }) => words.every((_, i) => matchesWord(text, i)))
		.map((r) => ({ ...r, score: words.filter((_, i) => matchesWord(r.title, i)).length }))
		.sort((a, b) => b.score - a.score || a.index - b.index)
		.map((r) => r.entry);
}
