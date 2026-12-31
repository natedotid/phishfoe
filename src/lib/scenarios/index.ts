import type { CategoryID } from '../scamopedia/entries';
import { starters } from './starters';

export type ScenarioType = 'email' | 'sms' | 'call' | 'social' | 'web';
export type Difficulty = 1 | 2 | 3;

export interface Scenario {
  id: string;
  type: ScenarioType;
  difficulty: Difficulty;
  category: CategoryID;
  isScam: boolean;
  tags: string[];
  /** Optional link to the most relevant Scamopedia entry for quiz feedback modal */
  scamopediaEntryId?: string;
  renderData: {
    senderName: string;
    senderAddress: string;
    subject: string;
    bodyText: string;
    callMessage?: string;
    toAddress?: string;
    date?: string;
    /** social: the app the message appears in (e.g. 'Facebook Messenger'). web: 'Search results' or 'Web page'. */
    platform?: string;
    /** web search results only: show a "Sponsored" label */
    sponsored?: boolean;
  };
  feedback: {
    explanation: string;
    redFlags: string[];
    takeaway: string;
  };
}

// ─────────────────────────────────────────────────────────────────────
// Helper to keep scenarios concise
// ─────────────────────────────────────────────────────────────────────

// Mapping of scenario IDs to their most relevant Scamopedia entry
const SCAMOPEDIA_MAP: Record<string, string> = {
  // Banking & Finance
  bank_001: 'fake_bank_login',
  bank_002: 'fake_bank_login',
  bank_003: 'fake_bank_login',
  bank_004: 'credit_card_phishing',
  bank_005: 'credit_card_phishing',
  bank_006: 'fake_bank_login',
  bank_008: 'credit_card_phishing',
  bank_009: 'fake_bank_login',
  bank_010: 'fake_bank_login',
  bank_011: 'fake_bank_login',
  bank_012: 'credit_card_phishing',
  bank_013: 'fake_bank_login',
  bank_014: 'fake_bank_login',
  bank_015: 'unauthorized_transfer',
  bank_017: 'fake_bank_login',
  bank_018: 'credit_card_phishing',
  bank_019: 'payment_app_scam',
  // Government Impostors
  gov_001: 'irs_threat',
  gov_002: 'usps_imposter',
  gov_003: 'ssa_suspended',
  gov_004: 'irs_threat',
  gov_005: 'ssa_suspended',
  gov_006: 'irs_threat',
  gov_007: 'irs_threat',
  gov_008: 'irs_threat',
  gov_009: 'ssa_suspended',
  gov_010: 'ssa_suspended',
  gov_011: 'ssa_suspended',
  gov_012: 'ssa_suspended',
  gov_013: 'irs_threat',
  gov_014: 'irs_threat',
  gov_015: 'ssa_suspended',
  gov_016: 'ssa_suspended',
  gov_018: 'usps_imposter',
  gov_019: 'ssa_suspended',
  gov_020: 'irs_threat',
  gov_021: 'irs_threat',
  gov_022: 'usps_imposter',
  // Tech Support
  tech_001: 'virus_warning',
  tech_002: 'spoofed_call',
  tech_003: 'spoofed_call',
  tech_004: 'spoofed_call',
  tech_005: 'spoofed_call',
  tech_006: 'fake_software_update',
  tech_007: 'spoofed_call',
  tech_008: 'fake_software_update',
  tech_009: 'spoofed_call',
  tech_011: 'spoofed_call',
  tech_012: 'spoofed_call',
  tech_013: 'fake_software_update',
  tech_014: 'virus_warning',
  tech_015: 'spoofed_call',
  tech_016: 'spoofed_call',
  // Romance & Friendship
  rom_002: 'pig_butchering',
  rom_003: 'pig_butchering',
  rom_004: 'romance_scam',
  rom_005: 'romance_scam',
  rom_006: 'romance_scam',
  rom_007: 'romance_scam',
  rom_008: 'romance_scam',
  rom_009: 'romance_scam',
  rom_010: 'romance_scam',
  rom_011: 'romance_scam',
  rom_012: 'military_romance',
  rom_013: 'romance_scam',
  rom_014: 'romance_scam',
  // Package Delivery
  pkg_001: 'fake_delivery',
  pkg_002: 'customs_fees',
  pkg_003: 'fake_delivery',
  pkg_004: 'fake_delivery',
  pkg_005: 'customs_fees',
  pkg_006: 'fake_amazon_return',
  pkg_007: 'fake_delivery',
  pkg_008: 'fake_delivery',
  pkg_009: 'fake_delivery',
  pkg_010: 'quishing_qr_code',
  pkg_011: 'fake_delivery',
  pkg_012: 'fake_delivery',
  pkg_013: 'fake_delivery',
  // Lottery & Prize
  lot_001: 'lottery_scam',
  lot_002: 'social_media_giveaway',
  lot_003: 'lottery_scam',
  lot_004: 'lottery_scam',
  lot_005: 'lottery_scam',
  lot_006: 'lottery_scam',
  lot_007: 'social_media_giveaway',
  lot_008: 'social_media_giveaway',
  lot_009: 'social_media_giveaway',
  lot_010: 'inheritance_scam',
  lot_012: 'lottery_scam',
  lot_013: 'social_media_giveaway',
  lot_014: 'lottery_scam',
  // Online Shopping
  lot_011: 'social_media_shopping',
  shop_001: 'social_media_shopping',
  shop_002: 'fake_online_store',
  shop_003: 'social_media_shopping',
  shop_004: 'fake_online_store',
  shop_005: 'fake_online_store',
  shop_006: 'social_media_shopping',
  shop_007: 'fake_online_store',
  // Employment
  emp_001: 'fake_job',
  emp_002: 'data_entry_scam',
  emp_003: 'fake_job',
  emp_004: 'fake_paycheck',
  emp_005: 'fake_job',
  emp_006: 'fake_paycheck',
  emp_007: 'fake_paycheck',
  emp_008: 'fake_job',
  emp_009: 'data_entry_scam',
  emp_010: 'fake_job',
  emp_011: 'data_entry_scam',
  emp_012: 'fake_job',
  emp_013: 'fake_job',
  emp_014: 'fake_job',
  emp_015: 'fake_job',
  // Family Emergencies
  fam_001: 'grandparent_scam',
  fam_002: 'ai_voice_deepfake',
  fam_003: 'grandparent_scam',
  fam_004: 'voicemail_impersonation',
  fam_005: 'hospital_scam',
  fam_006: 'hospital_scam',
  fam_007: 'grandparent_scam',
  fam_008: 'ai_voice_deepfake',
  fam_009: 'grandparent_scam',
  fam_011: 'hospital_scam',
  fam_012: 'grandparent_scam',
  fam_014: 'hospital_scam',
  // Investment & Crypto
  inv_001: 'crypto_scam',
  inv_002: 'fake_trading_platform',
  inv_003: 'pump_and_dump',
  inv_004: 'pump_and_dump',
  inv_005: 'pig_butchering',
  inv_006: 'fake_trading_platform',
  inv_007: 'crypto_scam',
  inv_008: 'crypto_scam',
  inv_009: 'fake_trading_platform',
  inv_010: 'crypto_scam',
  inv_011: 'crypto_scam',
  inv_013: 'crypto_scam',
  inv_014: 'crypto_scam',
  inv_015: 'crypto_scam',
  // Subscription & Renewal
  sub_001: 'fake_renewal',
  sub_002: 'fake_renewal',
  sub_003: 'fake_renewal',
  sub_004: 'software_license_expiry',
  sub_005: 'fake_renewal',
  sub_006: 'fake_insurance',
  sub_007: 'software_license_expiry',
  sub_008: 'fake_renewal',
  sub_009: 'fake_insurance',
  sub_011: 'fake_renewal',
  sub_012: 'fake_renewal',
  sub_013: 'fake_renewal',
  // Healthcare & Medicare
  hc_001: 'medicare_impersonator',
  hc_002: 'medicare_impersonator',
  hc_003: 'free_medical_equipment',
  hc_004: 'prescription_drug_scam',
  hc_005: 'prescription_drug_scam',
  hc_006: 'free_medical_equipment',
  hc_007: 'medicare_impersonator',
  hc_008: 'medicare_impersonator',
  hc_009: 'prescription_drug_scam',
  hc_010: 'prescription_drug_scam',
  hc_011: 'prescription_drug_scam',
  hc_012: 'medicare_impersonator',
  // Recovery Scams
  rec_001: 'fake_fbi_recovery',
  rec_002: 'fund_recovery_scam',
  rec_003: 'fake_fbi_recovery',
  rec_004: 'fake_law_firm_recovery',
  rec_005: 'fund_recovery_scam',
  rec_006: 'fund_recovery_scam',
  rec_007: 'fund_recovery_scam',
  rec_008: 'fund_recovery_scam',
  // Charity & Disaster Relief
  char_001: 'fake_charity',
  char_002: 'fake_charity',
  char_003: 'fake_charity',
  char_004: 'fake_charity',
  char_005: 'fake_charity',
  char_006: 'fake_charity',
  char_007: 'fake_charity',
  char_008: 'fake_charity',
};

function s(id: string, type: ScenarioType, diff: Difficulty, cat: CategoryID, scam: boolean, renderData: Scenario['renderData'], feedback: Scenario['feedback'], scamopediaEntryId?: string): Scenario {
  return {
    id,
    type,
    difficulty: diff,
    category: cat,
    isScam: scam,
    tags: scam ? ['scam'] : ['legit'],
    renderData,
    feedback,
    ...(scamopediaEntryId ? { scamopediaEntryId } : { scamopediaEntryId: SCAMOPEDIA_MAP[id] }),
  };
}

// ─────────────────────────────────────────────────────────────────────
// SCENARIOS: 186 total across 14 categories (113 scam, 73 real)
// Feedback is PhishFoe's own voice: no em dashes, no "we/us". Scam and
// real message text (renderData) is a mockup and keeps its own style.
// Every "never" claim about a real organization must match that
// organization's own published guidance.
// ─────────────────────────────────────────────────────────────────────

export const scenarios: Scenario[] = [
...starters,

// ═══════════════════════════════════════════════════════════════════
// BANKING & FINANCE
// ═══════════════════════════════════════════════════════════════════
s('bank_001', 'email', 2, 'banking', true,
  { senderName: 'Chase Bank Security', senderAddress: 'security@chase-verify-alert.com', subject: 'Urgent: Unusual activity detected', toAddress: 'you', date: 'Today, 2:34 PM', bodyText: 'We detected a suspicious login attempt on your account from an unknown device.\n\nPlease click {{URL:https://chase-secure-login.net}} to verify your identity immediately or your access will be restricted.\n\nChase Bank Security Team' },
  { explanation: 'This email claims to be from Chase, but it comes from chase-verify-alert.com, which isn\'t Chase\'s website. It also pushes you to act "immediately" through a link, the classic setup for a fake login page.', redFlags: ['Sender address isn\'t on chase.com', 'Threat to restrict your access', 'Link to a lookalike login site'], takeaway: 'Don\'t sign in through links in unexpected emails. Open your bank\'s app, or type the bank\'s web address yourself, and check for alerts there.' }
),
s('bank_002', 'sms', 1, 'banking', false,
  { senderName: 'Chase', senderAddress: '2414', subject: '', bodyText: 'Your Chase verification code is 847291. Do not share this code. chase.com/didnttry' },
  { explanation: 'This is a normal one-time code text, sent from a short code. It tells you not to share the code and gives a way to report it if you didn\'t try to sign in. It doesn\'t ask you to click anything to log in, reply, or call anyone.', redFlags: [], takeaway: 'Codes you requested are expected. If you get one you didn\'t request, don\'t share it with anyone, and change your password.' }
),
s('bank_003', 'email', 3, 'banking', true,
  { senderName: 'Bank of America Support', senderAddress: 'alerts@bofa-account-notices.com', subject: 'Your account access has been suspended', toAddress: 'you', date: 'Today, 11:02 AM', bodyText: 'Dear Customer,\n\nDue to recent security concerns, your account access is temporarily suspended. Please complete the identity verification process at {{URL:https://verification-bofa.com}} to restore access.\n\nBank of America Security Department' },
  { explanation: 'The email uses Bank of America\'s name, but it comes from bofa-account-notices.com and links to verification-bofa.com. Neither is Bank of America\'s website. "Account suspended, verify now" is a common phishing script.', redFlags: ['Sender and link aren\'t on bankofamerica.com', 'Account suspension threat', 'Generic "Dear Customer" greeting'], takeaway: 'When a message says your account is locked, check by opening the bank\'s app or typing its address yourself. Never use the link in the message.' }
),
s('bank_004', 'sms', 1, 'banking', true,
  { senderName: 'Fraud Alert', senderAddress: '+1234567890', subject: '', bodyText: 'FRAUD ALERT: A transaction of $950.00 was attempted on your card ending in 1234. If this was NOT you, call our fraud department immediately at {{URL:1-800-555-0199}}.' },
  { explanation: 'Scammers send fake fraud alerts with a phone number to call. The "fraud department" that answers is the scammer, who will try to get your card details or codes. It also comes from an ordinary phone number and doesn\'t name your bank.', redFlags: ['Phone number to call in the text', 'Doesn\'t name your bank', 'Designed to panic you into calling'], takeaway: 'If you\'re worried about your card, call the number on the back of the card or check your bank\'s app. Don\'t call numbers from the alert itself.' }
),
s('bank_005', 'sms', 2, 'banking', true,
  { senderName: 'Wells Fargo', senderAddress: '+19876543210', subject: '', bodyText: 'Did you attempt a purchase at Walmart for $1,200? Reply YES or NO to confirm. If not, call 1-800-555-0147 immediately.' },
  { explanation: 'Real banks do send fraud alerts, and scammers copy them closely, including the "Reply YES or NO" format. The FTC warns that replying can lead to a call from a fake fraud department. The giveaway here is the phone number to call, which isn\'t how you should reach your bank.', redFlags: ['Phone number to call in the text', 'Comes from an ordinary 10-digit number', 'Pushes you to act immediately'], takeaway: 'Don\'t reply to or call numbers in an unexpected fraud text. Check the charge in your bank\'s app or call the number on the back of your card.' }
),
s('bank_006', 'email', 2, 'banking', true,
  { senderName: 'Citibank Security', senderAddress: 'no-reply@citi-security-alert.com', subject: 'Unusual sign-in on your account', toAddress: 'you', date: 'Today, 9:15 AM', bodyText: 'We noticed a sign-in to your Citibank account from a new device (Chrome on Windows).\n\nIf this was not you, secure your account here: {{URL:https://citi-secure-account.net/verify}}\n\nCitibank Security Team' },
  { explanation: 'The email uses Citibank\'s name, but it comes from citi-security-alert.com and links to citi-secure-account.net. A "secure your account here" link is how fake login pages collect passwords.', redFlags: ['Sender address isn\'t Citi\'s website', '"Secure your account" link', 'Unexpected sign-in warning'], takeaway: 'To check a sign-in alert, open the bank\'s app or type its web address yourself. Never sign in through an emailed link.' }
),
s('bank_008', 'sms', 3, 'banking', true,
  { senderName: 'Chase Alert', senderAddress: '+18889990011', subject: '', bodyText: 'CHASE: Your card ending in 4821 was declined for $89.99 at Amazon. Update your billing info: {{URL:https://chase-card-update.com}}' },
  { explanation: 'A declined-charge text with a link to update your card is a common way to steal card numbers. The link goes to chase-card-update.com, not Chase\'s website, and the text comes from an ordinary phone number.', redFlags: ['Link to update card details', 'Website that isn\'t the bank\'s', 'Small, believable declined charge'], takeaway: 'Don\'t enter card details through a text link. Check for declined charges in your bank\'s app or by calling the number on your card.' }
),
s('bank_009', 'email', 2, 'banking', true,
  { senderName: 'Wells Fargo', senderAddress: 'service@wellsfargo-alerts.net', subject: 'Action Required: Verify Your Account', toAddress: 'you', date: 'Today, 4:47 PM', bodyText: 'Dear Customer,\n\nTo continue using your Wells Fargo online banking services, please verify your account information by clicking the link below within 24 hours: {{URL:https://wellsfargo-verify-account.com}}\n\nFailure to do so will result in account suspension.\n\nWells Fargo Customer Service' },
  { explanation: 'The email uses Wells Fargo\'s name, but it comes from wellsfargo-alerts.net and links to another lookalike site. A 24-hour deadline with a suspension threat is designed to make you click before you think.', redFlags: ['Sender isn\'t wellsfargo.com', '24-hour suspension threat', 'Generic "Dear Customer" greeting'], takeaway: 'Banks don\'t need you to "verify" your account through an email link. Sign in through the app or by typing the bank\'s address yourself.' }
),
s('bank_010', 'email', 1, 'banking', true,
  { senderName: 'Chase Customer Service', senderAddress: 'support@chase-bank-support.org', subject: 'Your Chase account statement is ready', toAddress: 'you', date: 'Yesterday, 6:20 PM', bodyText: 'Your monthly statement is ready for viewing.\n\nClick here to access: {{URL:https://chase-statements-view.com}}\n\nChase Customer Service' },
  { explanation: 'A statement notice can look routine, which is why scammers copy it. This one comes from chase-bank-support.org and links to chase-statements-view.com, neither of which is Chase\'s website.', redFlags: ['Sender isn\'t chase.com', 'Link to a lookalike statement site', 'Routine-looking message to lower your guard'], takeaway: 'Even for routine notices, open statements by signing in through the app or the bank\'s website you type yourself.' }
),
s('bank_011', 'sms', 1, 'banking', false,
  { senderName: 'Wells Fargo', senderAddress: '93557', subject: '', bodyText: 'You have a pending transaction of $12.50 at Starbucks. Current available balance: $1,247.83.' },
  { explanation: 'This is a plain balance alert from Wells Fargo\'s text short code. It shares information and doesn\'t ask you to click, reply, call, or send anything.', redFlags: [], takeaway: 'Real account alerts usually just inform you. If a text pushes you to act, check in the bank\'s app before doing anything.' }
),
s('bank_012', 'sms', 1, 'banking', false,
  { senderName: 'BoA', senderAddress: '+18665550123', subject: '', bodyText: 'Bank of America: A debit card purchase of $34.50 at Trader Joe\'s was made on your card ending in 7829. If this was not you, call the number on the back of your card.' },
  { explanation: 'This alert tells you what happened and points you to the number on the back of your card, which you already know is real. It doesn\'t include a link or a number to call.', redFlags: [], takeaway: 'A real alert is safe to act on when it sends you to a channel you already trust, like your card or the bank\'s app.' }
),
s('bank_013', 'email', 1, 'banking', false,
  { senderName: 'Wells Fargo', senderAddress: 'email-notifications@wellsfargo.com', subject: 'Direct deposit posted to your account', toAddress: 'you', date: 'Today, 7:15 AM', bodyText: 'A direct deposit of $2,340.00 from ACME PAYROLL has been posted to your account ending in 4821.\n\nView your full transaction history by signing in at wellsfargo.com.\n\nWells Fargo' },
  { explanation: 'This notice comes from wellsfargo.com and only reports a deposit. It asks you to sign in on the website yourself rather than clicking a link.', redFlags: [], takeaway: 'Informational messages that point you to the official site or app, without links or urgency, are what real banks send.' }
),
s('bank_014', 'email', 2, 'banking', false,
  { senderName: 'Chase', senderAddress: 'alerts@chase.com', subject: 'Your Chase account security settings have been updated', toAddress: 'you', date: 'Today, 11:30 AM', bodyText: 'You recently enabled two-step verification for your Chase online account.\n\nThis adds an extra layer of security each time you sign in.\n\nIf you did not make this change, sign in to chase.com to review your account settings.\n\nChase Customer Service' },
  { explanation: 'This confirms a security change on the account and comes from chase.com. It tells you to sign in at chase.com yourself if you didn\'t make the change, with no link and no deadline.', redFlags: [], takeaway: 'If a security notice surprises you, follow its advice by going to the bank\'s site or app yourself, not through a link.' }
),
s('bank_015', 'call', 3, 'banking', true,
  { senderName: 'Maple Hollow Bank Fraud Dept', senderAddress: '+18005550134', subject: '', bodyText: '', callMessage: 'Transcript: "Hi, this is Mark from Maple Hollow Bank\'s fraud department. We just stopped a $2,300 wire transfer from your checking account. To cancel it, I\'m sending a one-time code to your phone right now. Please read it back to me so I can confirm you\'re the account holder."' },
  { explanation: 'Caller ID can be faked to show your bank\'s name or number. One-time codes are for you to type in yourself, and a caller who asks you to read one back is usually using it to get into your account or approve a payment.', redFlags: ['Asks you to read back a one-time code', 'Alarming story about a large transfer', 'Caller ID can be faked'], takeaway: 'Never read a code to anyone who calls you. Hang up and call the number on the back of your card.' }
),
s('bank_017', 'email', 3, 'banking', false,
  { senderName: 'Maple Hollow Bank', senderAddress: 'alerts@maplehollowbank.com', subject: 'We blocked a sign-in attempt', toAddress: 'you', date: 'Today, 6:42 AM', bodyText: 'Someone tried to sign in to your online banking from a new device near Phoenix, AZ. We blocked the attempt.\n\nIf this was you, you can ignore this message. If it wasn\'t, open the Maple Hollow app or type maplehollowbank.com into your browser and change your password.\n\nMaple Hollow Bank will never ask for your password, PIN, or one-time codes by email.' },
  { explanation: 'It sounds alarming, but this message asks for nothing. It has no link to click, and it tells you to use the app or type the address yourself. That\'s what real security notices look like.', redFlags: [], takeaway: 'Scary isn\'t the same as fake. Judge a message by what it asks you to do: if it only points you to your own app or the website you type, it\'s safe to follow.' }
),
s('bank_018', 'call', 3, 'banking', false,
  { senderName: 'Maple Hollow Bank', senderAddress: '+18005550160', subject: '', bodyText: '', callMessage: 'Transcript: "Hi, this is Dana from Maple Hollow Bank\'s card security team, calling about some unusual activity on your debit card. For your security, I won\'t ask for any account details on this call. Please call us back using the number on the back of your card, or review the alert in your Maple Hollow app. Thank you."' },
  { explanation: 'Banks do call about unusual activity. This caller asks for nothing and tells you to call back using the number on your card, so you can confirm it\'s really your bank.', redFlags: [], takeaway: 'A real bank is happy for you to hang up and call the number on your card. A caller who pushes you to stay on the line is the warning sign.' }
),
s('bank_019', 'email', 1, 'banking', false,
  { senderName: 'Maple Hollow Bank', senderAddress: 'alerts@maplehollowbank.com', subject: 'You received money with Zelle', toAddress: 'you', date: 'Yesterday, 7:18 PM', bodyText: 'Maria Lopez sent you $40.00 with Zelle.\n\nMemo: Pizza night 🍕\n\nThe money is available in your checking account ending 4410. You can see the details in the Maple Hollow app.' },
  { explanation: 'This payment notice comes from your bank\'s address, names someone you know, and only reports money already in your account. It doesn\'t ask you to do anything.', redFlags: [], takeaway: 'Payment notices are only a problem when they ask you to send money back, ship something, or "upgrade" an account. Check your balance in your bank\'s app.' }
),

// ═══════════════════════════════════════════════════════════════════
// GOVERNMENT IMPOSTORS
// ═══════════════════════════════════════════════════════════════════
s('gov_001', 'email', 2, 'government', true,
  { senderName: 'IRS Official Notice', senderAddress: 'tax-compliance@irs.gov.support.com', subject: 'Notice of Tax Unpaid Balance', toAddress: 'you', date: 'Today, 8:00 AM', bodyText: 'Our records indicate that you have an outstanding balance for a prior tax year.\n\nTo avoid legal action and penalties, please settle your debt via {{URL:https://irs-payment-portal.net}} within 48 hours.\n\nInternal Revenue Service\nTax Compliance Division' },
  { explanation: 'The IRS says a letter or notice is the first way it contacts taxpayers, and it doesn\'t make initial contact by email. This email also threatens legal action and gives a 48-hour deadline to pay through a non-government website.', redFlags: ['IRS email about money owed', 'Threat of legal action within 48 hours', 'Payment link that isn\'t on irs.gov'], takeaway: 'If you think you owe taxes, check your account at irs.gov by typing the address yourself, or call the IRS at the number on irs.gov.' }
),
s('gov_002', 'sms', 1, 'government', false,
  { senderName: 'USPS', senderAddress: '28777', subject: '', bodyText: 'USPS 01123456789123456789, Out for Delivery, Expected Delivery by 9:00pm today. Reply STOP to cancel' },
  { explanation: 'This comes from 28777, the USPS text tracking number. USPS only texts people who signed up to track a package, and its texts have a tracking number and no link. This one asks for nothing.', redFlags: [], takeaway: 'A USPS text with a link is a scam. To check on a package, type usps.com yourself and enter the tracking number.' }
),
s('gov_003', 'call', 3, 'government', true,
  { senderName: 'Social Security Admin', senderAddress: '+12025550100', subject: '', bodyText: '', callMessage: 'Transcript: "This is an urgent message from the Social Security Administration. We have detected fraudulent activity on your SSN. To prevent suspension of benefits, please call our verification office at {{URL:1-800-555-0163}} immediately."' },
  { explanation: 'Social Security says it will never threaten you or demand immediate payment. This call creates panic about "fraudulent activity" and tells you to call a number that isn\'t Social Security\'s.', redFlags: ['Threat that your benefits will be suspended', 'Pressure to call back immediately', 'Callback number that isn\'t Social Security\'s'], takeaway: 'Hang up and call Social Security yourself at 1-800-772-1213, or check your account at ssa.gov.' }
),
s('gov_004', 'sms', 1, 'government', true,
  { senderName: 'IRS', senderAddress: '+19876541234', subject: '', bodyText: 'You have a pending tax refund of $2,840 from the IRS. Claim your Earned Income Tax Credit payment at {{URL:https://irs-eitc-refund.com}} before it expires.' },
  { explanation: 'The IRS only sends text messages with your permission, and it doesn\'t hand out refunds through text links. This text points to irs-eitc-refund.com, which isn\'t irs.gov.', redFlags: ['Unexpected refund text', 'Link that isn\'t on irs.gov', '"Before it expires" pressure'], takeaway: 'Check refunds with the IRS\'s "Where\'s My Refund?" tool, which you reach by typing irs.gov yourself.' }
),
s('gov_005', 'email', 2, 'government', true,
  { senderName: 'Social Security Administration', senderAddress: 'noreply@ssa-statements.gov.com', subject: 'Your Social Security Statement is Ready', toAddress: 'you', date: 'Today, 10:30 AM', bodyText: 'Dear Beneficiary,\n\nYour annual Social Security statement is now available. View your earnings record and benefit estimates by clicking the link below: {{URL:https://myssa-statement.com/view}}\n\nThis link will expire in 7 days.\n\nSocial Security Administration' },
  { explanation: 'The email uses Social Security\'s name, but it comes from ssa-statements.gov.com, which isn\'t a government address, and links to myssa-statement.com. The real statement is in your my Social Security account at ssa.gov.', redFlags: ['Address ends in .com, not .gov', 'Link to a lookalike site', '"Link expires in 7 days" pressure'], takeaway: 'Sign in to my Social Security by typing ssa.gov yourself. Don\'t use links in unexpected emails.' }
),
s('gov_006', 'sms', 2, 'government', true,
  { senderName: 'Court Notice', senderAddress: '+19876540001', subject: '', bodyText: 'JURY DUTY FAILURE TO APPEAR: You did not report for jury service as scheduled. A warrant will be issued for your arrest. Confirm attendance at {{URL:https://jury-duty-confirm.net}}' },
  { explanation: 'Fake jury duty notices threaten arrest to scare people into paying or giving personal information. Real courts don\'t text you threats with a link to "confirm" attendance.', redFlags: ['Threat of an arrest warrant', 'Link to a non-government website', 'Text out of the blue about missed jury duty'], takeaway: 'If you\'re worried about jury service, call the court using the phone number on its official website. Don\'t use the number or link in the message.' }
),
s('gov_007', 'sms', 1, 'government', true,
  { senderName: 'IRS', senderAddress: '+19876543321', subject: '', bodyText: 'You qualify for a tariff refund from the IRS. Claim your refund at {{URL:https://refund-claim-irs.gov.net}} today. Act now — limited availability.' },
  { explanation: 'The IRS only texts with your permission and doesn\'t announce refunds through text links. The link points to refund-claim-irs.gov.net, which isn\'t irs.gov, despite having ".gov" in it.', redFlags: ['Unexpected refund offer by text', '".gov" buried inside a different address', '"Act now" pressure'], takeaway: 'A real government address ends in .gov. If .gov is followed by anything else, it isn\'t a government site.' }
),
s('gov_008', 'email', 2, 'government', true,
  { senderName: 'IRS', senderAddress: 'notice@irs-refund.gov.com', subject: 'FINAL NOTICE: Failure to Pay Your Taxes', toAddress: 'you', date: 'Today, 7:45 AM', bodyText: 'This is your FINAL NOTICE.\n\nFailure to pay your outstanding tax balance will result in legal action, driver\'s license suspension, and wage garnishment.\n\nPay immediately at: {{URL:https://irs-tax-payment.com}}\n\nInternal Revenue Service' },
  { explanation: 'The IRS doesn\'t make initial contact by email and says it doesn\'t leave urgent or threatening messages. This "FINAL NOTICE" stacks threats and asks you to pay at a website that isn\'t irs.gov.', redFlags: ['Several threats in one message', '"FINAL NOTICE" pressure', 'Payment link that isn\'t on irs.gov'], takeaway: 'Check any tax balance by signing in at irs.gov yourself. Real IRS balance notices start with a letter in the mail.' }
),
s('gov_009', 'call', 3, 'government', true,
  { senderName: 'SSA Office', senderAddress: '+14105550200', subject: '', bodyText: '', callMessage: 'Transcript: "Hello, I\'m Maria Gonzalez from the Social Security Administration. I\'m calling because we need to verify your benefits payment information. Can you confirm your date of birth and the last 4 digits of your Social Security number?"' },
  { explanation: 'Social Security employees do sometimes call people, so a call alone isn\'t proof of a scam. But you can\'t confirm who\'s calling, and you didn\'t expect it. Reading out your date of birth and part of your Social Security number to an unverified caller gives a scammer what they need.', redFlags: ['Unexpected call asking you to confirm identity details', 'No way to verify the caller', 'Request for part of your Social Security number'], takeaway: 'Don\'t share personal details on a call you didn\'t expect. Hang up and call Social Security yourself at 1-800-772-1213.' }
),
s('gov_010', 'email', 2, 'government', true,
  { senderName: 'US Department of Homeland Security', senderAddress: 'alerts@dhs-security-alert.gov.com', subject: 'ALERT: Your Immigration Status Requires Verification', toAddress: 'you', date: 'Today, 3:12 PM', bodyText: 'This notice is to inform you that your immigration status requires immediate verification.\n\nFailure to verify within 72 hours will result in the revocation of your benefits.\n\nVerify at {{URL:https://dhs-status-verify.com}}\n\nDepartment of Homeland Security' },
  { explanation: 'The email uses DHS\'s name, but it comes from dhs-security-alert.gov.com, which isn\'t a government address. It threatens to revoke benefits within 72 hours unless you click, a scare tactic aimed at immigrants.', redFlags: ['".gov.com" address', 'Threat to revoke your benefits', '72-hour deadline'], takeaway: 'For questions about immigration status, use official websites you type yourself (like uscis.gov) or talk to an immigration attorney you choose.' }
),
s('gov_011', 'sms', 2, 'government', false,
  { senderName: 'SSA', senderAddress: '+18007721213', subject: '', bodyText: 'SSA: We\'ve mailed a notice regarding your benefits to the address on file. Please refer to the letter for details. For questions, call 1-800-772-1213.' },
  { explanation: 'This text points you to a letter in the mail and to Social Security\'s real phone number, 1-800-772-1213. It doesn\'t ask for any information or payment.', redFlags: [], takeaway: 'Real government messages that point you to mail or to a number you can verify yourself are a good sign.' }
),
s('gov_012', 'email', 2, 'government', false,
  { senderName: 'Social Security Administration', senderAddress: 'donotreply@ssa.gov', subject: 'Message from Social Security', toAddress: 'you', date: 'Yesterday, 1:00 PM', bodyText: 'We sent a letter to your address on file regarding your Social Security benefits.\n\nTo view your message details, create a "my Social Security" account at {{URL:https://www.ssa.gov}}.\n\nSocial Security Administration' },
  { explanation: 'This email comes from ssa.gov and points to www.ssa.gov. It doesn\'t ask for personal information by email or threaten you.', redFlags: [], takeaway: 'Even when an email looks right, you can always type ssa.gov yourself instead of clicking.' }
),
s('gov_013', 'email', 2, 'government', false,
  { senderName: 'Voter Registration', senderAddress: 'do-not-reply@sos.ca.gov', subject: 'Your voter registration confirmation', toAddress: 'you', date: 'Yesterday, 4:00 PM', bodyText: 'Your voter registration has been confirmed.\n\nPrecinct: 1234-AB\nVoting location: Lincoln Community Center, 4500 Market Street\n\nTo find your polling place or check your registration status, visit {{URL:https://www.sos.ca.gov/elections/voter-services}}.\n\nCalifornia Secretary of State' },
  { explanation: 'This confirmation comes from a California .gov address and links to the Secretary of State\'s official site. It gives information and asks for nothing.', redFlags: [], takeaway: 'Election offices send confirmations like this. Be wary of election messages that ask for money, passwords, or your Social Security number.' }
),
s('gov_014', 'sms', 1, 'government', false,
  { senderName: 'DMV', senderAddress: '+18007775000', subject: '', bodyText: 'CA DMV: Your driver\'s license renewal application has been processed. Your new card will arrive at your address on file within 2 weeks.' },
  { explanation: 'This DMV update is purely informational. It has no link, asks for no payment, and only says your card will arrive by mail.', redFlags: [], takeaway: 'Messages that only give a status update are usually safe. Be cautious when a government text asks you to pay or click.' }
),
s('gov_015', 'call', 3, 'government', true,
  { senderName: 'ICE Agent (Video Call)', senderAddress: '+12025550199', subject: '', bodyText: '', callMessage: 'Transcript (video call shows person in suit with ICE badge): "This is Agent Rodriguez with Immigration and Customs Enforcement. We have an active arrest warrant for you. I can see your address and photo on my screen. You need to stay on this call and transfer $5,000 to a secure government account to avoid being detained. Do not hang up."' },
  { explanation: 'Fake "agents" on video calls threaten arrest and demand payment to scare people. A badge on video proves nothing. No government agency collects payments to avoid arrest over a video call.', redFlags: ['Arrest threat on a video call', 'Demand to transfer money', 'Instructions to stay on the call'], takeaway: 'Hang up. Talk to a lawyer or family member you trust before doing anything.' }
),
s('gov_016', 'call', 3, 'government', true,
  { senderName: 'Federal Judge (FaceTime)', senderAddress: '+12025550188', subject: '', bodyText: '', callMessage: 'Transcript (FaceTime shows person in judge\'s robes with gavel): "This is Judge Williams of the Federal District Court. You have an outstanding warrant for failure to appear. To avoid imprisonment, you must deposit $3,000 into a secure court account within the hour. Keep your camera on and follow my instructions."' },
  { explanation: 'Judges don\'t contact people on FaceTime or demand deposits into "secure court accounts." Telling you to keep the camera on is meant to keep you from checking with anyone.', redFlags: ['Judge on a video call', 'Warrant claim', 'Deposit to avoid jail', 'Instructions to stay on camera'], takeaway: 'Hang up. Check with the court using the phone number on its official website.' }
),
s('gov_018', 'web', 2, 'government', true,
  { senderName: 'USPS Change of Address', senderAddress: 'usps-moversguide-online.com', subject: 'Official USPS Change of Address | File Online in Minutes', platform: 'Search results', sponsored: true, bodyText: 'Update your mailing address today. Fast processing for all 50 states. Service fee applies.' },
  { explanation: 'This is a sponsored search result, not USPS. Lookalike sites buy ads for government services, then charge extra fees or collect your personal details. The address isn\'t usps.com.', redFlags: ['Sponsored result at the top of the page', 'Web address isn\'t usps.com', '"Official" in the ad, plus a service fee'], takeaway: 'For government services, scroll past the ads or type the official address yourself, like usps.com or a .gov site.' }
),
s('gov_019', 'call', 3, 'government', false,
  { senderName: 'Social Security', senderAddress: '+14105550146', subject: '', bodyText: '', callMessage: 'Transcript: "Hello, this is Mr. Owens from the Social Security office on Elm Street, returning your call about your appointment next Tuesday at 10 AM. You don\'t need to do anything. If you have questions, you can call our office or Social Security\'s main number, 1-800-772-1213. Thank you."' },
  { explanation: 'Social Security says its employees do contact people by phone for business. This call is about something you started, asks for nothing, and points to Social Security\'s real main number.', redFlags: [], takeaway: 'A call isn\'t a scam just because it says "Social Security." Watch for threats, demands for payment, or requests for personal details. If unsure, call 1-800-772-1213 yourself.' }
),
s('gov_020', 'email', 2, 'government', false,
  { senderName: 'Lincoln County Superior Court', senderAddress: 'jury@lincolncountycourts.gov', subject: 'Jury service: your questionnaire was received', toAddress: 'you', date: 'Today, 9:05 AM', bodyText: 'Thank you for completing your juror questionnaire.\n\nYour reporting date is listed on the summons you received by mail. Two days before that date, check your reporting status on the court\'s website or call the jury line printed on your summons.\n\nJury Services will never ask you for payment or threaten arrest by phone, text, or email.' },
  { explanation: 'This confirms something you did, comes from a .gov address, and points you back to your mailed summons. It asks for no payment and makes no threats.', redFlags: [], takeaway: 'Real court messages relate to a summons you received by mail. Threats of arrest or requests for payment are what to watch for.' }
),
s('gov_021', 'email', 2, 'government', false,
  { senderName: 'California DMV', senderAddress: 'noreply@dmv.ca.gov', subject: 'Your vehicle registration renewal is coming up', toAddress: 'you', date: 'Today, 8:10 AM', bodyText: 'The registration for your vehicle ending in 7KDL is due for renewal next month.\n\nYou can renew online at dmv.ca.gov, in the DMV app, or at a DMV kiosk. Your renewal notice will also arrive by mail.\n\nCalifornia Department of Motor Vehicles' },
  { explanation: 'This reminder comes from a .gov address, gives you several official ways to renew, and mentions a mailed notice. It has no payment link and no threats.', redFlags: [], takeaway: 'Real reminders give you options you can check yourself. Pay government fees on the official .gov website you type, not through a link.' }
),
s('gov_022', 'sms', 1, 'government', false,
  { senderName: 'Lincoln County Alerts', senderAddress: '67283', subject: '', bodyText: 'Lincoln County OEM: Boil water advisory for the Riverside neighborhood until further notice. Details at lincolncounty.gov/alerts. Reply STOP to opt out.' },
  { explanation: 'This is a public safety alert from a short code you signed up for. It shares information, points to a .gov site, and asks for nothing.', redFlags: [], takeaway: 'Emergency alerts inform you. Be cautious if an "alert" asks for payment or personal information.' }
),

// ═══════════════════════════════════════════════════════════════════
// TECH SUPPORT
// ═══════════════════════════════════════════════════════════════════
s('tech_001', 'email', 2, 'tech_support', true,
  { senderName: 'Security Alert', senderAddress: 'alert@windows-security-check.com', subject: 'CRITICAL: Malware Detected on your system!', toAddress: 'you', date: 'Today, 5:22 PM', bodyText: 'Our scanning tools have detected multiple trojans on your device.\n\nYour banking information is at risk. Follow the instructions here to run a clean scan: {{URL:https://scans-window-fix.net}}.\n\nWindows Security Team' },
  { explanation: 'Your computer doesn\'t email you about viruses. This message is from windows-security-check.com, uses scary language about your banking information, and sends you to a website to "clean" your device.', redFlags: ['Unexpected virus warning by email', 'Fear about your banking information', 'Link to download or run something'], takeaway: 'Use the security software already on your device. Never run scans or downloads from an email warning.' }
),
s('tech_002', 'call', 3, 'tech_support', true,
  { senderName: 'Microsoft Support', senderAddress: '+18005559999', subject: '', bodyText: '', callMessage: 'Transcript: "Hello, I am calling from Microsoft Support. We have detected that your computer is communicating with known malicious servers. We need you to enable remote access so we can clean the system."' },
  { explanation: 'Microsoft says it doesn\'t make unsolicited calls to provide technical support. Anyone who calls out of the blue and asks for remote access to your computer is trying to get in.', redFlags: ['Unexpected tech support call', 'Request for remote access', 'Claim that your computer is infected'], takeaway: 'Hang up. Never let a caller connect to your computer. If you\'re worried, ask a trusted person or local repair shop to check it.' }
),
s('tech_003', 'email', 1, 'tech_support', true,
  { senderName: 'Amazon Security', senderAddress: 'security@amazon-account-help.com', subject: 'Your Amazon account has been compromised', toAddress: 'you', date: 'Today, 12:05 PM', bodyText: 'We noticed unusual activity on your Amazon account.\n\nTo protect your information, please verify your identity immediately at {{URL:https://amazon-secure-verify.com}}. If you don\'t act within 12 hours, your account will be permanently locked.\n\nAmazon Security Team' },
  { explanation: 'The email uses Amazon\'s name, but it comes from amazon-account-help.com and links to amazon-secure-verify.com. A 12-hour lockout threat is meant to rush you into entering your password on a fake page.', redFlags: ['Sender isn\'t amazon.com', '12-hour lockout threat', 'Link to "verify your identity"'], takeaway: 'Check your account by opening the Amazon app or typing amazon.com yourself. Don\'t sign in through email links.' }
),
s('tech_004', 'email', 1, 'tech_support', true,
  { senderName: 'Apple ID', senderAddress: 'noreply@apple-id-security.com', subject: 'Your Apple ID has been locked', toAddress: 'you', date: 'Today, 10:18 AM', bodyText: 'Your Apple ID (your@email.com) has been locked for security reasons.\n\nTo unlock it, visit {{URL:https://apple-id-restore.com}} and follow the steps to reset your password.\n\nApple ID Support' },
  { explanation: 'The email uses Apple\'s name, but it comes from apple-id-security.com and links to apple-id-restore.com. Fake "Apple ID locked" emails lead to pages that steal your Apple account password.', redFlags: ['Sender isn\'t apple.com', 'Account locked claim', 'Link to reset your password'], takeaway: 'Check your Apple account in your device\'s Settings or by typing apple.com yourself.' }
),
s('tech_005', 'call', 2, 'tech_support', true,
  { senderName: 'Apple Support', senderAddress: '+18555550199', subject: '', bodyText: '', callMessage: 'Transcript: "Hi, this is John from Apple Support. We noticed your iCloud storage is almost full and your account may be deleted. I can help you upgrade your storage plan. Can I walk you through it?"' },
  { explanation: 'A stranger calling about your iCloud storage and offering to "walk you through" an upgrade is a setup for getting payment details or remote access. Storage upgrades are something you do yourself in your device\'s settings.', redFlags: ['Unexpected call about your account', 'Threat that your account may be deleted', 'Offer to walk you through a payment'], takeaway: 'Hang up. Check your storage yourself in your device\'s Settings.' }
),
s('tech_006', 'email', 1, 'tech_support', true,
  { senderName: 'Adobe Creative Cloud', senderAddress: 'billing@adobe-license-verify.com', subject: 'Your Adobe subscription requires verification', toAddress: 'you', date: 'Today, 2:55 PM', bodyText: 'Your Adobe Creative Cloud subscription expires in 48 hours.\n\nTo continue your subscription, please verify your billing information at {{URL:https://adobe-renew-verify.com}}\n\nAdobe Billing Department' },
  { explanation: 'The email uses Adobe\'s name, but it comes from adobe-license-verify.com and asks you to "verify billing" on adobe-renew-verify.com. A 48-hour deadline adds pressure.', redFlags: ['Sender isn\'t adobe.com', 'Request to verify billing details', '48-hour deadline'], takeaway: 'Check subscriptions by signing in to the company\'s website or app yourself, never through a billing link in an email.' }
),
s('tech_007', 'email', 3, 'tech_support', true,
  { senderName: 'FBI Cyber Division', senderAddress: 'complaint@fbi-cyber-investigations.com', subject: 'Spam Complaint Filed Against Your Email', toAddress: 'you', date: 'Today, 9:00 AM', bodyText: 'A spam complaint has been filed against your email address.\n\nYou are required to verify your identity with the FBI to dismiss this complaint. Visit {{URL:https://fbi-verify-identity.com}} within 48 hours or face legal consequences.\n\nFBI Cyber Investigations Unit' },
  { explanation: 'The FBI doesn\'t email people about spam complaints or ask them to verify their identity on a website. This one comes from a .com address and threatens legal consequences.', redFlags: ['Law enforcement threat by email', 'Sender and link aren\'t .gov', '48-hour deadline'], takeaway: 'Delete threats like this. Real law enforcement doesn\'t resolve complaints through email links.' }
),
s('tech_008', 'email', 1, 'tech_support', true,
  { senderName: 'Netflix Help Center', senderAddress: 'help@netflix-billing-update.com', subject: 'We were unable to process your payment', toAddress: 'you', date: 'Today, 8:30 AM', bodyText: 'We were unable to process your Netflix payment.\n\nYour account will be suspended in 24 hours. Update your billing method now: {{URL:https://netflix-payment-update.com}}\n\nNetflix Help Center' },
  { explanation: 'The email uses Netflix\'s name, but it comes from netflix-billing-update.com and links to netflix-payment-update.com. Payment-failed emails are a common way to steal card numbers.', redFlags: ['Sender isn\'t netflix.com', '24-hour suspension threat', 'Link to update payment details'], takeaway: 'Check your billing by opening the Netflix app or typing netflix.com yourself.' }
),
s('tech_009', 'email', 1, 'tech_support', false,
  { senderName: 'Microsoft Account', senderAddress: 'noreply@account-security.microsoft.com', subject: 'Sign-in from a new device', toAddress: 'you', date: 'Today, 11:45 AM', bodyText: 'We detected a sign-in to your Microsoft account from a new device.\n\nIf this was you, no action is needed. If you didn\'t sign in, update your password at {{URL:https://account.microsoft.com}}.\n\nMicrosoft Account Team' },
  { explanation: 'This sign-in notice comes from a microsoft.com address and points to account.microsoft.com. It says no action is needed if it was you, and asks for nothing.', redFlags: [], takeaway: 'Even with a real-looking alert, it\'s always safe to type the company\'s address yourself and check your account there.' }
),
s('tech_011', 'email', 1, 'tech_support', false,
  { senderName: 'Google Security', senderAddress: 'no-reply@google.com', subject: 'High security activity on your Google Account', toAddress: 'you', date: 'Today, 2:15 PM', bodyText: 'A password change was made on your Google Account.\n\nIf this was you, no action is needed.\n\nIf this wasn\'t you, secure your account at {{URL:https://myaccount.google.com}}.\n\nGoogle Security Team' },
  { explanation: 'This security notice comes from google.com and points to myaccount.google.com. It doesn\'t demand anything, and it says no action is needed if you made the change.', redFlags: [], takeaway: 'If you didn\'t change your password, sign in by typing myaccount.google.com yourself and secure your account.' }
),
s('tech_012', 'email', 2, 'tech_support', false,
  { senderName: 'Microsoft Security Alert', senderAddress: 'account-security-noreply@account-security.microsoft.com', subject: 'Your Microsoft account was recovered', toAddress: 'you', date: 'Today, 9:00 AM', bodyText: 'Your Microsoft account (your@email.com) was recovered after a password reset.\n\nIf you recently reset your password, no action is needed.\n\nIf you did not recover your account, secure it at {{URL:https://account.microsoft.com/security}}.\n\nMicrosoft Account Team' },
  { explanation: 'This notice comes from a microsoft.com address and only points to account.microsoft.com. It doesn\'t ask for a password or payment.', redFlags: [], takeaway: 'If you didn\'t reset your password, go to account.microsoft.com yourself and secure your account right away.' }
),
s('tech_013', 'web', 3, 'tech_support', true,
  { senderName: 'Verify you are human', senderAddress: 'cdn-verify-check.com', subject: 'Complete the security check to continue', platform: 'Web page', bodyText: 'To prove you\'re not a robot:\n\n1. Press the Windows key + R\n2. Press Ctrl + V\n3. Press Enter\n\nThen return to this page to continue.' },
  { explanation: 'Real "I\'m not a robot" checks ask you to tick a box or pick pictures. This fake one tells you to paste and run a command the page secretly copied, which installs malware.', redFlags: ['Robot check that asks for keyboard shortcuts', 'Paste something you didn\'t copy yourself', 'Opens the Windows "Run" box'], takeaway: 'Never paste and run anything a website tells you to. Close the page.' }
),
s('tech_014', 'web', 1, 'tech_support', true,
  { senderName: 'Windows Defender Alert', senderAddress: 'support-alert-pc.online', subject: 'Your computer has been blocked', platform: 'Web page', bodyText: 'Error code: 0x80070424\n\nAccess to this PC has been blocked for security reasons. Do not close this window or restart your computer.\n\nCall Microsoft Support: {{URL:1-888-555-0191}}' },
  { explanation: 'Microsoft says its error and warning messages never include a phone number. This is a website pretending to be a security alert so you\'ll call scammers who ask for remote access or payment.', redFlags: ['Warning with a phone number to call', '"Don\'t close this window"', 'Website address that isn\'t Microsoft\'s'], takeaway: 'Don\'t call. Close the browser, using Alt+F4 if the page won\'t close. If you\'re worried, run the security software already on your computer.' }
),
s('tech_015', 'sms', 2, 'tech_support', false,
  { senderName: 'Google', senderAddress: '22000', subject: '', bodyText: 'G-482913 is your Google verification code.' },
  { explanation: 'This is the standard format of a sign-in code text. It asks you to do nothing. If you just tried to sign in, it\'s expected.', redFlags: [], takeaway: 'If you get a code you didn\'t ask for, someone may have your password. Don\'t share the code with anyone, and change your password.' }
),
s('tech_016', 'email', 3, 'tech_support', false,
  { senderName: 'Amazon', senderAddress: 'account-update@amazon.com', subject: 'Password assistance', toAddress: 'you', date: 'Today, 1:22 PM', bodyText: 'We received a request to reset the password for your Amazon account.\n\nIf you made this request, enter this code on the password reset page: 482917\n\nIf you didn\'t make this request, you can ignore this email. Your password hasn\'t been changed.\n\nDon\'t share this code with anyone.' },
  { explanation: 'A password reset you didn\'t request is unsettling, but this email asks for nothing. It comes from amazon.com, has no link, and says you can ignore it if it wasn\'t you.', redFlags: [], takeaway: 'Ignoring a reset email you didn\'t request is safe. If they keep coming, sign in through the app yourself and change your password.' }
),

// ═══════════════════════════════════════════════════════════════════
// ROMANCE & FRIENDSHIP
// ═══════════════════════════════════════════════════════════════════
s('rom_002', 'sms', 1, 'romance', true,
  { senderName: 'Sarah', senderAddress: '+19876543999', subject: '', bodyText: 'Sorry wrong number! But you seem nice, I\'m Sarah by the way 😊 What do you do for work?' },
  { explanation: 'A real wrong number ends the conversation. This one turns it into a chat and asks about your work, the first step in building trust for a later money request.', redFlags: ['Turns a wrong number into a conversation', 'Personal questions right away'], takeaway: 'If a stranger keeps chatting after a "wrong number," stop replying. That\'s the start of a scam, not a new friendship.' }
),
s('rom_003', 'sms', 2, 'romance', true,
  { senderName: 'Sarah', senderAddress: '+19876543999', subject: '', bodyText: 'I work in finance and travel a lot for my company. I\'ve been making some great investments lately. What do you do for a living?' },
  { explanation: 'Mentioning finance jobs and "great investments" this early is how many relationship investment scams begin. The questions about your job are about your money.', redFlags: ['Talks up their own wealth or investments', 'Asks what you do for a living'], takeaway: 'Be very suspicious when someone you\'ve only met by text brings up investing.' }
),
s('rom_004', 'sms', 2, 'romance', true,
  { senderName: 'Michael', senderAddress: '+19876541111', subject: '', bodyText: 'I\'ve never felt this connection with anyone before. You\'re the most amazing person I\'ve ever met. I think we could be something special.' },
  { explanation: 'Intense affection from someone you\'ve never met is called love bombing. It builds emotional dependence so a later request for money feels hard to refuse.', redFlags: ['Strong feelings very quickly', 'No in-person meeting'], takeaway: 'Take your time. Talk to a friend or family member about any online relationship that moves this fast.' }
),
s('rom_005', 'sms', 2, 'romance', true,
  { senderName: 'Sarah', senderAddress: '+19876543999', subject: '', bodyText: 'I\'d love to video call but my camera is broken 😔 I\'ll get it fixed soon, promise. I just feel so comfortable talking to you via text.' },
  { explanation: 'Always having an excuse to avoid video calls suggests the person isn\'t who their photos show. Scammers use stolen pictures.', redFlags: ['Avoids video calls', 'Convenient excuses'], takeaway: 'Before trusting someone you met online, insist on a video call. If they always refuse, step back.' }
),
s('rom_006', 'sms', 3, 'romance', true,
  { senderName: 'Michael', senderAddress: '+19876541111', subject: '', bodyText: 'I love you so much, but I need your help. My bank account is frozen and I can\'t afford the hotel bill here. Can you send $300 via Western Union? I promise I\'ll pay you back.' },
  { explanation: 'This is where romance scams lead: a money request from someone you\'ve never met. Western Union transfers are hard to reverse, and the first request is rarely the last.', redFlags: ['Request for money', 'Wire transfer payment', 'Promise to pay you back'], takeaway: 'Never send money to someone you\'ve only met online, however real the relationship feels.' }
),
s('rom_007', 'sms', 1, 'romance', false,
  { senderName: 'Jessica', senderAddress: '+14155551234', subject: '', bodyText: 'Hey! I saw we both like hiking — have you been to Lands End trail? Looking for someone to explore new trails this weekend.' },
  { explanation: 'This is a normal message about a shared interest and a public, local activity. It doesn\'t ask for money, personal details, or to move to another app.', redFlags: [], takeaway: 'Healthy first messages are casual and suggest public meetups. Requests for money or secrecy are what to watch for.' }
),
s('rom_008', 'sms', 1, 'romance', false,
  { senderName: 'Unknown', senderAddress: '+15551234567', subject: '', bodyText: 'Hi, I think you have the wrong number. This is Mike at Best Buy.' },
  { explanation: 'A real wrong-number reply is short and ends the conversation. This one does exactly that.', redFlags: [], takeaway: 'Real wrong numbers don\'t try to keep chatting. That\'s the difference.' }
),
s('rom_009', 'sms', 1, 'romance', false,
  { senderName: 'Lisa', senderAddress: '+14155559876', subject: '', bodyText: 'Hey! Long time no talk — want to grab coffee this weekend? My treat!' },
  { explanation: 'This is a friendly invitation with no unusual requests. Nothing about it involves money, links, or urgency.', redFlags: [], takeaway: 'Normal messages make plans. Scam messages make requests.' }
),
s('rom_010', 'sms', 1, 'romance', false,
  { senderName: 'Alex', senderAddress: '+16505551234', subject: '', bodyText: 'Thanks for the conversation on Hinge! Your profile made me laugh. Would you be free for a drink Thursday evening?' },
  { explanation: 'This message refers to a real conversation on a dating app and suggests meeting in person. Nothing in it asks for money or personal information.', redFlags: [], takeaway: 'Suggesting a real meeting soon is a good sign. Endless excuses not to meet are a red flag.' }
),
s('rom_011', 'sms', 1, 'romance', false,
  { senderName: 'Taylor', senderAddress: '+13105551234', subject: '', bodyText: 'Hey! Saw your post at the neighborhood group about dog walkers. Do you handle large breeds? We have a 90 lb golden retriever.' },
  { explanation: 'This is a practical, local question about a service you advertised. It asks for nothing unusual.', redFlags: [], takeaway: 'Ordinary local requests are normal. Be cautious if a buyer or client offers to overpay or asks for a code.' }
),
s('rom_012', 'email', 1, 'romance', true,
  { senderName: 'James Carter', senderAddress: 'j.carter92@gmail.com', subject: 'My dear, I miss you', toAddress: 'you', date: 'Today, 8:20 PM', bodyText: 'My dear,\n\nI have been deployed for the past 6 months, and my phone service is very limited in camp, so email is all I have. You are the only person who makes me smile after a hard day.\n\nI have a small problem: my card was stolen, and the replacement will take weeks. I need $400 for a medical supply my doctor here insisted on. I promise to pay you back the moment my next paycheck arrives.\n\nYour James' },
  { explanation: 'Romance scammers often pose as deployed service members. Limited contact, quick intimacy, and a small "urgent" money request with a promise to repay are the usual pattern, and the requests grow.', redFlags: ['Claims to be deployed with limited contact', 'Quick emotional intimacy', 'Urgent request for money'], takeaway: 'Never send money to someone you\'ve only met online. A reverse image search of their photos can show if the pictures are stolen. Report it at ReportFraud.ftc.gov.' }
),
s('rom_013', 'social', 1, 'romance', false,
  { senderName: 'Carol Bennett', senderAddress: 'Friend since 2019', subject: '', platform: 'Facebook Messenger', bodyText: 'Hi! It\'s Carol from Lincoln High, class of \'78. I\'m putting together the reunion list. Are you still in Denver? We\'re thinking about a picnic in June. No pressure!' },
  { explanation: 'This is an ordinary message from an old classmate about a public event. It asks for nothing beyond whether you\'re interested.', redFlags: [], takeaway: 'Friendly messages are normal. Watch for a sudden turn toward money, investments, or prizes, which can mean an account was hacked.' }
),
s('rom_014', 'social', 2, 'romance', false,
  { senderName: 'Sam, 61', senderAddress: 'Matched today', subject: '', platform: 'Dating app', bodyText: 'I loved your photo from the Grand Canyon! I hiked it last spring. Would you like to meet for coffee at Corner Bakery on Saturday? Public place, my treat.' },
  { explanation: 'This message responds to your profile, suggests meeting soon in a public place, and stays on the dating app. There\'s no sad story, no money, and no push to move to another app.', redFlags: [], takeaway: 'Real matches want to meet. Endless excuses not to meet, or requests for money, are the warning signs.' }
),

// ═══════════════════════════════════════════════════════════════════
// PACKAGE DELIVERY
// ═══════════════════════════════════════════════════════════════════
s('pkg_001', 'sms', 1, 'package_delivery', true,
  { senderName: 'USPS Delivery', senderAddress: '+19876540210', subject: '', bodyText: 'USPS: We attempted delivery of your package but the address was incomplete. Please update your details at {{URL:https://usps-update-address.com}} to avoid return to sender.' },
  { explanation: 'Fake delivery texts claim there\'s a problem with your address and link to a lookalike site. usps-update-address.com isn\'t USPS\'s website, and the text comes from an ordinary phone number.', redFlags: ['Link that isn\'t usps.com', 'Threat to return your package', 'Unexpected text about an address problem'], takeaway: 'Track packages by typing usps.com yourself or using the official app, with the tracking number from your order.' }
),
s('pkg_002', 'email', 2, 'package_delivery', true,
  { senderName: 'FedEx Express', senderAddress: 'support@fedex-shipping-update.com', subject: 'Action Required: Customs Fee for Package #78291', toAddress: 'you', date: 'Today, 1:15 PM', bodyText: 'Your shipment is being held at our facility due to unpaid customs fees of $2.45.\n\nPlease pay the fee at {{URL:https://fedex-customs-pay.com}} to proceed with delivery.\n\nFedEx Customer Service' },
  { explanation: 'The email uses FedEx\'s name, but it comes from fedex-shipping-update.com and links to fedex-customs-pay.com. Neither is FedEx\'s website. The tiny amount is bait to collect your card number.', redFlags: ['Unexpected small fee', 'Sender isn\'t fedex.com', 'Payment link that isn\'t on fedex.com'], takeaway: 'Check any package on the carrier\'s website you type yourself, using the tracking number from the seller.' }
),
s('pkg_003', 'sms', 1, 'package_delivery', false,
  { senderName: 'Amazon', senderAddress: '+18885550123', subject: '', bodyText: 'Amazon: Your order #402-9027 is arriving soon. Track your package at {{URL:https://amazon.com/track}}.' },
  { explanation: 'This is a standard order update that links to amazon.com and asks for nothing.', redFlags: [], takeaway: 'Order updates that only share tracking are normal. Be careful with ones that ask for payment or personal details.' }
),
s('pkg_004', 'sms', 2, 'package_delivery', true,
  { senderName: 'Amazon', senderAddress: '+19876540555', subject: '', bodyText: 'Amazon: Your order #402-12345 couldn\'t be delivered. Reschedule delivery at {{URL:https://bit.ly/amzn-dlvry}}' },
  { explanation: 'A shortened link like bit.ly hides where it really goes, and this text comes from an ordinary phone number. Fake "couldn\'t deliver" texts are a common way to collect card and personal details.', redFlags: ['Shortened link hides the destination', 'Delivery problem you weren\'t expecting'], takeaway: 'Check orders in the Amazon app or by typing amazon.com yourself.' }
),
s('pkg_005', 'email', 2, 'package_delivery', true,
  { senderName: 'DHL Express', senderAddress: 'info@dhl-delivery-service.com', subject: 'Package Awaiting Customs Clearance', toAddress: 'you', date: 'Today, 9:40 AM', bodyText: 'Your DHL shipment #DHL8849201 is awaiting customs clearance.\n\nA handling fee of $3.50 is required. Please pay at {{URL:https://dhl-customs-portal.com}} to release your package.\n\nDHL Express Customs Department' },
  { explanation: 'The email uses DHL\'s name, but it comes from dhl-delivery-service.com. A small "handling fee" is bait to collect your card details.', redFlags: ['Sender isn\'t DHL\'s website', 'Small fee to release a package', 'Payment link that isn\'t on dhl.com'], takeaway: 'Verify packages on the carrier\'s website you type yourself. Don\'t pay fees through email links.' }
),
s('pkg_006', 'sms', 1, 'package_delivery', true,
  { senderName: 'Free Gift', senderAddress: '+19876540777', subject: '', bodyText: 'CONGRATULATIONS! You\'ve been selected for a FREE gift! Claim your package at {{URL:https://freepackage-claim.com}}. Just pay $2.99 shipping.' },
  { explanation: 'You can\'t win a gift from a contest you never entered. "Free, just pay shipping" is a way to collect card numbers, and sometimes to sign you up for recurring charges.', redFlags: ['Prize you didn\'t enter for', 'Small shipping fee for a "free" item'], takeaway: 'Delete texts about free gifts you never signed up for.' }
),
s('pkg_007', 'sms', 2, 'package_delivery', true,
  { senderName: 'UPS', senderAddress: '+19876540333', subject: '', bodyText: 'UPS: Package 1Z999AA12345 requires a signature. No one was available at delivery. Pay the $1.99 signature fee to schedule redelivery: {{URL:https://ups-sign-fee.com}}' },
  { explanation: 'Fake carrier texts invent small fees, like a "signature fee," to get your card number. The link goes to ups-sign-fee.com, not ups.com, and the text comes from an ordinary phone number.', redFlags: ['Fee requested by text', 'Link that isn\'t ups.com', 'Small amount that seems reasonable'], takeaway: 'Check delivery details by typing ups.com yourself or using the UPS app.' }
),
s('pkg_008', 'sms', 2, 'package_delivery', true,
  { senderName: 'USPS', senderAddress: '+19876540111', subject: '', bodyText: 'USPS FINAL NOTICE: Your package will be returned to sender if you don\'t confirm your address by tomorrow. Click: {{URL:https://usps-confirm-delivery.com}}' },
  { explanation: '"FINAL NOTICE" delivery texts with a link are a common scam. The link isn\'t usps.com, and the deadline is there to rush you.', redFlags: ['"Final notice" pressure', 'Link that isn\'t usps.com', 'Return-to-sender threat'], takeaway: 'Check your mail and packages on usps.com, typed yourself, or with the official USPS app.' }
),
s('pkg_009', 'sms', 1, 'package_delivery', false,
  { senderName: 'Amazon', senderAddress: '+18775550199', subject: '', bodyText: 'Your Amazon package is out for delivery. Expected by 8 PM today. Track: {{URL:https://amazon.com/tracker/XYZ123}}' },
  { explanation: 'This delivery update links to amazon.com and simply gives a delivery window. It asks for nothing.', redFlags: [], takeaway: 'If you\'re ever unsure, open the Amazon app and check your orders there instead.' }
),
s('pkg_010', 'sms', 1, 'package_delivery', true,
  { senderName: 'USPS Delivery', senderAddress: '+19876540501', subject: '', bodyText: 'USPS: We left a door notice for your package. Scan the QR code on the notice to confirm your address and keep it from being returned. No response? Visit {{URL:https://usps-qr-pickup.com}}.' },
  { explanation: 'Scammers print fake door notices with QR codes, or stick their own codes over real ones. Scanning opens a phishing site. The backup link in this text also isn\'t usps.com.', redFlags: ['QR code for a routine delivery task', 'Link that isn\'t usps.com', 'Return-to-sender urgency'], takeaway: 'Don\'t scan QR codes on unexpected notices. Check tracking in the official USPS app or by typing usps.com yourself.' }
),
s('pkg_011', 'sms', 1, 'package_delivery', false,
  { senderName: 'FedEx', senderAddress: '+18004633339', subject: '', bodyText: 'FedEx pk# 7125 8834 9012 has shipped and is estimated to arrive Thursday. Track at {{URL:https://www.fedex.com/fedextrack}}.' },
  { explanation: 'This shipping notice comes from FedEx\'s real customer service number and links to fedex.com tracking. It asks for nothing.', redFlags: [], takeaway: 'Shipping updates that only share tracking are normal. Fees or address "problems" are what to watch for.' }
),
s('pkg_012', 'email', 1, 'package_delivery', false,
  { senderName: 'Amazon Delivery Updates', senderAddress: 'delivery-updates@amazon.com', subject: 'Your order has arrived', toAddress: 'you', date: 'Today, 3:45 PM', bodyText: 'Your package for order #114-8829103 was delivered to your front porch.\n\nLeave feedback on the delivery experience at {{URL:https://amazon.com/track}}.\n\nAmazon' },
  { explanation: 'This delivery confirmation comes from an amazon.com address and links to amazon.com. It asks for nothing.', redFlags: [], takeaway: 'Confirmations after something arrives are routine. If you didn\'t order anything, check your orders in the app yourself.' }
),
s('pkg_013', 'email', 2, 'package_delivery', false,
  { senderName: 'UPS', senderAddress: 'pkginfo@ups.com', subject: 'UPS Update: Package Scheduled for Delivery Today', toAddress: 'you', date: 'Today, 7:02 AM', bodyText: 'Your package from Riverbend Outfitters is scheduled for delivery today by end of day.\n\nTracking number: 1Z 84V 2E9 03 4419 9271\n\nTrack or change your delivery in the UPS app or at ups.com.' },
  { explanation: 'This delivery update comes from ups.com, names the store you ordered from, and points to the UPS app or website. It asks for no fee or personal details.', redFlags: [], takeaway: 'Real delivery emails relate to something you ordered. Fees, "address problems," and links to unfamiliar sites are what to watch for.' }
),

// ═══════════════════════════════════════════════════════════════════
// LOTTERY & PRIZE
// ═══════════════════════════════════════════════════════════════════
s('lot_001', 'email', 1, 'lottery_winner', true,
  { senderName: 'International Lottery Commission', senderAddress: 'winner@intl-lottery-commission.com', subject: 'CONGRATULATIONS — Grand Prize Winner!', toAddress: 'you', date: 'Today, 6:00 AM', bodyText: 'CONGRATULATIONS!\n\nYou have been selected as the winner of the International Lottery! Your prize of $1,000,000 is ready.\n\nPlease send a processing fee of $250 to claim your prize at {{URL:https://claim-intl-lottery.com}}.\n\nInternational Lottery Commission' },
  { explanation: 'You can\'t win a lottery you never entered. Being asked to pay a "processing fee" to collect a prize is the core of this scam.', redFlags: ['Prize from a lottery you didn\'t enter', 'Fee to claim your winnings', 'Huge, life-changing amount'], takeaway: 'Never pay money to receive a prize. Delete the message.' }
),
s('lot_002', 'sms', 1, 'lottery_winner', true,
  { senderName: 'Prize Alert', senderAddress: '+19876540888', subject: '', bodyText: 'You\'ve won a FREE iPad! Claim your prize at {{URL:https://ipad-sweepstakes.com}}. Limited time offer!' },
  { explanation: 'Texts announcing a prize you never entered for are scams. The link leads to a site that collects your personal or card details.', redFlags: ['Prize you didn\'t enter for', 'Link to claim it', '"Limited time" pressure'], takeaway: 'Delete prize texts from contests you never entered.' }
),
s('lot_003', 'email', 2, 'lottery_winner', true,
  { senderName: 'Microsoft & AOL Sweepstakes', senderAddress: 'sweepstakes@microsoft-aol-prize.com', subject: 'Promotion Of Powerball Lottery Organization', toAddress: 'you', date: 'Yesterday, 4:00 PM', bodyText: 'Congratulations on being selected for the Microsoft & AOL Sweepstakes!\n\nYour prize of $5,000 is ready. To claim, visit {{URL:https://sweepstakes-claim.com}} and complete the registration form.\n\nSweepstakes Administration Office' },
  { explanation: 'This mixes well-known names into one made-up sweepstakes. The email comes from a .com address unrelated to either company and asks you to register on a third-party site.', redFlags: ['Big brand names on an unrelated website', 'Prize you never entered for'], takeaway: 'Real contests are listed on the company\'s own website. Check there, not through the email.' }
),
s('lot_004', 'email', 2, 'lottery_winner', true,
  { senderName: 'Prize Notification', senderAddress: 'claims@unclaimed-prizes.org', subject: 'NOTICE: Unclaimed Prize of $50,000', toAddress: 'you', date: 'Today, 11:00 AM', bodyText: 'NOTICE: You have an unclaimed prize of $50,000.\n\nContact the prize administrator at {{URL:https://claim-unclaimed-prize.com}} within 7 days or the prize will be forfeited.\n\nPrize Claims Office' },
  { explanation: 'Messages about an "unclaimed prize" with a forfeit deadline are a pressure tactic. You didn\'t enter anything, and the "administrator" will ask for fees or personal details.', redFlags: ['Prize you don\'t remember entering', '7-day forfeit deadline'], takeaway: 'Search for real unclaimed money on your state\'s official unclaimed property website, which you find yourself.' }
),
s('lot_005', 'email', 2, 'lottery_winner', true,
  { senderName: 'Viking River Cruises', senderAddress: 'prizes@viking-cruise-winner.com', subject: 'GRAND PRIZE — Viking River Cruise', toAddress: 'you', date: 'Today, 8:30 AM', bodyText: 'GRAND PRIZE: You\'ve won a Viking River cruise valued at $15,000!\n\nTo claim your prize, please pay a $99 administrative fee at {{URL:https://viking-prize-claim.com}}.\n\nViking River Cruises\nPrize Department' },
  { explanation: 'This uses a real cruise line\'s name, but the email comes from viking-cruise-winner.com and asks for an "administrative fee" to claim the prize.', redFlags: ['Fee to claim a prize', 'Sender isn\'t the company\'s real website', 'Prize you never entered for'], takeaway: 'Never pay to claim a prize. Check any promotion on the company\'s own website.' }
),
s('lot_006', 'sms', 1, 'lottery_winner', true,
  { senderName: 'Prize Winner', senderAddress: '+19876540666', subject: '', bodyText: 'Your $1,000,000 lottery prize is ready! Pay $500 in taxes to release funds. Text CLAIM to 55555 or visit {{URL:https://lottery-tax-payment.com}}' },
  { explanation: 'A real lottery doesn\'t ask you to pay taxes or fees before you get a prize. Paying "taxes" up front is the scam.', redFlags: ['Upfront "taxes" to release a prize', 'Huge prize you never entered for'], takeaway: 'Never pay money to receive money. Delete the message.' }
),
s('lot_007', 'sms', 1, 'lottery_winner', true,
  { senderName: 'Elon Musk', senderAddress: '+19876540444', subject: '', bodyText: 'I\'m giving away Bitcoin! Send 1 BTC to wallet {{URL:bc1qxxxxxxxxxxxxxxxxx}} and receive 2 BTC back. Limited time — act now!' },
  { explanation: 'Celebrities don\'t run giveaways that ask you to send crypto first. Anything sent to that wallet is gone.', redFlags: ['Celebrity name on a random text', 'Send crypto to get more back'], takeaway: 'Never send crypto to "double" it. Any "send first" offer is a scam.' }
),
s('lot_008', 'email', 1, 'lottery_winner', false,
  { senderName: 'Target', senderAddress: 'contests@target.com', subject: 'Summer Giveaway Results', toAddress: 'you', date: 'Yesterday, 3:00 PM', bodyText: 'Thanks for entering our summer giveaway!\n\nWinners will be announced next week and notified via the email address on file. Good luck!\n\nFrom contests.target.com' },
  { explanation: 'This is a follow-up to a contest you entered. It comes from target.com, gives a date, and doesn\'t ask for money or personal details.', redFlags: [], takeaway: 'Real contest emails relate to something you actually entered and never ask you to pay.' }
),
s('lot_009', 'email', 2, 'lottery_winner', true,
  { senderName: 'Instagram Giveaways', senderAddress: 'winner@instagram-giveaways-winner.com', subject: 'CONGRATULATIONS — iPhone Pro Winner!', toAddress: 'you', date: 'Today, 9:15 AM', bodyText: 'CONGRATULATIONS!\n\nYou have been randomly selected as the winner of our monthly iPhone Pro giveaway!\n\nTo claim your prize, verify your shipping address at {{URL:https://instagram-giveaway-claim.com}} within 48 hours.\n\nInstagram Giveaways Team' },
  { explanation: 'The email uses Instagram\'s name, but it comes from an unrelated .com address and asks you to "verify" your address on a third-party site within 48 hours.', redFlags: ['Sender isn\'t Instagram', 'Prize you never entered for', '48-hour deadline'], takeaway: 'Check real giveaways on the brand\'s official account or website, not through email links.' }
),
s('lot_010', 'email', 2, 'lottery_winner', true,
  { senderName: 'Golden Gate Law Firm', senderAddress: 'attorney@estate-law-ghana.com', subject: 'NOTICE OF INHERITANCE — Estate of Charles Whitmore', toAddress: 'you', date: 'Today, 6:00 AM', bodyText: 'Dear Sir/Madam,\n\nI am Attorney Mensah of Golden Gate Law Firm, Accra, Ghana. Your distant uncle, Mr. Charles Whitmore, recently passed away and left you an inheritance of $750,000.\n\nTo process the transfer, we need you to pay legal fees of $4,500 via wire transfer.\n\nPlease respond immediately with your bank details.\n\nAttorney Mensah\nGolden Gate Law Firm' },
  { explanation: 'This is an inheritance scam. A stranger claims a distant relative left you money, then asks for "legal fees" by wire transfer and your bank details.', redFlags: ['Inheritance from a relative you don\'t know', 'Fee requested by wire transfer', 'Request for bank details'], takeaway: 'Real inheritances go through probate courts. Never pay fees or share bank details to collect one.' }
),
s('lot_012', 'email', 1, 'lottery_winner', false,
  { senderName: 'New York Lottery', senderAddress: 'info@nylottery.ny.gov', subject: 'Drawing results for tonight\'s games', toAddress: 'you', date: 'Yesterday, 5:00 PM', bodyText: 'Tonight\'s drawing times:\n\nTake 5: 6:30 PM ET\nCash4Life: 9:00 PM ET\n\nCheck the results at {{URL:https://nylottery.ny.gov}} after the drawings.\n\nNew York Lottery' },
  { explanation: 'This email comes from the New York Lottery\'s official ny.gov address and shares drawing times. It doesn\'t claim you won or ask for anything.', redFlags: [], takeaway: 'Real lottery emails share information. A message saying you won something you didn\'t enter is the warning sign.' }
),
s('lot_013', 'email', 2, 'lottery_winner', false,
  { senderName: 'Starbucks Rewards', senderAddress: 'offers@starbucks.com', subject: 'You earned a free drink — enjoy on us!', toAddress: 'you', date: 'Today, 10:00 AM', bodyText: 'Happy Birthday! As a Starbucks Rewards member, enjoy a free handcrafted drink of any size on your birthday.\n\nOpen the Starbucks app to redeem your reward.\n\nThe Starbucks Team' },
  { explanation: 'This birthday reward comes from starbucks.com and tells you to open the app to redeem it. It doesn\'t ask for payment or personal details.', redFlags: [], takeaway: 'Real rewards are redeemed in the company\'s app or store, not through forms that ask for card details.' }
),
s('lot_014', 'email', 3, 'lottery_winner', false,
  { senderName: 'Riverside Hardware', senderAddress: 'rewards@riversidehardware.com', subject: 'You won our in-store holiday raffle!', toAddress: 'you', date: 'Today, 10:30 AM', bodyText: 'Congratulations! Your ticket was drawn in our holiday raffle at the Main Street store.\n\nYour prize, a $100 store gift card, is waiting at the customer service desk. Just bring this email and a photo ID.\n\nThere\'s nothing to pay and no information to send. Questions? Call the store at (555) 214-0190.' },
  { explanation: 'Winning messages are often scams, but this one is about a raffle you entered at a local store. You pick the prize up in person, and there\'s nothing to pay or send.', redFlags: [], takeaway: 'The question isn\'t "did I win?" but "did I enter, and are they asking for money or details?" Real prizes never require a fee.' }
),

// ═══════════════════════════════════════════════════════════════════
// ONLINE SHOPPING
// ═══════════════════════════════════════════════════════════════════
s('lot_011', 'sms', 1, 'online_shopping', true,
  { senderName: 'LuxeDeals', senderAddress: '+19876540620', subject: '', bodyText: 'LuxeDeals: Your order #LD-4482 is ready! Designer handbag (retail $1,299) — yours for $59. A $12 courier fee is required to release it from the warehouse: {{URL:https://luxedeals-ship.com}}' },
  { explanation: 'This is a shopping scam. Fake shops sell "designer" items at a tiny fraction of the price, then invent a fee to release the order. The item never arrives, or a cheap fake does.', redFlags: ['Price far below any real seller', 'Extra fee to "release" your order', 'Payment link in a text'], takeaway: 'Never pay fees through links in texts. If you ordered something, check the order on the store\'s website you type yourself.' }
),
s('shop_001', 'social', 2, 'online_shopping', true,
  { senderName: 'Kevin R.', senderAddress: 'Marketplace buyer', subject: '', platform: 'Facebook Marketplace', bodyText: 'Hi! Is the dresser still available? Before I drive over I want to make sure you\'re real, so many scammers on here lol. I\'m sending a code to your phone, can you tell me what it says?' },
  { explanation: 'The FTC warns about this trick: a "buyer" asks for a verification code sent to your phone. The code lets them set up an account, like a Google Voice number, in your name to scam other people.', redFlags: ['Asks you for a code sent to your phone', '"Make sure you\'re real" excuse', 'Buyer hasn\'t seen the item'], takeaway: 'Never share a verification code with anyone, for any reason. Real buyers can just come and look.' }
),
s('shop_002', 'web', 2, 'online_shopping', true,
  { senderName: 'ToyVault Outlet', senderAddress: 'toyvault-outlet.shop', subject: 'Holiday Toys 70% Off | Hard-to-Find Toys In Stock', platform: 'Search results', sponsored: true, bodyText: 'Top-rated toys, in stock and shipping today. Sold out everywhere else? Not here. Free 2-day shipping on all orders.' },
  { explanation: 'Scammers buy search ads that can appear right at the top of your results. A store you\'ve never heard of with sold-out toys at 70% off is a classic fake store.', redFlags: ['Sponsored result for an unknown store', 'Has what\'s sold out everywhere else', 'Huge discount on popular items'], takeaway: 'Scroll past the ads, or type the address of a store you know. Before buying from a new store, search its name plus "complaint" or "scam."' }
),
s('shop_003', 'social', 2, 'online_shopping', false,
  { senderName: 'Tom W.', senderAddress: 'Marketplace buyer', subject: '', platform: 'Facebook Marketplace', bodyText: 'Hi, is the bike still available? I can come by Saturday morning to look at it and pay cash if it works out.' },
  { explanation: 'This buyer wants to see the item in person and pay cash, which is what the FTC suggests for selling locally. There\'s no code, no overpayment, and no shipping request.', redFlags: [], takeaway: 'Meet in a public place and take cash or a payment you can confirm in your own app. Codes, overpayments, and "shipping agents" are the red flags.' }
),
s('shop_004', 'web', 2, 'online_shopping', false,
  { senderName: 'Target', senderAddress: 'target.com', subject: 'Holiday Toys : Target', platform: 'Search results', sponsored: false, bodyText: 'Shop holiday toys at Target. Choose same-day delivery, drive up, or order pickup.' },
  { explanation: 'This is a regular (not sponsored) search result for a store you know, at its real web address. The FTC notes that organic results below the ads are ranked by relevance, not by who paid the most.', redFlags: [], takeaway: 'Look at the web address before you click. A store you know, at its real address, is the safest choice.' }
),
s('shop_005', 'email', 1, 'online_shopping', false,
  { senderName: 'Riverbend Outfitters', senderAddress: 'orders@riverbendoutfitters.com', subject: 'Your order #RB-20419 has shipped', toAddress: 'you', date: 'Today, 3:12 PM', bodyText: 'Thanks for your order! Your Men\'s Fleece Jacket (Navy, L) shipped today with UPS.\n\nTrack it from your order history at riverbendoutfitters.com.\n\nQuestions? Reply to this email or call (555) 301-7788.' },
  { explanation: 'This shipping notice matches an order you placed, comes from the store\'s own address, and asks for nothing.', redFlags: [], takeaway: 'If you get a shipping notice for something you didn\'t order, don\'t click or call. Check your accounts by signing in yourself.' }
),
s('shop_006', 'social', 2, 'online_shopping', true,
  { senderName: 'Brandi M.', senderAddress: 'Marketplace seller', subject: '', platform: 'Facebook Marketplace', bodyText: 'Yes the patio set is still available! I have 4 other people asking though. If you Zelle me a $75 deposit now I can hold it for you. I\'m out of town, my cousin will be at the house Saturday, I\'ll send the address after.' },
  { explanation: 'The seller wants money before you\'ve seen anything, and won\'t give an address until you pay. If the patio set doesn\'t exist, a Zelle payment is very hard to get back.', redFlags: ['Deposit before you can see the item', '"4 other people asking" pressure', 'No address until you pay'], takeaway: 'For local sales, see the item first and pay when you pick it up. If a seller won\'t agree to that, walk away.' }
),
s('shop_007', 'sms', 1, 'online_shopping', false,
  { senderName: 'Maple Hollow Hardware', senderAddress: '+13035550172', subject: '', bodyText: 'Maple Hollow Hardware: Your order is ready for pickup at the front counter. We\'ll hold it until Saturday at 6 PM. Please bring a photo ID.' },
  { explanation: 'You placed this order, and the text only tells you it\'s ready. It has no link and doesn\'t ask for a payment or any personal details. Showing ID at a store counter is normal.', redFlags: [], takeaway: 'A pickup notice for something you ordered is normal. If you didn\'t order anything, don\'t reply. Look up the store\'s number yourself if you want to check.' }
),

// ═══════════════════════════════════════════════════════════════════
// EMPLOYMENT
// ═══════════════════════════════════════════════════════════════════
s('emp_001', 'sms', 1, 'employment', true,
  { senderName: 'Recruiter', senderAddress: '+19876543555', subject: '', bodyText: 'HI, ARE U LOOKING FOR A PART TIME REMOTE JOB? CAN MAKE $500-900 PER DAY. REPLY YES FOR DETAILS.' },
  { explanation: 'Unexpected texts promising hundreds of dollars a day for part-time work are job scams. There\'s no company name and no real job description.', redFlags: ['Pay that\'s too good to be true', 'No company name', 'Job offer you didn\'t apply for'], takeaway: 'Look for jobs on company websites or job boards you choose. Don\'t reply to unexpected job texts.' }
),
s('emp_002', 'sms', 2, 'employment', true,
  { senderName: 'HR Department', senderAddress: '+19876543444', subject: '', bodyText: 'Congratulations! You\'ve been selected for a remote data entry position paying $45/hour. To begin, pay a $75 processing fee for your work-from-home kit at {{URL:https://workkit-supplies.com}}' },
  { explanation: 'Real employers don\'t charge you to start a job. A "processing fee" for a work kit is how this scam makes money.', redFlags: ['Fee to start working', 'Hired without an interview', 'High pay for simple work'], takeaway: 'If a job asks you to pay up front, walk away.' }
),
s('emp_003', 'sms', 1, 'employment', true,
  { senderName: 'Recruiter', senderAddress: '+19876543333', subject: '', bodyText: 'Hey, I saw your profile. Interested in earning $260-$500/day working 60-90 minutes? DM me for details.' },
  { explanation: 'Unexpected messages offering hundreds of dollars for an hour of work are a common opener for task scams, where you\'re later asked to deposit money.', redFlags: ['Big pay for little work', 'No company named', 'Unexpected message'], takeaway: 'Don\'t respond to unexpected job offers. Real jobs involve an application and an interview.' }
),
s('emp_004', 'email', 2, 'employment', true,
  { senderName: 'New Employer', senderAddress: 'hr@remote-careers-now.com', subject: 'Welcome to Your New Position!', toAddress: 'you', date: 'Today, 10:00 AM', bodyText: 'Welcome to your new position!\n\nWe\'ve sent you a check for $2,500 to purchase equipment. Buy equipment from our vendor at {{URL:https://approved-equipment-vendor.com}} and wire back the excess to our company account.\n\nHuman Resources Department' },
  { explanation: 'This is a fake check scam. The check bounces days later, but by then you\'ve sent real money to the "vendor" or back to the company.', redFlags: ['Check before you\'ve done any work', 'Instructions to send money back', 'Required vendor'], takeaway: 'Never deposit a check and send part of the money to someone else. Real employers don\'t work that way.' }
),
s('emp_005', 'sms', 1, 'employment', true,
  { senderName: 'Recruiter', senderAddress: '+19876543222', subject: '', bodyText: 'Hello! I\'m a recruiter for a leading tech company. We\'re hiring for a position paying $8,000/month. No degree required. Interested?' },
  { explanation: 'A high salary with no degree, no company name, and no interview is bait. The goal is to get your personal details or money later.', redFlags: ['Pay that\'s out of line for the job', 'No company named', 'No interview mentioned'], takeaway: 'Research the company yourself and apply through its official website.' }
),
s('emp_006', 'sms', 2, 'employment', true,
  { senderName: 'Opportunity', senderAddress: '+19876543111', subject: '', bodyText: 'Be your own boss! Earn $500/day as a secret shopper. Deposit the check we mail you and forward excess to our account via Zelle.' },
  { explanation: 'Secret shopper jobs that send you a check to deposit and forward are fake check scams. When the check bounces, you owe the bank.', redFlags: ['Deposit a check and forward money', 'High pay for simple work', 'Payment app transfer'], takeaway: 'Never move money for an employer you haven\'t verified, especially after depositing their check.' }
),
s('emp_007', 'sms', 2, 'employment', true,
  { senderName: 'Employer', senderAddress: '+19876543000', subject: '', bodyText: 'Thank you for your interest in working with us. A check is being mailed to you for your services. Deposit the check and transfer the money via Zelle to our corporate account at the number below.' },
  { explanation: 'Being asked to deposit a check and send money through a payment app is a fake check scam. The check bounces, and the money you sent is gone.', redFlags: ['Deposit, then send money', 'No job details', 'Payment app transfer'], takeaway: 'Real employers pay you. They don\'t ask you to send money back.' }
),
s('emp_008', 'email', 2, 'employment', true,
  { senderName: 'Hiring Manager', senderAddress: 'jobs@customer-service-remote.com', subject: 'Customer Service Representative — $5,000/month', toAddress: 'you', date: 'Today, 2:00 PM', bodyText: 'Dear Candidate,\n\nWe are impressed with your qualifications for the Customer Service Representative position. Salary: $5,000/month. Work from home.\n\nReply to schedule interview.\n\nHiring Team' },
  { explanation: 'This offer is vague: no company name, a generic greeting, and a high salary for a job you may not have applied for. Replying puts you in touch with a scammer who will ask for personal details or money.', redFlags: ['Generic "Dear Candidate" greeting', 'No company named', 'Pay that seems high for the role'], takeaway: 'Before replying, look up the company and the job on the company\'s own website.' }
),
s('emp_009', 'sms', 2, 'employment', true,
  { senderName: 'Recruiter', senderAddress: '+19876542999', subject: '', bodyText: 'To start your new position, purchase the required equipment kit ($450) from our approved vendor at {{URL:https://approved-work-equipment.com}}. We\'ll reimburse after your first month.' },
  { explanation: 'Being told to buy equipment from an "approved vendor" before you start is a job scam. The vendor is the scammer, and the reimbursement never comes.', redFlags: ['Pay for equipment up front', 'Required vendor', 'Promise of later reimbursement'], takeaway: 'Real employers provide equipment or reimburse through payroll. They don\'t send you to a vendor first.' }
),
s('emp_010', 'email', 1, 'employment', false,
  { senderName: 'Indeed', senderAddress: 'no-reply@indeed.com', subject: 'New job matching your search', toAddress: 'you', date: 'Today, 9:30 AM', bodyText: 'A new job matching your search: Customer Service at Acme Corp. Posted today.\n\nApply at {{URL:https://www.indeed.com/jobs/view/12345678}}' },
  { explanation: 'This job alert comes from indeed.com and links to indeed.com. It names a company and asks for nothing.', redFlags: [], takeaway: 'Job alerts from a site you signed up for are normal. Still, research any employer before sharing personal details.' }
),
s('emp_011', 'email', 1, 'employment', false,
  { senderName: 'Lakeview Staffing', senderAddress: 'no-reply@lakeviewstaffing.com', subject: 'Interview confirmation — Customer Service, Part-Time', toAddress: 'you', date: 'Today, 10:45 AM', bodyText: 'Hi John,\n\nThis is a confirmation of your interview for the part-time Customer Service position at our Riverside location.\n\nDate: Thursday, 9:30 AM. Please bring a photo ID.\n\nIf you need to reschedule, call us at {{URL:1-855-555-0142}}.\n\nLakeview Staffing' },
  { explanation: 'This interview confirmation is specific about the company, role, time, and location, and gives a phone number. It doesn\'t ask for money or sensitive information.', redFlags: [], takeaway: 'Real interview messages are specific and never ask you to pay. Bringing an ID to an in-person interview is normal.' }
),
s('emp_012', 'email', 1, 'employment', false,
  { senderName: 'Walmart Careers', senderAddress: 'no-reply@jobs.walmart.com', subject: 'Application received — Front End Associate, Part-Time', toAddress: 'you', date: 'Yesterday, 4:20 PM', bodyText: 'Thank you for applying to the Front End Associate (Part-Time) position at store #1042.\n\nOur team reviews applications on a rolling basis. If you\'re selected, we\'ll contact you by email or phone to schedule a shift.\n\nWalmart Careers' },
  { explanation: 'This application confirmation comes from a walmart.com address and asks for nothing. It confirms something you did.', redFlags: [], takeaway: 'Confirmations of applications you actually submitted are normal. Be wary of offers for jobs you never applied for.' }
),
s('emp_013', 'social', 2, 'employment', true,
  { senderName: 'Amanda | Recruiter', senderAddress: '+1 (979) 555-0147', subject: '', platform: 'WhatsApp', bodyText: 'Hi, I\'m Amanda from Optima Digital. We\'re hiring remote "app optimizers": rate apps on our platform and earn $300 to $800 a day in commission. Training is free! To unlock higher-paying task sets, you just top up your account with crypto.' },
  { explanation: 'This is a task scam. The FTC says these start with unexpected messages about online "work" like rating products or apps. The earnings shown are fake, and victims are asked to deposit their own money, usually crypto, to unlock tasks or withdraw.', redFlags: ['Unexpected job offer on a messaging app', 'Pay for rating or liking things', 'Deposit money to earn more'], takeaway: 'Never pay anyone to get paid. Ignore unexpected job messages on WhatsApp, Telegram, or by text.' }
),
s('emp_014', 'email', 2, 'employment', false,
  { senderName: 'Hannah Lee', senderAddress: 'hannah.lee@meridianhealth.org', subject: 'Interview request: Patient Services Coordinator', toAddress: 'you', date: 'Today, 11:40 AM', bodyText: 'Hi Pat,\n\nThank you for applying for the Patient Services Coordinator role through our careers site. I\'d like to schedule a 30-minute phone interview. Are you available Tuesday or Wednesday afternoon?\n\nYou can also reach me at (555) 410-2276.\n\nHannah Lee\nTalent Acquisition, Meridian Health' },
  { explanation: 'This follows up on a job you applied for, comes from the employer\'s own domain, names a real person, and proposes a normal interview. It asks for no money or sensitive details.', redFlags: [], takeaway: 'Real recruiters reference your application and schedule an interview. Requests for fees, checks, or equipment purchases are the red flags.' }
),
s('emp_015', 'email', 1, 'employment', false,
  { senderName: 'LinkedIn', senderAddress: 'jobs-noreply@linkedin.com', subject: 'Your application was viewed by Meridian Health', toAddress: 'you', date: 'Yesterday, 2:05 PM', bodyText: 'Your application for Patient Services Coordinator was viewed by the hiring team at Meridian Health.\n\nSee your application status on LinkedIn.' },
  { explanation: 'This status update comes from linkedin.com about an application you submitted. It asks for nothing.', redFlags: [], takeaway: 'Status updates on applications you sent are normal. Unexpected job offers that skip the interview are not.' }
),

// ═══════════════════════════════════════════════════════════════════
// FAMILY EMERGENCIES
// ═══════════════════════════════════════════════════════════════════
s('fam_001', 'sms', 3, 'family_emergency', true,
  { senderName: 'Tommy (Grandson)', senderAddress: '+19876543210', subject: '', bodyText: 'Hi Grandma! It\'s Tommy. I am in so much trouble... I lost my wallet and need money for a taxi home. Can you please send $200 via Apple Gift Card to this number? Please don\'t tell Mom, she will be mad!' },
  { explanation: 'A text from a grandchild in trouble, asking for gift cards and secrecy, is a classic grandparent scam. Gift cards are hard to trace once you share the numbers.', redFlags: ['Request for gift cards', 'Request to keep it secret', 'Urgent story'], takeaway: 'Call your grandchild or another family member at a number you already have before doing anything.' }
),
s('fam_002', 'call', 3, 'family_emergency', true,
  { senderName: 'Grandson (AI Voice)', senderAddress: '+19876540001', subject: '', bodyText: '', callMessage: 'Transcript (voice sounds like your grandchild): "Grandma, I\'m so scared. I was in a car accident. The police are here. I need $800 for the tow truck and bail. Please send money to this number. Don\'t tell Mom or Dad — they\'ll lose their jobs."' },
  { explanation: 'Scammers can use short audio clips to imitate a loved one\'s voice. Panic, secrecy, and an urgent request for money are the signs to watch for, however real the voice sounds.', redFlags: ['Urgent request for money', 'Request to keep it secret', 'Voice that could be imitated'], takeaway: 'Hang up and call your family member at their usual number. A family code word helps too.' }
),
s('fam_003', 'call', 3, 'family_emergency', true,
  { senderName: 'Marriott Front Desk', senderAddress: '+18885550200', subject: '', bodyText: '', callMessage: 'Transcript: "Hello, I\'m calling from the Marriott front desk in Dallas. Your daughter Jane was brought here after an arrest for DUI. She asked us to call you. She needs $2,000 for bail. Please call our office at {{URL:1-855-555-0199}}."' },
  { explanation: 'This is a made-up emergency. A caller claiming to be a hotel says your daughter was arrested and needs bail, then gives you a separate number to call.', redFlags: ['Arrest story with a bail request', 'Callback number from the caller', 'Pressure to act fast'], takeaway: 'Hang up and call your daughter, or another relative, at a number you already have.' }
),
s('fam_004', 'sms', 2, 'family_emergency', true,
  { senderName: 'Daughter', senderAddress: '+19876540002', subject: '', bodyText: 'Mom, my bank account just got frozen and I can\'t reach them. My rent is due tonight and my landlord only takes Bitcoin. Can you buy $2,000 and send it to my wallet address? I\'ll pay you back as soon as my account is unfrozen — it should be tomorrow.' },
  { explanation: 'Requests for cryptocurrency from a "family member" are a common scam. Crypto payments are very hard to reverse, and real landlords don\'t require Bitcoin.', redFlags: ['Payment in cryptocurrency', 'Rent due tonight', 'Story about a frozen bank account'], takeaway: 'Call your relative at their usual number before sending anything.' }
),
s('fam_005', 'call', 3, 'family_emergency', true,
  { senderName: 'Dr. Smith', senderAddress: '+19876540003', subject: '', bodyText: '', callMessage: 'Transcript: "This is Dr. Smith from Central Hospital. Your grandson is in our emergency room. He was in a serious accident. Please call us back at {{URL:1-855-555-0147}} immediately."' },
  { explanation: 'Hospitals can call family members, so this could be real. But it gives you a callback number to use instead of the hospital\'s own. Scammers use fake emergencies to get money or information.', redFlags: ['Callback number given by the caller', 'Frightening news with few details'], takeaway: 'Look up the hospital\'s main number yourself and call it to check, or call your grandson\'s parents.' }
),
s('fam_006', 'call', 2, 'family_emergency', true,
  { senderName: 'Jail', senderAddress: '+19876540004', subject: '', bodyText: '', callMessage: 'Transcript: "Hello, your son is in custody at the county jail. You need to post $2,500 bail immediately or he\'ll spend the night. Call our bail office at {{URL:1-855-555-0198}}."' },
  { explanation: 'A caller demanding bail right away and giving a "bail office" number is a common scam. Bail is not paid by calling a number from a stranger.', redFlags: ['Immediate payment demand', 'Number given by the caller', 'Frightening story'], takeaway: 'Call your son directly, or look up the jail\'s number yourself on the official sheriff\'s website.' }
),
s('fam_007', 'sms', 2, 'family_emergency', true,
  { senderName: 'Son', senderAddress: '+19876540005', subject: '', bodyText: 'Mom I got arrested. I can\'t talk right now. I need you to call {{URL:1-855-555-0177}} for the bail bondsman. They need $1,000 deposit. Please hurry.' },
  { explanation: '"I can\'t talk right now" stops you from checking the story. The "bail bondsman" number is the scammer.', redFlags: ['Can\'t talk or verify', 'Bail money request', 'Number to call from the text'], takeaway: 'Call your son at his usual number, or call another family member, before doing anything.' }
),
s('fam_008', 'call', 3, 'family_emergency', true,
  { senderName: 'Unknown (Distorted Voice)', senderAddress: '+19876540006', subject: '', bodyText: '', callMessage: 'Transcript (voice sounds distorted, background noises): "This is your daughter. I\'ve been kidnapped. Do NOT call the police or I\'ll be hurt. Send 2 Bitcoin to this wallet address within 2 hours or..." [call ends]' },
  { explanation: 'Fake kidnapping calls use frightening noises and threats to stop you from thinking or calling anyone. Demands for crypto within hours are part of the script.', redFlags: ['Kidnapping threat', 'Demand for crypto', 'Instructions not to call anyone'], takeaway: 'Try to reach your daughter directly, or ask someone else to call her while you stay on the line. Contact the police.' }
),
s('fam_009', 'sms', 1, 'family_emergency', false,
  { senderName: 'Mom', senderAddress: '+14155559876', subject: '', bodyText: 'Hey, can you pick up some groceries on your way home? Running late from work. Love you!' },
  { explanation: 'This is an everyday message from family. It asks for nothing unusual.', redFlags: [], takeaway: 'Normal family texts are about everyday things. Money requests with secrecy are what to watch for.' }
),
s('fam_011', 'email', 1, 'family_emergency', false,
  { senderName: 'Pediatric Care Clinic', senderAddress: 'appointments@pediatriccare.com', subject: 'Appointment reminder — Tuesday', toAddress: 'you', date: 'Today, 9:00 AM', bodyText: 'This is a reminder of your child\'s upcoming appointment:\n\nDate: Tuesday at 10:30 AM\nProvider: Dr. Jennifer Lee\nLocation: 1200 Health Plaza, Suite 200\n\nTo reschedule, call (555) 234-5678 or visit patient portal at {{URL:https://my.pediatriccare.com}}.\n\nPediatric Care Clinic' },
  { explanation: 'This reminder is specific about the provider, time, and place, and gives a phone number and a portal to reschedule. It asks for nothing sensitive.', redFlags: [], takeaway: 'Reminders from providers you already use are normal. Be cautious if one asks for payment or your insurance details by email.' }
),
s('fam_012', 'sms', 1, 'family_emergency', false,
  { senderName: 'School Alert', senderAddress: '+18335550123', subject: '', bodyText: 'Lincoln Elementary: School will be closed tomorrow due to facility maintenance. Make-up learning details will be sent by the principal.' },
  { explanation: 'This school closure notice is informational. It names the school and asks for nothing.', redFlags: [], takeaway: 'Real school alerts inform you. Be wary of school messages that ask for payment through a link.' }
),
s('fam_014', 'call', 3, 'family_emergency', false,
  { senderName: 'St. Mary\'s Hospital', senderAddress: '+19705550188', subject: '', bodyText: '', callMessage: 'Transcript: "Hello, this is Rachel, a nurse in the emergency department at St. Mary\'s Hospital. Your husband Robert asked me to call you. He fell and hurt his wrist, but he\'s alert and comfortable and getting an X-ray now. If you\'d like to check on him, call the hospital\'s main number and ask for the emergency department."' },
  { explanation: 'Hospitals do call family members. This caller gives news, asks for nothing, and tells you to call the hospital\'s main number yourself to check.', redFlags: [], takeaway: 'A real hospital won\'t ask for payment or personal details on a call like this. Calling the hospital\'s main number yourself is always a safe check.' }
),

// ═══════════════════════════════════════════════════════════════════
// INVESTMENT & CRYPTO
// ═══════════════════════════════════════════════════════════════════
s('inv_001', 'email', 2, 'investment', true,
  { senderName: 'Crypto Investor', senderAddress: 'trades@crypto-profit-system.com', subject: '300% Returns on Crypto Investments', toAddress: 'you', date: 'Today, 7:00 AM', bodyText: 'I\'ve been making 300% returns on my crypto investments through an exclusive trading platform.\n\nThis is only open to a few people right now. Invest $500 and get $2,000 in 30 days.\n\nRegister at {{URL:https://crypto-profit-system.com}}' },
  { explanation: 'Promises of 300% returns in 30 days are a sure sign of fraud. Real investments carry risk and don\'t guarantee results.', redFlags: ['Guaranteed huge returns', '"Only open to a few people"', 'Unexpected investment pitch'], takeaway: 'Walk away from any investment that guarantees returns. Check advisers at investor.gov.' }
),
s('inv_002', 'email', 2, 'investment', true,
  { senderName: 'DeFi Protocol', senderAddress: 'info@defi-yield-farm.com', subject: 'Earn 3% Weekly Returns', toAddress: 'you', date: 'Today, 10:00 AM', bodyText: 'Join our DeFi protocol earning 3% weekly returns.\n\nWe\'ve already paid out $12M to investors. Register at {{URL:https://defi-yield-farm.com}} to start earning today.\n\nDeFi Yield Farm Team' },
  { explanation: 'A guaranteed 3% weekly return is far beyond what real investments pay. Earlier investors are often paid with new investors\' money, and the scheme collapses.', redFlags: ['Guaranteed weekly returns', 'Unverifiable payout claims'], takeaway: 'Be skeptical of any steady, high return. Look up the company and any adviser at investor.gov.' }
),
s('inv_003', 'sms', 1, 'investment', true,
  { senderName: 'Investment Alert', senderAddress: '+19876540777', subject: '', bodyText: 'BUY $MOONX NOW! It\'s going to 10x this week. Warren Buffett is buying. Don\'t miss out! {{URL:https://moonx-trading-pro.com}}' },
  { explanation: '"Buy now, it\'s going to 10x" texts are pump-and-dump schemes. Promoters hype a coin, sell when others buy, and the price crashes. Celebrity names are added to borrow trust.', redFlags: ['Celebrity name-dropping', 'Promise of huge gains this week', 'Pressure to buy now'], takeaway: 'Ignore investment tips by text. No legitimate adviser texts strangers to buy a coin.' }
),
s('inv_004', 'sms', 2, 'investment', true,
  { senderName: 'Trading Group', senderAddress: '+19876540666', subject: '', bodyText: 'Join my private crypto signal group. 95% win rate. Members averaging $5,000/week. Only $99/month. Join at {{URL:https://crypto-signals-premium.com}}' },
  { explanation: 'A paid group promising a 95% win rate and thousands a week is selling a fantasy. The fee is the first loss, and "signals" often push you onto fake platforms.', redFlags: ['Win rate that\'s too good', 'Income promises', 'Paid membership'], takeaway: 'Don\'t pay for trading signal groups. No one can promise consistent trading wins.' }
),
s('inv_005', 'sms', 2, 'investment', true,
  { senderName: 'Trading Partner', senderAddress: '+19876540555', subject: '', bodyText: 'My family\'s trading platform has insider algorithms that predict market movements. I\'ll show you how we\'ve been making consistent profits. Start with just $500.' },
  { explanation: 'Relationship-style investment scams talk about "family platforms" and "insider algorithms." The platform is fake, and early "profits" are made up to get bigger deposits.', redFlags: ['Insider or secret system', 'Small starting amount', 'Pitch from someone you only know by text'], takeaway: 'Never invest through a platform someone you met by text recommends. Check any firm at investor.gov.' }
),
s('inv_006', 'email', 2, 'investment', true,
  { senderName: 'Investment Platform', senderAddress: 'welcome@global-invest-pro.com', subject: 'Your Investment Account Is Approved', toAddress: 'you', date: 'Today, 12:00 PM', bodyText: 'Congratulations! Your investment account has been approved.\n\nDeposit your initial investment at {{URL:https://global-invest-pro.com}} to begin trading with our proprietary system.\n\nGlobal Invest Pro\nCustomer Onboarding' },
  { explanation: 'You can\'t be approved for an account you never opened. This email wants you to deposit money into a fake platform.', redFlags: ['Account you never applied for', 'Request to deposit money'], takeaway: 'Ignore it. Only open investment accounts with firms you choose and look up yourself.' }
),
s('inv_007', 'email', 2, 'investment', true,
  { senderName: 'Crypto Airdrop', senderAddress: 'claim@token-airdrop-claims.com', subject: 'You\'ve Been Selected for 100 $COIN Tokens!', toAddress: 'you', date: 'Today, 1:30 PM', bodyText: 'You\'ve been selected to receive 100 $COIN tokens worth $50,000!\n\nConnect your wallet at {{URL:https://token-airdrop-claim.com}} to claim your free tokens now.\n\nCrypto Airdrop Distribution' },
  { explanation: '"Connect your wallet to claim free tokens" is a common way to drain crypto wallets. Connecting to a malicious site can give it permission to move your funds.', redFlags: ['Free tokens you didn\'t expect', 'Request to connect your wallet', 'Unrealistic value'], takeaway: 'Never connect a crypto wallet to a site from an unexpected message.' }
),
s('inv_008', 'email', 2, 'investment', true,
  { senderName: 'Forex Guru', senderAddress: 'seminar@forex-masterclass.com', subject: 'How I Made $100,000 in 30 Days Trading Forex', toAddress: 'you', date: 'Yesterday, 8:00 PM', bodyText: 'Learn how I made $100,000 in 30 days trading forex.\n\nMy secret strategy revealed in my free webinar at {{URL:https://forex-masterclass.com}}. Limited seats available.\n\nForex Masterclass Academy' },
  { explanation: 'Income claims like $100,000 in 30 days are used to sell courses or push people onto risky or fake trading platforms.', redFlags: ['Huge income claim', '"Secret strategy"', 'Limited seats pressure'], takeaway: 'Be skeptical of anyone selling a secret to getting rich. Real trading involves real risk.' }
),
s('inv_009', 'sms', 2, 'investment', true,
  { senderName: 'Investment App', senderAddress: '+19876540444', subject: '', bodyText: 'Download the #1 investing app trusted by 1M+ users! Earn passive income from your phone. Download at {{URL:https://easy-invest-app.com}}' },
  { explanation: 'Investment apps should come from your phone\'s official app store. A download link in a text can lead to a fake app built to take your money or details.', redFlags: ['Download link in a text', 'Passive income promise', 'Unverifiable user numbers'], takeaway: 'Only install apps from your phone\'s official app store, and look up the company first.' }
),
s('inv_010', 'email', 1, 'investment', false,
  { senderName: 'Fidelity', senderAddress: 'service@fidelity.com', subject: 'Your Fidelity Account Statement', toAddress: 'you', date: 'Yesterday, 6:00 PM', bodyText: 'Your monthly Fidelity account statement is ready.\n\nSign in to view your details.\n\nSent from fidelity.com' },
  { explanation: 'This notice comes from fidelity.com and tells you to sign in to see your statement, without a link. It asks for nothing.', redFlags: [], takeaway: 'For statements, opening the app or typing the website yourself is always safest.' }
),
s('inv_011', 'email', 1, 'investment', false,
  { senderName: 'Charles Schwab', senderAddress: 'notifications@schwab.com', subject: 'Dividend Payment Received', toAddress: 'you', date: 'Today, 9:00 AM', bodyText: 'Your dividend payment of $45.23 from AAPL has been deposited to your account.\n\nView details at schwab.com' },
  { explanation: 'This notice comes from schwab.com and gives specific details. It doesn\'t ask you to do anything.', redFlags: [], takeaway: 'Real account notices inform you. Check details by signing in through the app or website yourself.' }
),
s('inv_013', 'email', 1, 'investment', false,
  { senderName: 'Vanguard', senderAddress: 'service@vanguard.com', subject: 'Your Vanguard account — quarterly statement available', toAddress: 'you', date: 'Yesterday, 4:00 PM', bodyText: 'Your quarterly Vanguard account statement is now available.\n\nSign in to view your statement, tax documents, and account performance.\n\nVanguard Customer Service' },
  { explanation: 'This statement notice comes from vanguard.com and tells you to sign in yourself. It doesn\'t include a login link or a request.', redFlags: [], takeaway: 'Notices that send you to sign in yourself, rather than through a link, are a good sign.' }
),
s('inv_014', 'social', 3, 'investment', true,
  { senderName: 'Linda Hoffman', senderAddress: 'Friend since 2014', subject: '', platform: 'Facebook Messenger', bodyText: 'Hi!! I have to tell you something. I\'ve been working with an investment mentor named Mr. Daniels and I made $8,200 in two weeks. I was skeptical too but it\'s real. He only takes a few people. Want me to give him your number?' },
  { explanation: 'This comes from a real friend\'s account, so the sender check passes. But scammers take over accounts and message the friends list, and a sudden pitch for a "mentor" with fast profits is a classic investment scam.', redFlags: ['Out-of-character pitch from a friend', 'Huge profits in a short time', '"He only takes a few people"'], takeaway: 'If a friend\'s message sounds unlike them, call or text them at a number you already have before replying.' }
),
s('inv_015', 'email', 1, 'investment', false,
  { senderName: 'Fidelity Investments', senderAddress: 'Fidelity.Alerts@fidelity.com', subject: 'Your tax forms are ready', toAddress: 'you', date: 'Today, 6:30 AM', bodyText: 'Your tax forms for your brokerage account are ready.\n\nTo view them, log in to Fidelity.com or the Fidelity app and go to Statements & Tax Forms.' },
  { explanation: 'This notice comes from fidelity.com and tells you to sign in yourself. It has no link and asks for nothing.', redFlags: [], takeaway: 'Tax-season messages are a favorite of scammers. Notices that tell you to sign in on your own are the safe kind.' }
),

// ═══════════════════════════════════════════════════════════════════
// SUBSCRIPTION & RENEWAL
// ═══════════════════════════════════════════════════════════════════
s('sub_001', 'email', 1, 'subscription', false,
  { senderName: 'Netflix', senderAddress: 'info@netflix.com', subject: 'Your membership is active', toAddress: 'you', date: 'Today, 8:00 AM', bodyText: 'Thank you for being a member!\n\nYour next billing date is the 15th. You can manage your plan at {{URL:https://netflix.com/youraccount}}.' },
  { explanation: 'This membership notice comes from netflix.com and links to your account page. It doesn\'t threaten suspension or ask for payment details.', redFlags: [], takeaway: 'If you want to check, open the Netflix app or type netflix.com yourself.' }
),
s('sub_002', 'email', 2, 'subscription', true,
  { senderName: 'Amazon Prime Support', senderAddress: 'billing@prime-renewals.com', subject: 'Action Required: Your Amazon Prime membership is renewing for $299.99', toAddress: 'you', date: 'Today, 10:30 AM', bodyText: 'Your subscription is set to renew at a special rate of $299.99 today.\n\nIf you wish to cancel or change your plan, please visit {{URL:https://cancel-prime-renewals.com}} immediately.\n\nAmazon Prime Support Team' },
  { explanation: 'A surprise renewal at an unusual price is designed to make you click "cancel" in a panic. The sender isn\'t amazon.com, and the cancel link goes to a lookalike site.', redFlags: ['Unexpected high charge', 'Sender isn\'t amazon.com', '"Cancel here" link'], takeaway: 'Check memberships in the Amazon app or by typing amazon.com yourself. Don\'t use cancel links in unexpected emails.' }
),
s('sub_003', 'sms', 2, 'subscription', true,
  { senderName: 'Netflix', senderAddress: '+19876540333', subject: '', bodyText: 'Netflix: We were unable to process your payment. Update your billing info at {{URL:https://netflix-billing-update.com}} before your account is suspended.' },
  { explanation: 'Payment-failed texts with a link are a common way to steal card numbers. The link isn\'t netflix.com, and the text comes from an ordinary phone number.', redFlags: ['Link that isn\'t netflix.com', 'Suspension threat', 'Request to update payment details'], takeaway: 'Check billing by opening the Netflix app or typing netflix.com yourself.' }
),
s('sub_004', 'email', 2, 'subscription', true,
  { senderName: 'Norton Antivirus', senderAddress: 'renewals@norton-security-renew.com', subject: 'URGENT: Your Norton subscription expires tomorrow', toAddress: 'you', date: 'Today, 7:00 AM', bodyText: 'Your Norton antivirus subscription expires tomorrow.\n\nRenew now at {{URL:https://norton-renewal-secure.com}} for $149.99 and protect your family.\n\nNorton Security Renewals' },
  { explanation: 'Fake renewal emails for antivirus software are common. This one comes from norton-security-renew.com, not Norton\'s website, and pushes you to pay through its link.', redFlags: ['Sender isn\'t the company\'s website', 'Payment link', '"Expires tomorrow" urgency'], takeaway: 'Check subscriptions by signing in to the company\'s website or app yourself.' }
),
s('sub_005', 'sms', 1, 'subscription', true,
  { senderName: 'Spotify', senderAddress: '+19876540222', subject: '', bodyText: 'Your Spotify Premium will expire in 24 hours. Reactivate at {{URL:https://spotify-reactivate.com}} to keep your music.' },
  { explanation: 'This text uses Spotify\'s name but links to spotify-reactivate.com, and comes from an ordinary phone number. A 24-hour deadline adds pressure.', redFlags: ['Link that isn\'t spotify.com', '24-hour deadline'], takeaway: 'Manage subscriptions in the app or by typing the company\'s website yourself.' }
),
s('sub_006', 'email', 2, 'subscription', true,
  { senderName: 'State Farm Insurance', senderAddress: 'billing@statefarm-renewals.net', subject: 'Your auto insurance policy is expiring — renew today', toAddress: 'you', date: 'Today, 9:15 AM', bodyText: 'Dear Valued Customer,\n\nYour State Farm auto insurance policy #SF-882947 expires in 7 days. Renew now at {{URL:https://statefarm-renew.com}} to avoid a lapse in coverage and a $200 late fee.\n\nState Farm Insurance\nPolicy Renewals Department' },
  { explanation: 'The email uses State Farm\'s name, but it comes from statefarm-renewals.net and links to another lookalike site. A late fee threat adds pressure.', redFlags: ['Sender isn\'t statefarm.com', 'Late fee threat', 'Renewal payment link'], takeaway: 'Renew insurance through your agent or by signing in to the insurer\'s website yourself.' }
),
s('sub_007', 'email', 2, 'subscription', true,
  { senderName: 'Microsoft 365', senderAddress: 'noreply@microsoft365-license.com', subject: 'Your Microsoft 365 license expires in 24 hours', toAddress: 'you', date: 'Today, 6:00 AM', bodyText: 'URGENT: Your Microsoft 365 license expires in 24 hours.\n\nAll your files will be locked and you will lose access to Outlook, Word, and Excel.\n\nRenew now for $89.99 at {{URL:https://office365-renewal.com}} before it\'s too late.\n\nMicrosoft 365 License Team' },
  { explanation: 'The email uses Microsoft\'s name, but it comes from microsoft365-license.com and links to office365-renewal.com. The threat to lock your files is there to scare you into paying.', redFlags: ['Sender isn\'t microsoft.com', 'Threat to lock your files', '24-hour deadline'], takeaway: 'Check your Microsoft 365 subscription by typing account.microsoft.com yourself.' }
),
s('sub_008', 'email', 1, 'subscription', false,
  { senderName: 'Adobe', senderAddress: 'notifications@adobe.com', subject: 'Your Adobe Creative Cloud plan is up for renewal', toAddress: 'you', date: 'Today, 10:00 AM', bodyText: 'Your Creative Cloud All Apps plan renews on the 1st of next month.\n\nYour current plan: $54.99/month billed annually.\n\nManage your plan at {{URL:https://account.adobe.com/plans}}\n\nAdobe Systems Inc.' },
  { explanation: 'This renewal reminder comes from adobe.com, shows the plan and price, and points to account.adobe.com. It doesn\'t demand anything.', redFlags: [], takeaway: 'A real reminder tells you what will happen and how to manage it. You can always type the website yourself to check.' }
),
s('sub_009', 'email', 1, 'subscription', false,
  { senderName: 'GEICO', senderAddress: 'noreply@geico.com', subject: 'Your auto insurance renewal is here', toAddress: 'you', date: 'Today, 8:30 AM', bodyText: 'Your GEICO auto insurance policy is up for renewal.\n\nReview your coverage options and renew online at {{URL:https://www.geico.com}}.\n\nQuestions? Call your agent at the number on your policy card.\n\nGEICO' },
  { explanation: 'This renewal reminder comes from geico.com and points to geico.com and your policy card. It doesn\'t threaten fees or deadlines.', redFlags: [], takeaway: 'For renewals, sign in to the insurer\'s website yourself or call the number on your policy card.' }
),
s('sub_011', 'email', 1, 'subscription', false,
  { senderName: 'Spotify', senderAddress: 'no-reply@spotify.com', subject: 'Your Spotify Premium receipt', toAddress: 'you', date: 'Today, 8:00 AM', bodyText: 'Thank you for your subscription to Spotify Premium Individual.\n\nAmount charged: $10.99\nNext billing date: the 15th of next month\n\nManage your plan at {{URL:https://www.spotify.com/account}}.\n\nSpotify' },
  { explanation: 'This receipt comes from spotify.com, shows a normal price, and links to your account page. It doesn\'t ask for anything.', redFlags: [], takeaway: 'If a receipt shows a charge you don\'t recognize, check it by signing in to the company\'s website yourself.' }
),
s('sub_012', 'email', 3, 'subscription', true,
  { senderName: 'PayPal', senderAddress: 'service@paypal.com', subject: 'Invoice from Geek Repair Services (#INV-4471)', toAddress: 'you', date: 'Today, 8:55 AM', bodyText: 'Geek Repair Services sent you an invoice for $499.99.\n\nNote from seller: Your 3-year protection plan renews today. If you did not authorize this charge, call our billing department at 1-888-555-0163 within 24 hours to cancel and receive a refund.\n\nView and pay invoice' },
  { explanation: 'The sender check passes: scammers can send real invoices through real payment services. The trap is in the "note from seller": a charge you don\'t recognize and a phone number to call, where someone will try to get remote access or your bank details.', redFlags: ['Invoice for something you never bought', 'Phone number in the seller\'s note', '24-hour pressure to call'], takeaway: 'Don\'t pay it and don\'t call the number. Sign in to your payment account yourself to check, and report the invoice to the payment service.' }
),
s('sub_013', 'email', 2, 'subscription', false,
  { senderName: 'Netflix', senderAddress: 'info@account.netflix.com', subject: 'An update on your membership price', toAddress: 'you', date: 'Today, 9:20 AM', bodyText: 'We\'re writing to let you know that the price of your plan is increasing by $2 a month, starting with your next billing date.\n\nYou don\'t need to do anything. To change your plan, go to Account on netflix.com or in the Netflix app.' },
  { explanation: 'A price change is unwelcome, but this notice comes from a netflix.com address, says you don\'t need to do anything, and points you to your account. It has no link to enter payment details.', redFlags: [], takeaway: 'Real notices tell you what\'s changing and where to manage it. Be wary of "payment failed" or "account suspended" messages with a link.' }
),

// ═══════════════════════════════════════════════════════════════════
// HEALTHCARE & MEDICARE
// ═══════════════════════════════════════════════════════════════════
s('hc_001', 'call', 3, 'healthcare', true,
  { senderName: 'Medicare Security', senderAddress: '+18776334227', subject: '', bodyText: '', callMessage: 'Transcript: "Hello, this is Linda from Medicare Security. We\'ve detected that your Medicare card has been compromised in a recent data breach. We need to issue you a new card. To verify your identity, can you provide your Social Security number and date of birth?"' },
  { explanation: 'Caller ID can be faked to look like Medicare. Medicare says it only calls and asks for personal information in limited situations, such as returning your call after you joined a plan. A surprise call asking for your Social Security number is a scam.', redFlags: ['Unexpected call about a "compromised" card', 'Request for your Social Security number', 'Caller ID can be faked'], takeaway: 'Hang up and call 1-800-MEDICARE (1-800-633-4227) yourself.' }
),
s('hc_002', 'sms', 1, 'healthcare', true,
  { senderName: 'Medicare Alert', senderAddress: '+18335550199', subject: '', bodyText: 'MEDICARE ALERT: Your Medicare benefits will be suspended in 48 hours unless you verify your information. Call 1-833-555-0199 or visit {{URL:https://medicare-verify-benefits.com}} immediately.' },
  { explanation: 'This text threatens to suspend your benefits unless you act right away, and points to a website that isn\'t medicare.gov. That pressure is a scam tactic.', redFlags: ['Threat to suspend benefits', 'Link that isn\'t medicare.gov', 'Urgent deadline'], takeaway: 'Check your benefits at medicare.gov, typed yourself, or by calling 1-800-MEDICARE (1-800-633-4227).' }
),
s('hc_003', 'email', 2, 'healthcare', true,
  { senderName: 'Community Health Outreach', senderAddress: 'register@free-flu-shot-benefits.com', subject: 'FREE Flu Shot Available Near You — Medicare Beneficiaries Only', toAddress: 'you', date: 'Today, 9:00 AM', bodyText: 'Great news! As a Medicare beneficiary, you qualify for a FREE flu shot at participating locations near you.\n\nTo register, please provide your Medicare number at {{URL:https://medicare-flu-shot-register.com}}.\n\nLimited appointments available!\n\nCommunity Health Outreach Program' },
  { explanation: 'Flu shots are widely available without registering online with your Medicare number. Asking for it through a third-party site is a way to commit medical identity theft.', redFlags: ['Request for your Medicare number', 'Site that isn\'t a government or provider website', '"Limited appointments" pressure'], takeaway: 'Only give your Medicare number to your doctors, pharmacy, and plan. Get flu shots through a pharmacy or doctor you choose.' }
),
s('hc_004', 'call', 2, 'healthcare', true,
  { senderName: 'Pharmacy Prior Auth', senderAddress: '+18555550177', subject: '', bodyText: '', callMessage: 'Transcript: "Hi, this is Tom from CVS Pharmacy. We\'re calling about your prescription for metformin. We need to verify your insurance for prior authorization. Can you read me the group number and ID number on the back of your insurance card? We also need a credit card on file for your copay."' },
  { explanation: 'Caller ID can be faked to show a pharmacy. Your pharmacy already has your insurance on file and wouldn\'t need you to read your card and give a credit card on a call it made.', redFlags: ['Asks you to read your insurance card', 'Asks for a credit card', 'Unexpected call'], takeaway: 'Hang up and call your pharmacy using the number on your prescription label.' }
),
s('hc_005', 'sms', 1, 'healthcare', true,
  { senderName: 'Walgreens', senderAddress: '+19876540888', subject: '', bodyText: 'Walgreens: Your prescription for lisinopril 10mg is ready for pickup. Confirm pickup time at {{URL:https://walgreens-rx-ready.com}} or visit your local store.' },
  { explanation: 'This text uses Walgreens\' name, but it comes from an ordinary phone number and links to walgreens-rx-ready.com, not walgreens.com.', redFlags: ['Link that isn\'t the pharmacy\'s website', 'Ordinary phone number'], takeaway: 'Check prescriptions in the pharmacy\'s official app or by calling the store.' }
),
s('hc_006', 'email', 2, 'healthcare', true,
  { senderName: 'Medicare Benefits', senderAddress: 'rewards@medicare-wellness-rewards.com', subject: 'CONGRATULATIONS — Free Apple Watch for Medicare Members!', toAddress: 'you', date: 'Today, 7:30 AM', bodyText: 'Congratulations! As a valued Medicare beneficiary, you have been selected to receive a FREE Apple Watch Ultra (worth $799) to help monitor your health!\n\nTo claim your free watch, verify your Medicare eligibility by providing your Medicare number at {{URL:https://medicare-health-watch.com}}.\n\nWhile supplies last!\n\nMedicare Wellness Rewards Program' },
  { explanation: 'Medicare doesn\'t give away smartwatches. "Free gift" offers that ask for your Medicare number are medical identity theft.', redFlags: ['Free expensive gift', 'Request for your Medicare number', '"While supplies last" pressure'], takeaway: 'Never give your Medicare number for a free offer. Report it to 1-800-MEDICARE (1-800-633-4227).' }
),
s('hc_007', 'call', 3, 'healthcare', true,
  { senderName: 'Medicare Enrollment', senderAddress: '+18006334227', subject: '', bodyText: '', callMessage: 'Transcript: "Hi there! My name is Maria and I\'m calling from Medicare enrollment. I noticed you\'re currently on a basic Medicare plan, but based on your profile, you qualify for an exclusive supplemental plan that covers 100% of dental, vision, and hearing — completely free. I can switch you right now. I just need your Medicare number to process the change."' },
  { explanation: 'Medicare says it will never call to sell you anything. Caller ID can be faked to look like 1-800-MEDICARE, and promises of free "100% coverage" are a sales trick to get your Medicare number.', redFlags: ['Unexpected call offering a plan change', '"100% free" coverage promise', 'Request for your Medicare number'], takeaway: 'Don\'t join or change plans on a call you didn\'t make. For free, unbiased help, contact your State Health Insurance Assistance Program (SHIP).' }
),
s('hc_008', 'email', 1, 'healthcare', false,
  { senderName: 'Medicare', senderAddress: 'no-reply@medicare.gov', subject: 'Medicare.gov account alert', toAddress: 'you', date: 'Yesterday, 3:00 PM', bodyText: 'You successfully signed in to your Medicare & You account.\n\nIf you did not sign in to your account, visit {{URL:https://www.medicare.gov}} to update your login information.\n\nMedicare' },
  { explanation: 'This notice comes from medicare.gov and points to medicare.gov. It only reports a sign-in and asks for nothing.', redFlags: [], takeaway: 'If a sign-in alert surprises you, type medicare.gov yourself and update your password.' }
),
s('hc_009', 'sms', 1, 'healthcare', false,
  { senderName: 'CVS Pharmacy', senderAddress: '43231', subject: '', bodyText: 'Your prescription is ready for pickup at CVS #3892 on Main St. Hours: 8AM-10PM. Reply HOURS for more info. CVS-Min OptOut' },
  { explanation: 'This pharmacy text comes from a short code, names a specific store, and includes opt-out instructions. It doesn\'t ask for payment or personal information.', redFlags: [], takeaway: 'Pharmacy texts that just say a prescription is ready are normal. Be cautious if one asks for payment or insurance details.' }
),
s('hc_010', 'email', 1, 'healthcare', false,
  { senderName: 'Patient Portal', senderAddress: 'appointments@myhealthportal.org', subject: 'Appointment reminder — Dr. Patel, Monday', toAddress: 'you', date: 'Today, 7:00 AM', bodyText: 'Reminder: You have an appointment scheduled.\n\nDate: Monday at 2:30 PM\nProvider: Dr. Priya Patel, Internal Medicine\nLocation: Community Health Center, 500 Oak Street, Suite 200\n\nPlease arrive 15 minutes early. To reschedule, call (555) 234-5678 or log in to your patient portal at {{URL:https://myhealthportal.org}}.\n\nCommunity Health Center' },
  { explanation: 'This reminder names a specific doctor, time, and location, and offers a phone number and portal to reschedule. It asks for nothing sensitive.', redFlags: [], takeaway: 'Reminders from providers you already use are normal. Call the office directly if anything seems off.' }
),
s('hc_011', 'call', 2, 'healthcare', false,
  { senderName: 'CVS Pharmacy', senderAddress: '+18005550175', subject: '', bodyText: '', callMessage: 'Transcript (automated): "This is CVS Pharmacy with a message for Pat. Your prescription is ready for pickup at the Main Street store. To hear store hours, press 1. To repeat this message, press 9."' },
  { explanation: 'This automated pickup reminder asks for no personal, insurance, or payment information.', redFlags: [], takeaway: 'Pickup reminders are normal. If a caller claiming to be your pharmacy asks for card or insurance details, hang up and call the number on your prescription label.' }
),
s('hc_012', 'email', 2, 'healthcare', false,
  { senderName: 'Sunrise Health Plans', senderAddress: 'member.services@sunrisehealthplans.com', subject: 'Your Annual Notice of Change is in the mail', toAddress: 'you', date: 'Today, 10:15 AM', bodyText: 'Each fall, your Medicare plan sends an Annual Notice of Change describing next year\'s costs and benefits. Yours was mailed this week and is also in your member portal.\n\nMedicare Open Enrollment runs October 15 to December 7. Questions? Call Member Services at the number on your member ID card.' },
  { explanation: 'This comes from your own plan\'s domain, describes a mailed notice, and points you to the number on your member ID card. It doesn\'t ask for your Medicare number or push a plan change.', redFlags: [], takeaway: 'Messages from your own plan are normal. Be cautious with unexpected calls or texts offering "better" plans.' }
),

// ═══════════════════════════════════════════════════════════════════
// RECOVERY SCAMS
// ═══════════════════════════════════════════════════════════════════
s('rec_001', 'email', 2, 'recovery', true,
  { senderName: 'IC3 Recovery Division', senderAddress: 'recovery@ic3-fbi-recovery.com', subject: 'Regarding Your Internet Crime Complaint — Fund Recovery Available', toAddress: 'you', date: 'Today, 10:00 AM', bodyText: 'We are writing regarding your complaint filed with the Internet Crime Complaint Center.\n\nOur Blockchain Recovery Unit has traced the funds associated with your case. To initiate the recovery process, an investigation fee of $1,500 is required.\n\nSubmit your fee at {{URL:https://ic3-fund-recovery.com}} and our team will begin the recovery process within 48 hours.\n\nIC3 Recovery Division\nFBI Internet Crime Complaint Center' },
  { explanation: 'IC3 is the FBI\'s complaint website, and filing there is free. It doesn\'t have a "Recovery Division" that charges investigation fees. This email comes from a .com address, not ic3.gov.', redFlags: ['Fee to recover lost money', 'Sender isn\'t ic3.gov', 'Claim your funds were traced'], takeaway: 'Anyone who asks for a fee to recover scam losses is running another scam.' }
),
s('rec_002', 'sms', 1, 'recovery', true,
  { senderName: 'Fund Recovery', senderAddress: '+19876540999', subject: '', bodyText: 'Lost money to a scam? Our FBI-licensed recovery team has helped 500+ victims recover their stolen crypto and wire transfers. 95% success rate. Text RECOVER to {{URL:1-855-555-0199}} to start your free consultation.' },
  { explanation: 'No private company is "FBI-licensed." Recovery services that contact people who lost money are often the same scammers coming back for more.', redFlags: ['Fake FBI licensing claim', 'Unverifiable success rate', 'Unexpected recovery offer'], takeaway: 'Report scams for free at ReportFraud.ftc.gov and ic3.gov. Don\'t pay anyone to get your money back.' }
),
s('rec_003', 'call', 3, 'recovery', true,
  { senderName: 'FBI Agent (Video Call)', senderAddress: '+12025550177', subject: '', bodyText: '', callMessage: 'Transcript (video call shows person with FBI badge and seal): "This is Special Agent Davis with the FBI. I\'m calling about your IC3 complaint #IC-44891. We\'ve located the funds in an offshore account. To secure them before the scammers move the money, you need to deposit $3,000 into a secure government holding account. I can guide you through the process right now on this call."' },
  { explanation: 'A video call with a badge proves nothing. Law enforcement doesn\'t ask victims to deposit money into a "secure government account." Scammers may know details about your case, sometimes because they\'re the same people who took your money.', redFlags: ['Request to deposit money', '"Secure government account"', 'Pressure to act right now'], takeaway: 'Hang up. Never send money to get money back, no matter who claims to be calling.' }
),
s('rec_004', 'email', 2, 'recovery', true,
  { senderName: 'Meridian Recovery Partners', senderAddress: 'cases@meridian-recovery-partners.com', subject: 'We Can Recover Your Lost Cryptocurrency', toAddress: 'you', date: 'Today, 2:00 PM', bodyText: 'Have you lost money to cryptocurrency fraud? Meridian Recovery Partners has recovered over $40 million in stolen digital assets.\n\nOur blockchain forensic team can trace and recover your funds. Initial retainer: $5,000 (accepted via Bitcoin or Ethereum).\n\nVisit {{URL:https://meridian-recovery-partners.com}} to submit your case.\n\nMeridian Recovery Partners\nBlockchain Forensics & Asset Recovery' },
  { explanation: 'Recovery firms that ask for an upfront retainer in cryptocurrency are a common second scam. Big recovery claims can\'t be checked, and crypto payments are hard to reverse.', redFlags: ['Upfront fee in cryptocurrency', 'Unverifiable recovery claims', 'Unexpected offer'], takeaway: 'Check any lawyer through your state bar association. Don\'t pay anyone who promises to recover scam losses.' }
),
s('rec_005', 'email', 1, 'recovery', false,
  { senderName: 'FTC Consumer Alert', senderAddress: 'alerts@ftc.gov', subject: 'Warning: Recovery Scams Targeting Fraud Victims', toAddress: 'you', date: 'Yesterday, 11:00 AM', bodyText: 'The FTC is seeing a surge in scams targeting people who have already been defrauded.\n\n"Recovery scammers" promise to get your money back for a fee. These are second-generation scams that prey on your desire to recover losses.\n\nThe FTC does not charge fees to help victims of fraud. Report scams at {{URL:https://reportfraud.ftc.gov}}.\n\nFederal Trade Commission' },
  { explanation: 'This alert comes from ftc.gov and warns about recovery scams. It asks for nothing except that you report scams at the FTC\'s official site.', redFlags: [], takeaway: 'Official agencies don\'t charge fees to help scam victims.' }
),
s('rec_006', 'social', 2, 'recovery', true,
  { senderName: 'jenna.recovered', senderAddress: 'Not following you', subject: '', platform: 'Instagram', bodyText: 'Hi, I saw your comment about losing money to that crypto site 😢 The same thing happened to me and @asset_trace_pro got all $14,000 back for me in 3 days! Message him, he\'s legit 🙏' },
  { explanation: 'Scammers watch for people who post about losses, then recommend a "recovery expert" who charges a fee. The FTC says to never pay upfront for help getting your money back.', redFlags: ['Stranger who saw your post about a loss', 'Recommends a recovery "expert"', 'Fast, too-good results'], takeaway: 'Report scam losses for free at ReportFraud.ftc.gov and ic3.gov. Anyone charging to recover your money is running another scam.' }
),
s('rec_007', 'call', 2, 'recovery', true,
  { senderName: 'Consumer Refund Center', senderAddress: '+12025550143', subject: '', bodyText: '', callMessage: 'Transcript: "This message is for the account holder. You\'re owed a $2,400 refund from a tech support company that was shut down by federal regulators. To release your refund, we need to verify your bank account and collect a one-time processing fee of $199. Call us back at 1-844-555-0121."' },
  { explanation: 'The FTC says government agencies and legitimate organizations will never ask for money to help you get a refund, and won\'t ask for your financial account numbers.', redFlags: ['Fee to receive a refund', 'Request for bank account details', 'Unexpected call about money you\'re "owed"'], takeaway: 'Never pay to get a refund. Hang up and check for real refund programs at ftc.gov, typed yourself.' }
),
s('rec_008', 'email', 2, 'recovery', false,
  { senderName: 'Maple Hollow Bank Claims', senderAddress: 'claims@maplehollowbank.com', subject: 'Update on your fraud claim #48213', toAddress: 'you', date: 'Today, 4:05 PM', bodyText: 'We\'ve finished reviewing your fraud claim #48213.\n\nA credit of $640.00 has been posted to your checking account ending 4410. There\'s nothing more you need to do.\n\nIf you have questions, call the number on the back of your card.' },
  { explanation: 'This update comes from your bank about a claim you filed, says there\'s nothing more to do, and points to the number on your card. It asks for no fee or details.', redFlags: [], takeaway: 'Real claim updates come from the institution you filed with. Anyone who contacts you first offering to recover money for a fee is a scammer.' }
),

// ═══════════════════════════════════════════════════════════════════
// CHARITY & DISASTER RELIEF
// ═══════════════════════════════════════════════════════════════════
s('char_001', 'call', 2, 'charity', true,
  { senderName: 'Veterans Support Line', senderAddress: '+18885550146', subject: '', bodyText: '', callMessage: 'Transcript: "Hi, this is Dave, calling on behalf of veterans in your area. We want to thank you for your generous pledge last year! Can we count on you for $50 again this year? The quickest way is a gift card. You can pick one up at the store and read me the numbers."' },
  { explanation: 'Thanking you for a pledge you don\'t remember is a common trick to make a call feel familiar. Real charities take checks and credit cards. No real charity asks for a donation by gift card.', redFlags: ['Thanks for a pledge you don\'t remember', 'Asks for a gift card', 'No charity name, just "veterans in your area"'], takeaway: 'Ask for the charity\'s exact name, then hang up and look it up yourself. If it checks out, give through its own website by credit card or check.' }
),
s('char_002', 'sms', 1, 'charity', true,
  { senderName: 'Relief Alert', senderAddress: '+19295550113', subject: '', bodyText: 'Families hit by the flooding have lost everything. Every $25 feeds a family tonight. Please give now: {{URL:https://flood-families-relief.org}}' },
  { explanation: 'Fake "relief" groups appear within hours of a disaster. This one is an unexpected text from an unknown number, with a link to a group you\'ve never heard of.', redFlags: ['Unexpected text from an unknown number', 'Pressure to give tonight', 'Relief group you\'ve never heard of'], takeaway: 'To help after a disaster, give to a charity you already know, on the website you type yourself. If you want to give by text, confirm the number on the charity\'s website first.' }
),
s('char_003', 'email', 2, 'charity', false,
  { senderName: 'Maple Hollow Food Pantry', senderAddress: 'giving@maplehollowpantry.org', subject: 'Your donation receipt', toAddress: 'you', date: 'Today, 9:05 AM', bodyText: 'Thank you for your gift of $40 on our website yesterday. Please keep this email as your receipt for tax purposes. No goods or services were provided in exchange for your gift.\n\nOur annual report, including how donations are used, is at maplehollowpantry.org/report.\n\nMaple Hollow Food Pantry' },
  { explanation: 'This receipt matches a donation you made, comes from the charity\'s own address, and asks for nothing. Charities send receipts like this after you give.', redFlags: [], takeaway: 'A receipt for a gift you remember is normal. If you get one for a donation you didn\'t make, contact the charity using details you look up yourself.' }
),
s('char_004', 'web', 2, 'charity', false,
  { senderName: 'American Red Cross', senderAddress: 'redcross.org', subject: 'Donate Now | American Red Cross', platform: 'Search results', sponsored: false, bodyText: 'Help people affected by disasters. Give online, or donate by phone or mail.' },
  { explanation: 'This is a regular search result, not an ad, for a charity you know, at its real web address, redcross.org.', redFlags: [], takeaway: 'Check the web address before you give. Donating on a charity\'s own website, by credit card, is one of the safest ways to give.' }
),
s('char_005', 'social', 2, 'charity', true,
  { senderName: 'Help Owen Heal', senderAddress: 'Page created 3 days ago', subject: '', platform: 'Facebook', bodyText: 'Thank you for following Owen\'s story 🙏 His surgery is Friday and the hospital needs $3,000 by tonight. Fundraiser sites take a cut, so please send gifts straight to our Cash App or Zelle. Every dollar counts!' },
  { explanation: 'Photos and stories can be copied from a real family. This page is only days old, needs the money tonight, and only takes payment apps. The FTC warns that a charity that can only be paid that way is likely a scam.', redFlags: ['Page is only a few days old', 'Money needed by tonight', 'Only takes Cash App or Zelle'], takeaway: 'Before you give to someone\'s personal fundraiser, check with a person who knows the family. If nobody can confirm it, give to a charity you can look up instead.' }
),
s('char_006', 'call', 2, 'charity', true,
  { senderName: 'Fallen Officers Fund', senderAddress: '+18665550128', subject: '', bodyText: '', callMessage: 'Transcript: "Good afternoon, this is Rick with the Fallen Officers Fund. We\'re helping the families of officers in your county. I have a driver in your neighborhood until five today. If you put $100 cash in an envelope, he can pick it up at your door. Can I put you down for that?"' },
  { explanation: 'The FTC lists cash donations and offers to send someone to collect right away as signs of a charity scam. The name sounds official, but a name proves nothing.', redFlags: ['Asks for cash', 'Offers to send a driver to your door', 'Has to happen today'], takeaway: 'Real charities are happy to get your gift tomorrow. Ask for the information by mail, look the group up yourself, and never hand cash to someone who comes to collect it.' }
),
s('char_007', 'email', 2, 'charity', false,
  { senderName: 'Maple Hollow Animal Rescue', senderAddress: 'giving@maplehollowrescue.org', subject: 'Your monthly gift for this month', toAddress: 'you', date: 'Today, 8:30 AM', bodyText: 'Thank you for being a monthly donor. Your gift of $15 was charged to your card ending 4410 today.\n\nYou can change or stop your monthly gift at any time by signing in at maplehollowrescue.org or calling the front desk.\n\nMaple Hollow Animal Rescue' },
  { explanation: 'You signed up for this monthly gift, and the amount is the one you chose. The email comes from the rescue\'s own address, has no link to click, and tells you how to stop.', redFlags: [], takeaway: 'Notices about a gift you set up are normal. Check your card statement now and then to make sure the amount is what you agreed to.' }
),
s('char_008', 'call', 1, 'charity', false,
  { senderName: 'Maple Hollow Food Pantry', senderAddress: '+13035550185', subject: '', bodyText: '', callMessage: 'Transcript: "Hi, this is Linda, one of the volunteers at the Maple Hollow Food Pantry. Thanks for signing up to help with the canned food drive. Just a reminder that drop-off is this Saturday from nine to noon at the pantry. No need to call back. See you there!"' },
  { explanation: 'This call is about something you signed up for. It doesn\'t ask for money, card numbers, or a call back.', redFlags: [], takeaway: 'Judge a call by what it asks you to do. A reminder that asks for nothing is fine. If a caller moves on to money, hang up and call the group yourself.' }
),

]; // end scenarios

// ─────────────────────────────────────────────────────────────────────
// Scenario Selection
// ─────────────────────────────────────────────────────────────────────

/** Relative selection weight per category (a scenario appears this many times in the pool). */
export const CATEGORY_WEIGHTS: Record<CategoryID, number> = {
  banking: 8,
  government: 6,
  tech_support: 5,
  romance: 5,
  investment: 5,
  healthcare: 5,
  family_emergency: 4,
  package_delivery: 4,
  lottery_winner: 4,
  online_shopping: 4,
  employment: 4,
  subscription: 3,
  charity: 3,
  recovery: 3,
};

/**
 * Builds the weighted selection pool.
 * @param exclude - scenario IDs that must not be picked (this session's questions)
 * @param seen - scenario IDs the user has answered before (any session). Unseen
 *   scenarios are preferred; seen ones are used only once everything else is excluded.
 * Falls back to ignoring `seen`, then to the full pool, so it never returns empty.
 */
export function buildWeightedPool(exclude?: string[], seen?: string[], category?: CategoryID): Scenario[] {
  const build = (skip: Set<string>) => {
    const pool: Scenario[] = [];
    for (const scenario of scenarios) {
      if (skip.has(scenario.id)) continue;
      if (category && scenario.category !== category) continue;
      const weight = CATEGORY_WEIGHTS[scenario.category] ?? 1;
      for (let i = 0; i < weight; i++) pool.push(scenario);
    }
    return pool;
  };
  const excluded = new Set(exclude ?? []);
  if (seen && seen.length > 0) {
    const unseen = build(new Set([...excluded, ...seen]));
    if (unseen.length > 0) return unseen;
  }
  const pool = build(excluded);
  return pool.length > 0 ? pool : build(new Set()); // everything excluded → full pool
}

/**
 * Returns a single scenario using weighted rotation, preferring ones the user hasn't seen.
 * @param exclude - Optional scenario IDs to exclude (session-level dedup)
 * @param seen - Optional scenario IDs answered in earlier sessions (from progress history)
 */
export function getWeightedScenario(exclude?: string[], seen?: string[], category?: CategoryID): Scenario {
  const pool = buildWeightedPool(exclude, seen, category);
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * A message to practice on after reading a Scamopedia article, or null when every message in
 * the category is excluded. Half the time it's a real one, so the article's topic doesn't give
 * the answer away. Prefers messages linked to the article, then ones not answered before.
 */
export function getArticleScenario(
  entryId: string,
  category: CategoryID,
  exclude: string[] = [],
  seen: string[] = [],
  wantScam = Math.random() < 0.5
): Scenario | null {
  const available = scenarios.filter((s) => s.category === category && !exclude.includes(s.id));
  if (available.length === 0) return null;
  let pool = available;
  for (const prefer of [
    (s: Scenario) => s.isScam === wantScam,
    (s: Scenario) => !seen.includes(s.id),
    (s: Scenario) => s.scamopediaEntryId === entryId
  ]) {
    const narrowed = pool.filter(prefer);
    if (narrowed.length > 0) pool = narrowed;
  }
  return pool[Math.floor(Math.random() * pool.length)];
}
