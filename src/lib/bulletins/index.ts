import type { CategoryID } from '../scamopedia/categories';

export type Vector = 'email' | 'sms' | 'call' | 'social' | 'mail' | 'web';

/** Target categories: static set used by filters and tags */
export const TARGET_CATEGORIES = [
  { value: 'seniors', label: 'Seniors' },
  { value: 'military', label: 'Military & Veterans' },
  { value: 'parents', label: 'Parents' },
  { value: 'homeowners', label: 'Homeowners' },
  { value: 'online-shoppers', label: 'Online Shoppers' },
  { value: 'investors', label: 'Investors' },
  { value: 'job-seekers', label: 'Job Seekers' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'prior-victims', label: 'Prior Scam Victims' },
  { value: 'everyone', label: 'Everyone' },
] as const;

/** Get display label for a target value */
export function getTargetLabel(value: string): string {
  return TARGET_CATEGORIES.find(c => c.value === value)?.label ?? value;
}

/** Get all target values (for filter validation) */
export function getTargetValues(): string[] {
  return TARGET_CATEGORIES.map(c => c.value);
}

/** Display labels for vector values: "SMS" stays an acronym */
const VECTOR_LABELS: Record<Vector, string> = {
  email: 'Email',
  sms: 'SMS',
  call: 'Call',
  social: 'Social',
  mail: 'Mail',
  web: 'Web'
};

/** Get display label for a vector value */
export function getVectorLabel(vector: Vector): string {
  return VECTOR_LABELS[vector];
}

/** Check if an entry's published date is within the last 30 days */
export function isCurrent(published: string): boolean {
  const date = new Date(published + 'T00:00:00Z');
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  return date >= thirtyDaysAgo;
}

/** Format an ISO date (YYYY-MM-DD) for display, e.g. "August 13, 2026".
 *  Parsed and rendered in UTC so the date never shifts a day for
 *  users west of UTC; locale pinned to en-US to match the US-focused content. */
export function formatDate(iso: string): string {
  const date = new Date(iso + 'T00:00:00Z');
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  });
}

export interface BulletinEntry {
  id: string;
  published: string;
  title: string;
  blurb: string;
  body: string;
  vector: Vector;
  targets: string[];
  scamopediaCategory?: CategoryID;
  sourceUrl: string;
  sourceName: string;
  whatToLookFor: string[];
  whatToDo: string;
}

// Bulletin entries sorted by published date, descending.
// Add new entries at the top of the array.
// Newest first. Each id is YYYY-MM-DD-slug, where the date is the published date; the id is also the page URL, so never change one.
export const bulletins: BulletinEntry[] = [
  {
    id: '2026-12-22-lookalike-passport-websites',
    published: '2026-12-22',
    title: 'Lookalike Passport Websites in Search Results Can Charge Extra Fees and Take Your Information',
    blurb: 'Online searches for passport services can lead to lookalike websites that only pretend to be affiliated with the Department of State. The FTC says these sites might charge extra fees and take your information, but give you nothing at all. The official website is Travel.State.gov.',
    body: 'Whether you\'re renewing a passport or applying for the first time, a quick online search is a common place to start. The FTC warns that clicking the top search results could lead to scammers, on sites that only pretend to be affiliated with the Department of State\'s passport services. A lookalike site might charge you extra fees and take your information, but give you nothing at all.\n\nTravel.State.gov is the official government website for passport services. There is a cost to get a passport, but you don\'t have to pay for forms or to set up appointments with the Department of State\'s passport agencies and centers. The State Department lists only two websites for applying for or renewing a passport online: opr.travel.state.gov and America.gov. Many of the search results that say you can renew online aren\'t official.\n\nSome private firms are registered as "passport couriers". They are not part of the Department of State. They can submit a paper application and pick up the passport when it\'s ready, if you can\'t do it yourself. But they charge additional fees, and they won\'t get your passport processed faster than if you submitted the application yourself. You can\'t submit a passport application online through a courier company.',
    vector: 'web',
    targets: ['everyone'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/12/take-pass-scammy-passport-websites',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Paid ads for passport services in your search results',
      'Any site other than opr.travel.state.gov or America.gov that says you can apply for or renew your passport online',
      'A charge for passport forms, or for setting up an appointment with a passport agency or center',
      'A courier company that says it can take your passport application online',
    ],
    whatToDo: 'Type Travel.State.gov directly into your browser, and check there for options if you need a passport quickly. If you may have shared personal information with a scam passport site, get help at IdentityTheft.gov/DataBreach, and report the site at ReportFraud.ftc.gov.',
  },
  {
    id: '2026-12-21-fake-lastpass-security-alerts',
    published: '2026-12-21',
    title: 'Fake LastPass Security Alerts Try to Steal Master Passwords and One-Time Codes',
    blurb: 'Emails made to look like LastPass security alerts lead to a convincing but fake login page. The goal is to steal the master password and one-time codes that protect a person\'s saved passwords. The campaign started on December 16, 2026, and LastPass is warning its users.',
    body: 'LastPass is a password manager. It keeps saved logins in a vault that is unlocked with one master password. On December 21, 2026, BleepingComputer reported that LastPass was warning users about emails made to look like its security alerts. The campaign started on December 16, 2026. The fake alerts imitate password change and account recovery requests, notices that multi-factor authentication was disabled, Emergency Access requests and warnings of unauthorized vault access.\n\nThe emails are sent from compromised email accounts, which makes them more likely to pass security filters and reach an inbox. The links go through a fake verification screen to a convincing LastPass login page at my[.]lastpass[.]co[.]com, with the person\'s email address already filled in. (The brackets are there so the address can\'t be clicked.) Master passwords and one-time codes entered there are passed to the real LastPass service in real time.\n\nSomeone who steals a master password and can log in to the account can open the vault, and even lock the owner out. As of the December 21 report, LastPass had not confirmed whether the campaign had successfully compromised any accounts.',
    vector: 'email',
    targets: ['everyone'],
    sourceUrl: 'https://www.bleepingcomputer.com/news/security/lastpass-warns-of-new-phishing-attacks-targeting-master-passwords/',
    sourceName: 'BleepingComputer',
    whatToLookFor: [
      'An unexpected email about a LastPass password change, account recovery, disabled multi-factor authentication, Emergency Access or unauthorized vault access',
      'A link in the email that leads to a login page with your email address already filled in',
      'A login page at my[.]lastpass[.]co[.]com',
    ],
    whatToDo: 'Don\'t click links in security alerts you didn\'t expect. Go to your account directly and check for alerts there. If you entered your master password or a code on a suspicious page, change the master password from a different device, end all active sessions and review your multi-factor authentication settings.',
  },
  {
    id: '2026-12-17-ftc-chairman-shoebox-money-scam',
    published: '2026-12-17',
    title: 'Scammers Posing as the FTC Chairman Tell People to Put Their Money in a Shoebox and Send It',
    blurb: 'Scammers are pretending to be FTC Chairman Andrew Ferguson. An unexpected call, text or computer pop-up leads to someone who says you\'re in trouble, and that they can secure your money if you put it all in a shoebox and send it to them. The FTC says that\'s a lie.',
    body: 'The FTC warns that scammers pretending to be its Chairman, Andrew Ferguson, are asking people to put their money in a shoebox and send it to them.\n\nIt can start with an unexpected call or text about a supposed fraudulent charge on one of your accounts. Or a warning pops up on your computer, saying there\'s something wrong and giving you a number to call. Either way, you end up on the phone with someone who says they\'re the FTC Chairman and you\'re in trouble. They say they can help clear your name and secure your money, if you put all of it in a shoebox and send it to them. The FTC says that\'s a lie.\n\nAccording to the FTC, no one from the agency will ever tell you to withdraw your money, mail it or give it to a courier. No one from the FTC will ever contact you unexpectedly and ask for money, financial information or your Social Security number. And no one from the FTC will ever threaten to arrest you, fine you or demand money to fix a problem. To check a story like this, search online for the name of the person or agency plus the word "scam".',
    vector: 'call',
    targets: ['everyone'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/12/scammers-are-still-pretending-be-chairman-andrew-ferguson',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'An unexpected call or text about a supposed fraudulent charge on one of your accounts',
      'A warning that pops up on your computer, saying something is wrong and giving you a number to call',
      'Someone who says they\'re the FTC Chairman, that you\'re in trouble, and that they can clear your name and secure your money',
      'Instructions to withdraw your money, mail it or give it to a courier',
    ],
    whatToDo: 'Hang up, and check the agency\'s official .gov website for contact information. Report anyone pretending to be from the FTC at ReportFraud.ftc.gov.',
  },
  {
    id: '2026-12-14-work-from-home-fake-check-scam',
    published: '2026-12-14',
    title: 'Work-From-Home Job Offers Can Come With a Fake Check That You Have to Repay',
    blurb: 'An unexpected message offers a remote job reshipping packages or doing data entry, with a flexible schedule and high salary. The "employer" may send a check and tell you to pass some of the money on. The check is fake, and the bank will want you to repay the full amount.',
    body: 'The FTC warns about scam offers of remote work that arrive as random texts, emails, messenger app or social media messages. A "recruiter" says they want you for a job reshipping packages or doing data entry, with a flexible schedule and high salary.\n\nThen come the requests involving money. They might say you need to buy office equipment or other supplies to do the job. They might also send you a check, so you can send some of that money to a vendor or someone else. The check is fake. It will bounce, and the bank will want you to repay the full amount, while the scammer keeps the money you sent.\n\nThe FTC\'s advice is to ignore generic and unexpected texts, WhatsApp or Telegram messages about jobs, because real employers will never contact you that way. Search online for the company name with words like "complaint", "review" or "scam". And don\'t rely on a check that seems to have "cleared": no honest potential employer will ever send you a check to deposit and then tell you to send on part of the money. The FTC says that\'s always a scam.',
    vector: 'sms',
    targets: ['job-seekers'],
    scamopediaCategory: 'employment',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/12/avoiding-work-home-scams-holiday-season',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A generic, unexpected text, WhatsApp or Telegram message about a job',
      'A remote job reshipping packages or doing data entry that promises a flexible schedule and high salary',
      'A request to buy office equipment or other supplies to do the job',
      'A check to deposit, with instructions to send part of the money to a vendor or someone else',
    ],
    whatToDo: 'Ignore unexpected messages about jobs, and talk to someone you trust before accepting an offer. Never deposit a check and send on part of the money for an employer. Report job scams at ReportFraud.ftc.gov.',
  },
  {
    id: '2026-12-10-fake-seasonal-job-ads',
    published: '2026-12-10',
    title: 'Fake Seasonal Job Ads Pose as Companies You Know and Ask for Your Social Security Number',
    blurb: 'Scammers post temporary job ads on job websites and social media, posing as companies you know that are likely hiring for the holidays. When you click to apply, you land on a site that has nothing to do with that company, and the application asks for your driver\'s license, Social Security or bank account number.',
    body: 'The FTC warns that the holidays bring more opportunities for seasonal work, and some of the temporary job postings on job websites and social media are scams. Scammers post job ads posing as companies you know, which are likely hiring for the holidays.\n\nThe giveaway comes when you click to apply: you are redirected to a site that has nothing to do with the company you thought you were applying to. There, the application asks for your driver\'s license, Social Security or bank account number. According to the FTC, employers don\'t usually require that level of information before you get an offer.\n\nBefore you fill anything in, look at the web address and confirm that it\'s the employer\'s website. If you\'re not sure, contact the employer at a phone number or email address you know is real. It also helps to describe the offer to someone you trust, which gives you time to confirm that the offer is real. More tips on spotting job scams are at ftc.gov/jobscams.',
    vector: 'web',
    targets: ['job-seekers'],
    scamopediaCategory: 'employment',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/12/looking-seasonal-work-steer-clear-job-scams',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A seasonal job ad from a company you know that, when you click to apply, sends you to a site that has nothing to do with that company',
      'A web address that is not the employer\'s own website',
      'An application that asks for your driver\'s license, Social Security or bank account number before you get an offer',
    ],
    whatToDo: 'Confirm the web address is the employer\'s website before entering any information, and if you\'re not sure, contact the employer at a phone number or email address you know is real. Describe the offer to someone you trust before you share personal details.',
  },
  {
    id: '2026-12-03-home-warranty-letter-scam',
    published: '2026-12-03',
    title: 'Home Warranty Letters That Seem to Come From Your Mortgage or Utility Company May Be a Scam',
    blurb: 'Letters offering a home warranty can seem to come from your mortgage or utility company and use urgent wording like "final notice" or "immediate response required." The FTC warns that scammers might claim relationships with companies you know when they really don\'t, or say you\'re required to have the coverage when you\'re not.',
    body: 'The FTC is warning about letters in the mail that offer a home warranty and seem to come from your mortgage or utility company. They may grab your attention with language like "final notice" or "immediate response required" at the top.\n\nAccording to the FTC, scammers might claim to have relationships with companies you know, like your mortgage or utility company, when they really don\'t. They might also lie and say you\'re required to have this coverage when you\'re not.\n\nTo check, call your mortgage or utility company using a phone number you know to be true, not one listed on the letter, and ask if they really have a relationship with the home warranty company. If they do, confirm whether your loan or utility account requires a warranty. If not, ignore the letter. If a home warranty does interest you, remember that it is really just a service contract: take time to do some research, ask friends and family for referrals, and get the offer in writing and review it carefully.',
    vector: 'mail',
    targets: ['homeowners'],
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/12/home-warranty-letter-may-not-be-what-it-seems',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A letter about a home warranty that seems to come from your mortgage or utility company',
      'Urgent wording at the top, like "final notice" or "immediate response required"',
      'Claims of a relationship with a company you know, such as your mortgage or utility company',
      'A claim that you\'re required to have the coverage'
    ],
    whatToDo: 'Call your mortgage or utility company at a phone number you know to be true, not one listed on the letter, to check if they really have a relationship with the home warranty company. Report anything that\'s a scam to the FTC at ReportFraud.ftc.gov.'
  },
  {
    id: '2026-11-30-giving-tuesday-charity-scams',
    published: '2026-11-30',
    title: 'Charity Scammers Use Sound-Alike Names and Impersonate Real Charities on Crowdfunding Sites',
    blurb: 'Ahead of Giving Tuesday 2026, the FTC warned that scammers might use names that sound like a well-known charity, or impersonate real charities on crowdfunding websites, to confuse people into donating to them instead. Checking a charity before giving helps make sure a donation reaches the cause it was meant for.',
    body: 'Ahead of Giving Tuesday 2026, the FTC reminded donors that scammers might use names that sound like a well-known charity, or even impersonate real charities on crowdfunding websites, to confuse people into donating to them instead.\n\nBefore giving, the FTC suggests searching the name of the organization plus the word "complaint," "review," "rating," or "scam," and looking up charities on places like Charity Watch and Give.org. If the request to donate comes on social media, research that, too.\n\nDonate using contact information you know is real. If someone asks you to donate by text, use the charity\'s website to confirm you have the right number. And don\'t donate to anyone who says you can only pay by cash, gift card, wiring money, or cryptocurrency.',
    vector: 'web',
    targets: ['everyone'],
    scamopediaCategory: 'charity',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/11/how-avoid-charity-scams-when-donating-giving-tuesday',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A charity name that sounds like a well-known charity',
      'A crowdfunding page that impersonates a real charity',
      'A request to donate by text from a number you haven\'t confirmed on the charity\'s website',
      'Being told you can only pay by cash, gift card, wiring money, or cryptocurrency'
    ],
    whatToDo: 'Look up the charity on Charity Watch or Give.org and donate using contact information you know is real. If you spot a charity scam, report it to the FTC at ReportFraud.ftc.gov.'
  },
  {
    id: '2026-11-24-task-based-job-scams',
    published: '2026-11-24',
    title: 'Task-Based Job Scams Pay You at First, Then Ask You to Deposit Your Own Money',
    blurb: 'Scammers send texts and direct messages offering easy online work, like rating products or clicking on ads. The job seems legitimate at first and may even pay. Then you are told to deposit your own money, often in cryptocurrency, and in the end you are blocked from withdrawing anything.',
    body: 'Task-based job scams start with a text or direct message offering online work such as rating products, reviewing businesses, clicking on ads, or completing repetitive tasks. At first the job seems legitimate, and you may even get paid in the beginning. The Better Business Bureau says employment scams were the 2nd riskiest scam for individuals in 2025.\n\nEventually, you are told to deposit your own money, often using cryptocurrency, to unlock additional tasks, correct a negative balance, qualify for a higher commission, or withdraw your earnings. The requested deposits typically grow larger over time. The earnings displayed on the platform are fake, and the scammers may demand additional payments for fees, taxes, or account verification. Ultimately, you are blocked from withdrawing the funds and left without pay.\n\nLegitimate employers will not require you to deposit money or cryptocurrency to complete tasks or withdraw earnings. Before accepting an offer or completing any tasks, verify the company and job opening on your own.',
    vector: 'sms',
    targets: ['job-seekers'],
    scamopediaCategory: 'employment',
    sourceUrl: 'https://www.bbb.org/article/scams/44603-bbb-scam-alert-task-based-employment-scams-want-your-money',
    sourceName: 'BBB Scam Alert',
    whatToLookFor: [
      'An unexpected job offer by text message, WhatsApp, social media, or another messaging platform',
      'High pay for simple tasks such as rating products, liking content, or "optimizing" apps',
      'A request to deposit your own money, often in cryptocurrency, to unlock tasks or withdraw earnings',
      'Demands for more payments for fees, taxes, or account verification before you can be paid',
    ],
    whatToDo: 'Never pay to get paid. Research the job and verify the company on your own, and report a task scam at BBB Scam Tracker.',
  },
  {
    id: '2026-11-24-organized-crime-behind-common-scam-calls',
    published: '2026-11-24',
    title: 'Jury Duty, Sweepstakes, Inheritance and Crypto Scam Calls May Be Tied to Organized Crime',
    blurb: 'The FTC says calls about missed jury duty, sweepstakes winnings, inheritances you must pay to collect, and crypto "opportunities" are all scams, and some may be connected with organized crime. Three warning signs give them away, no matter who is behind them.',
    body: 'A call about missing jury duty, a sweepstakes you won, an inheritance you would have to pay to get, or a crypto investment "opportunity" is a scam. According to the FTC, the caller might also be connected with organized crime.\n\nIn November 2026, the Department of Justice, the FTC and other agencies announced results of a cross-government effort against these global networks: over 400 cases and more than 800 defendants. Examples include prison gangs in Georgia running jury duty cons, Jamaican nationals pitching fake sweepstakes winnings, Nigerian nationals running inheritance scams, and Southeast Asian scam centers pitching fake crypto opportunities.\n\nHowever big the operation behind them, these calls share the same warning signs. The FTC encourages everyone to share their scam stories with anyone who will listen, and offers graphics and messages for social media at ftc.gov/ScamStories.',
    vector: 'call',
    targets: ['everyone'],
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/11/share-your-scam-story-global-fraud-networks-and-you',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Someone who reaches out with a problem (or a prize) and says immediate payment is the answer',
      'A demand that you pay only by gift card, money transfer, crypto, or bank transfer',
      'Being told to keep it secret',
      'A claim that you missed jury duty, won a sweepstakes, or must pay to receive an inheritance',
    ],
    whatToDo: 'Only scammers demand immediate payment, insist on gift cards, money transfers, crypto, or bank transfers, or tell you to keep it secret, so stop and do not pay. Then help others by sharing your scam story with anyone who will listen.',
  },
  {
    id: '2026-11-19-holiday-shopping-search-ad-scams',
    published: '2026-11-19',
    title: 'Scam Shopping Sites Use Paid Search Ads to Appear at the Top of Holiday Gift Searches',
    blurb: 'When people search Google or Bing for a hard-to-find gift or an unfamiliar store, scammers can be waiting. Their paid search ads can appear right next to ads from real companies, or at the very top of the results, and lead to fake sites that take your money or personal information.',
    body: 'The FTC warns that search scams can catch holiday shoppers who turn to Google or Bing to find a hard-to-find item or a new store. Scammers often use paid search ads, and those ads can appear right next to ads from real companies. Sometimes they appear right at the top of the search results.\n\nClicking a link for a scam site can end with paying a scammer or sharing personal information like a bank account number, which can be used to steal your identity.\n\nAccording to the FTC, the safest way to shop online is usually to go straight to a company\'s website. When that isn\'t possible, scroll past the paid ads to the regular results, which are ranked by relevance, not by who paid the most.',
    vector: 'web',
    targets: ['online-shoppers'],
    scamopediaCategory: 'online_shopping',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/11/how-avoid-holiday-shopping-scams-your-search-results',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Ads at the very top of search results, or right next to ads from real companies, that could be paid placements by scammers',
      'A store you\'ve never heard of that turned up while hunting for a hard-to-find item',
      'Complaints or scam reports that come up when you search the company name plus the words "complaint" or "scam"',
    ],
    whatToDo: 'Type the company\'s web address directly into your browser if you know it, or scroll past the paid ads to the regular results. If you see a search scam, tell the FTC at ReportFraud.ftc.gov.',
  },
  {
    id: '2026-11-18-grandkid-emergency-call-scam',
    published: '2026-11-18',
    title: 'Grandkid Scam Callers Say They\'re in Trouble, Need Money Fast and Want You to Keep It Secret',
    blurb: 'Scammers call pretending to be a grandchild or another loved one in trouble. They say they need money fast, maybe for bail or car repairs, and tell you not to tell anyone. Some use details from social media, fake videos or a cloned voice to make the story sound real.',
    body: 'In a grandkid scam, the caller pretends to be someone you care about, often a grandchild. They say they\'re in trouble and need money as soon as possible, maybe for bail or car repairs. Then they tell you to keep it a secret, so you don\'t check the story with anyone.\n\nTo sound convincing, some scammers use information they find on social media, like where you and your loved one live. Some use digital tools to create fake videos or clone a loved one\'s voice. The caller may ask you to wire money through a company like Western Union or MoneyGram, send cryptocurrency, use a payment app, or buy a gift card and give them the numbers off the back of the card.\n\nThe FTC\'s advice is to slow down. Hang up or tell the person you\'ll call them right back, then call another family member or friend to help figure out whether the story is true. Never send money to anyone who insists you can only pay with a wire transfer, cryptocurrency, a payment app or a gift card. If you already paid, act quickly to try to get your money back.',
    vector: 'call',
    targets: ['seniors', 'everyone'],
    scamopediaCategory: 'family_emergency',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/11/grandpa-i-need-your-help-how-spot-and-avoid-grandkid-scams',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A call from a grandchild or other loved one who says they\'re in trouble and need money right away, maybe for bail or car repairs',
      'A request to keep it a secret and not tell anyone',
      'Pressure to pay by wire transfer, cryptocurrency, a payment app or a gift card',
      'A voice or video that seems to be your loved one: some scammers use digital tools to create fake videos or clone voices',
    ],
    whatToDo: 'Hang up or say you\'ll call right back, then call another family member or friend to check whether the story is true. If you spot a scam, report it to the FTC at ReportFraud.ftc.gov.',
  },
  {
    id: '2026-11-16-va-benefits-lookalike-phone-numbers',
    published: '2026-11-16',
    title: 'Scammers Use Look-Alike VA Phone Numbers to Charge Veterans for Free Benefits Help',
    blurb: 'Some scammers use phone numbers that look almost identical to real VA hotline numbers. A veteran who mistypes the VA\'s number can reach a scammer who pressures them to pay for services that are free through the VA. Reports also describe illegal upfront fees and false promises of 100% disability ratings.',
    body: 'Scammers call, text or direct message veterans claiming to be with the U.S. Department of Veterans Affairs (VA). According to the FTC, reports to the FTC and VA show scammers charging illegal upfront fees and making false promises about 100% disability ratings and fast-tracking benefits claims.\n\nOne tactic the FTC flagged in November 2026 uses fake phone numbers that look almost identical to real VA hotline numbers. If you mistype the VA phone number, the scammer who answers will pressure you into paying for services that are free through the VA.\n\nA VA-accredited Veterans Service Organization (VSO), agent or attorney will never charge you to file a VA benefits claim, but a scammer will. Only apply through VA.gov or in person at any VA regional office, and use the VA\'s Accreditation Search Tool to make sure anyone you work with on a benefits claim is recognized by the VA.',
    vector: 'call',
    targets: ['military'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/11/three-new-tactics-scammers-use-go-after-va-benefits',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A VA phone number that looks almost identical to the real one, especially if you may have mistyped it',
      'Anyone who asks for a fee to file a VA benefits claim',
      'Promises of a 100% disability rating or a fast-tracked claim',
    ],
    whatToDo: 'Before you call, check that it\'s really a VA phone number and that you dialed it correctly. To report a scam related to your VA benefits, call the VSAFE Fraud Hotline at 833-38V-SAFE (8-7233).',
  },
  {
    id: '2026-11-12-fake-ftc-websites',
    published: '2026-11-12',
    title: 'Fake FTC Websites Clone the Real One to Steal Your Personal Information',
    blurb: 'Scammers are cloning the FTC website, using the agency\'s name, logo, and design on sites ending in .com, .org, .us, or .online to harvest personal information. The FTC has demanded removal of more than 30 fake sites since its Impersonation Rule took effect, and real FTC websites always end in .gov.',
    body: 'In 2025, the FTC received more than 1 million reports about imposter scams, with reported losses of $3.5 billion, and many involved scammers pretending to be the agency. They impersonate FTC employees using real and made-up identities, pose as "agents" and show fake credentials like a badge, and build websites that mimic the real one using the FTC\'s name, logo, web design, or content. Since the FTC\'s Impersonation Rule took effect in April 2024, the agency has demanded the removal of more than 30 fake FTC websites.\n\nThe easy check is the web address. Scammy sites claiming to be the official FTC website end in .com, .org, .us, or .online, but real FTC websites always end in .gov, including ReportFraud.ftc.gov. Scammers also reach out by text, email, social media, or call pretending to be the FTC, and a real FTC employee will never say you have to "protect" your money by transferring it or giving someone cash. If you spot a fake, report it at ReportFraud.ftc.gov.',
    vector: 'web',
    targets: ['everyone'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/11/how-spot-fake-ftc-websites-and-ftc-impersonators',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A website using the FTC\'s name, logo, or design that ends in .com, .org, .us, or .online instead of .gov',
      'A "FTC agent" who shows fake credentials, like a photo of a badge, to prove who they are',
      'A text, email, social message, or call claiming to be the FTC about a case, report, or refund',
      'Any ask to transfer money or hand over cash to "protect" it'
    ],
    whatToDo: 'Confirm the web address ends in .gov before entering any personal information, and report fake FTC sites and impersonators at ReportFraud.ftc.gov.'
  },
  {
    id: '2026-11-10-veterans-day-social-media-scams',
    published: '2026-11-10',
    title: 'Scammers Use Veterans\' Social Media Profiles to Pitch Fake Grant Programs and Investment Bait',
    blurb: 'A Veterans Day reminder from the FTC: scammers use military history, promotion photos, and tagged locations on social media to message veterans about fake "veteran grant programs" and "beat the market" investment pitches. What they want is your Social Security number or VA.gov login. The VA will never message you on social media.',
    body: 'What you share on Facebook, Instagram, and TikTok can make it easier for scammers to find and target you. Some use your military history, promotion photos, and tagged locations to message you about real-sounding (but fake) veteran grant programs. They may say they work for the U.S. Department of Veterans Affairs and send you to real-looking (but fake) websites to see if you "qualify." What the scammer really wants is your Social Security number or your VA.gov login credentials. The VA will never message you on social media.\n\nOther scammers use fake profiles and military jargon to make you stop scrolling, like a flashy video ad from someone claiming to teach "fellow veterans" a guaranteed way to beat the stock market. Investments always come with risk. The protection: limit who can see your posts and contacts in each platform\'s privacy settings, never let someone you met on social media direct your investment decisions, verify any VA benefits offer through VA.gov, and use the VA\'s Accreditation Search Tool to confirm anyone helping with benefits is recognized by the VA. Report scams that target veterans at VSAFE.gov or by calling 833-38V-SAFE.',
    vector: 'social',
    targets: ['military'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/11/veterans-day-reminder-how-spot-scams-social-media',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A direct message from someone claiming to work for the VA about a "veteran grant program" you may qualify for',
      'A link to a VA-looking website that asks for your Social Security number or VA.gov login credentials',
      'A flashy video ad using military jargon that promises "fellow veterans" a guaranteed way to beat the stock market',
      'A message that seems to reference details from your military service, promotion photos, or tagged locations'
    ],
    whatToDo: 'Tighten your social media privacy settings, verify any VA benefits offer through VA.gov and its Accreditation Search Tool, and report scams targeting veterans at VSAFE.gov or 833-38V-SAFE.'
  },
  {
    id: '2026-10-26-charity-sweepstakes-impersonation-scam',
    published: '2026-10-26',
    title: 'Scammers Impersonate Well-Known Charities and Claim You Won Their Sweepstakes',
    blurb: 'Scammers calling about a sweepstakes you supposedly won because you donated to a charity are impersonating reputable organizations. The moment someone says you must pay to claim the prize, it is a scam. Real prizes are free, and it is illegal to ask you to pay to enter or to increase your odds of winning.',
    body: 'Scammers impersonate reputable charities, and some use those names to make you believe that because you donated to a charity, you won a charity-sponsored sweepstakes. If someone calls saying they are with a charity you support and that you won a prize, the tell is the ask. Real prizes are free, and it is illegal to ask you to pay or buy something to enter or to increase your odds of winning. If you do pay, you lose your money and get even more calls, mail, and spam about sweepstakes.\n\nImposters use real charities\' names, or names that sound like real charities, when they call or place ads on social media and search engines like Google Search and Bing, sometimes paying to push false information above the real results. They can also fake caller ID, so do not trust it even if it shows a real government agency or company name or phone number. Research before you believe: search the name of the contest or company with words like "complaint," "review," or "scam," and scroll past the paid ads, because imposters advertise there too.',
    vector: 'call',
    targets: ['everyone'],
    scamopediaCategory: 'lottery_winner',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/10/spot-scammers-impersonating-well-known-charities-and-sweepstakes',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A call claiming you won a charity-sponsored sweepstakes because you donated to that charity',
      'Any request to pay a fee to claim the prize, enter, or increase your odds of winning',
      'A caller ID showing a real charity, agency, or company name, which scammers can fake',
      'A charity or contest name that sounds familiar but has complaints or "scam" hits when you search it'
    ],
    whatToDo: 'Never pay to claim a prize. Verify the charity or contest by searching its name for "scam," "review," or "complaint," scrolling past the paid ads.'
  },
  {
    id: '2026-10-22-ftc-impersonator-phone-deactivation-scam',
    published: '2026-10-22',
    title: 'Scammers Impersonating the FTC Threaten to Deactivate Your Phone Number',
    blurb: 'A new twist on FTC impersonation scams: a caller claiming to be an FTC official says a phone registered under your name and number is being used to commit scams in another country and threatens to deactivate it. They read off a fake badge ID, transfer you to a fake police officer, and eventually demand a "security deposit." None of it is real.',
    body: 'The scam starts with a call from someone claiming to be an FTC official, saying a phone registered under your name and number is being used to commit scams in another country. The "official" reads off a badge ID (it\'s fake), and if you hesitate, transfers you to a fake police officer to "file a report," sometimes even telling you what to search online to find the department\'s number, so people on the scam pick up when you call. They ask for your ID and personal information for the "report" and tell you to keep everything secret.\n\nThen comes the money: the "police" claim you\'re under arrest for the scams your number was associated with and that you must go to another country, unless you send money for a security deposit. A real FTC employee will never ask you to send money, never threaten to disconnect your phone, never tell you to keep the conversation secret, and never text you a photo of an employee ID.',
    vector: 'call',
    targets: ['everyone'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/10/ftc-not-calling-deactivate-your-phone-number',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A caller claiming to be an FTC official who says a phone registered under your name is being used to commit scams in another country',
      'A "badge ID" read aloud, or a transfer to a "police officer" to file a report, including telling you what to search to find the department\'s number',
      'Demands that you keep the conversation secret and provide your ID or personal information',
      'Threats of arrest or travel to another country unless you send a "security deposit"'
    ],
    whatToDo: 'Hang up and verify with the FTC or police using numbers you look up yourself (a real FTC employee will never ask for money or threaten your phone), and report the call at ReportFraud.ftc.gov.'
  },
  {
    id: '2026-10-15-midterm-election-fraud-schemes',
    published: '2026-10-15',
    title: 'Ahead of the Midterms, Scammers Are Running Fake Donations, "Campaign Investment Pools," and Voter Registration Pages',
    blurb: 'The FBI warns that scammers are exploiting the November 2026 midterms to steal money and personal information through fake PAC donations, "campaign investment pools" promising guaranteed returns, political merchandise that never ships, and fake voter registration texts and emails designed to harvest your identity.',
    body: 'As the midterms approach, scammers use the names, images, logos, and slogans of real candidates to fraudulently solicit campaign contributions, sell merchandise that is never delivered, and steal personally identifiable information. The FBI names four schemes: "campaign investment pools" that promise a guaranteed return on your contribution after the candidate wins (and encourage you to recruit others), fake PACs (ScamPACs) that collect donations with no affiliation to any real committee, non-delivery of paid political merchandise, and texts or emails claiming you are not registered to vote that link to fraudulent state registration pages.\n\nScammers are also using AI to generate realistic voices, images, and messages impersonating candidates and trusted contacts, making these schemes harder to spot. Campaign donations are not investments and will never increase in value or be returned. Before you donate, verify the PAC or campaign committee\'s registration and financial filings on the FEC website. Some scam PACs appear registered but report high fundraising and administrative costs. Check voter registration only at vote.gov, and look up merchandise sellers on BBB.org before buying.',
    vector: 'web',
    targets: ['everyone'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://www.ic3.gov/PSA/2026/PSA261015-3',
    sourceName: 'FBI IC3 Public Service Announcement',
    whatToLookFor: [
      'Donation requests for a PAC or campaign you cannot verify on the Federal Election Commission\'s website',
      'Offers to "invest" your campaign contribution with a guaranteed payout after the candidate wins',
      'Political merchandise stores with little track record or negative reviews and complaints on BBB.org',
      'A text or email claiming you are not registered to vote, with a link to a "state" registration page'
    ],
    whatToDo: 'Verify any PAC, candidate, or merchandise seller before paying (FEC.gov for committees, vote.gov for registration, BBB.org for sellers), and report election scams at ic3.gov.'
  },
  {
    id: '2026-10-13-fake-sextortion-assistance-services',
    published: '2026-10-13',
    title: 'Fake Sextortion "Assistance" Services Charge Thousands and Do Nothing, and the FTC Sued One Company for It',
    blurb: 'The FTC has sued a company behind sites like BlackmailHelpline.com and CyberBlackmail911.com for falsely promising to stop sextortion threats, charging victims thousands of dollars and failing to deliver. If someone threatens to share your intimate images, the real help is free: never pay the blackmailer or a paid "helper," and report it to law enforcement.',
    body: 'If someone threatens to share your intimate images unless you pay, the stress can make paid "help" seem like a lifeline. But the FTC alleges that a company called Digital Forensics (behind websites like BlackmailHelpline.com, DigitalForensics.com, CyberBlackmail911.com, and SecurityBreach911.com) falsely promised to stop sextortion threats, prevent explicit material from spreading online, and report the perpetrators to criminal authorities. Instead, it charged customers thousands of dollars and failed to deliver, adding a financial burden to an already stressful situation.\n\nHere is what actually helps: ignore and block the blackmailer, and never pay them or give anyone access to your devices or financial accounts. Report the threat to your local police and the FBI (fbi.gov, 1-800-225-5324). If a minor is involved, report through the National Center for Missing and Exploited Children\'s CyberTipline. If an image was shared without your permission, the Take It Down Act requires platforms to remove it within 48 hours of your request, at no cost; if they don\'t, report it at TakeItDown.ftc.gov. Before paying any service for help, search its name with "scam," "review," or "complaint." Free support is available: the National Domestic Violence Hotline for adults (1-800-799-7233) and NCMEC for minors (1-800-843-5678).',
    vector: 'web',
    targets: ['prior-victims'],
    scamopediaCategory: 'recovery',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/10/how-avoid-deceptive-sextortion-assistance-services-and-find-real-help',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A company promising to stop sextortion threats, remove intimate images, or report the blackmailer, for a fee',
      'Sites with urgent-sounding names like "Blackmail Helpline" or "Cyber 911" that charge thousands of dollars',
      'A paid "recovery" or "removal" service you cannot find credible reviews or complaints about',
      'Any suggestion to pay the blackmailer or give a "helper" access to your devices or accounts'
    ],
    whatToDo: 'Never pay the blackmailer or a paid assistance service. Block them, report the threat to local police and the FBI, and use free resources like the National Domestic Violence Hotline (1-800-799-7233).'
  },
  {
    id: '2026-09-30-fake-iphone-duo-preorder-scam',
    published: '2026-09-30',
    title: 'Fake iPhone Duo Preorder Sites Offer a $500 Voucher, and Opening the Page Can Expose Your Passwords and Photos',
    blurb: 'AARP reports that a fake Apple site is luring shoppers into reserving Apple\'s new foldable iPhone Duo with a $500 voucher and free AppleCare+, although Apple does not begin accepting preorders until Oct. 16. According to cybersecurity company Malwarebytes, simply opening the page on an iPhone that is missing security updates can let criminals reach saved passwords, notes, photos, and messages.',
    body: 'A fake website is offering early reservations for Apple\'s new foldable iPhone Duo, promising a $500 voucher and free AppleCare+ coverage. The site copies Apple\'s logo and copyright notice and uses a countdown clock to pressure you into acting, then asks for your name, email address, and phone number. The catch: according to Malwarebytes, hidden software begins trying to break into your phone as soon as the page opens, even if you leave the form blank. The attack uses a hacking tool called DarkSword to exploit weaknesses in older iPhone software; if it succeeds, criminals could reach saved passwords, personal notes, photos, messages, and information from cryptocurrency wallets. One easy tell: the scam site offers colors that Apple does not sell. The iPhone Duo is available only in Night Sky and Star White.\n\nApple says phones with up-to-date software are protected against the reported attacks, so keep yours updated: on your iPhone, open Settings, tap General, then Software Update, and turn on Automatic Updates. To learn about the iPhone Duo or to order when preorders open, type apple.com directly into your browser instead of following links in emails, texts, advertisements, or social media posts. If you did open the page, Malwarebytes recommends updating and restarting your iPhone, changing passwords that may have been exposed from a device you trust (start with your email, Apple Account, and banking accounts), turning on two-factor authentication, securing any cryptocurrency funds, and reporting the scam at IC3.gov.',
    vector: 'web',
    targets: ['online-shoppers', 'everyone'],
    scamopediaCategory: 'online_shopping',
    sourceUrl: 'https://www.aarp.org/money/scams-fraud/apple-iphone-duo-offer/',
    sourceName: 'AARP Fraud Watch Network',
    whatToLookFor: [
      'A "preorder" page for the foldable iPhone Duo offering a $500 voucher or free AppleCare+ (Apple does not begin accepting preorders until Oct. 16)',
      'Colors that Apple does not sell for the iPhone Duo (only Night Sky and Star White are available so far)',
      'A countdown clock and a form asking for your name, email address, and phone number on a site that copies Apple\'s logo and copyright notice',
      'The offer arriving as a link in an email, text, advertisement, or social media post'
    ],
    whatToDo: 'Keep your iPhone up to date and go to apple.com directly to check on the iPhone Duo. Never follow a link promising a free or deeply discounted phone, and report the site at IC3.gov.'
  },
  {
    id: '2026-09-28-open-enrollment-health-insurance-scams',
    published: '2026-09-28',
    title: 'Ahead of Open Enrollment, Fake Health Insurance Sites Hide in Paid Search Results',
    blurb: 'Health insurance scams pick up during Open Enrollment for Medicare and the Marketplace. The FTC warns that scammers and dishonest businesses pay to appear at the top of search results, using web addresses that look like government sites and official-looking logos to pose as Medicare.gov or HealthCare.gov. Before you click, look for the "Ad" label and the .gov ending.',
    body: 'Health insurance scams happen year-round, but they pick up during Open Enrollment for Medicare and the Marketplace. When you search online for a new plan, scammers and dishonest businesses sometimes pay to appear at the top of the results. They use web addresses that look similar to government websites, along with keywords and official-looking logos, to make you think you are at the real Medicare.gov or HealthCare.gov when you are not. If you use the link or phone number in the ad, you might end up paying for a scammy plan that is not health insurance, or expose yourself to medical identity theft.\n\nThe protection is to go directly to the official sources: for Medicare, type Medicare.gov into your browser or call 800-633-4227; to compare Marketplace plans or check if you qualify for savings, go to HealthCare.gov or call 800-318-2596. When you do search, look for small "Ad" or "Sponsored" labels next to results, scroll past the paid ads, and check that the web address ends in .gov. You can also get free help comparing plans through your State Health Insurance Assistance Program (SHIP) or the local Senior Medicare Patrol. If you suspect a health insurance scam, tell the FTC at ReportFraud.ftc.gov and your state attorney general; if Medicare is involved, report it at Medicare.gov or 800-633-4227.',
    vector: 'web',
    targets: ['healthcare', 'seniors'],
    scamopediaCategory: 'healthcare',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/09/what-know-ahead-open-enrollment-avoid-health-insurance-scams',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A top search result with a small "Ad" or "Sponsored" label instead of the official government site',
      'A health insurance website whose address looks like Medicare.gov or HealthCare.gov but is missing the .gov ending',
      'Official-looking government logos and familiar keywords on a site that collects personal information or payment',
      'A "plan" that turns out not to be real health insurance after you pay for it'
    ],
    whatToDo: 'Type Medicare.gov or HealthCare.gov directly into your browser, or call 800-633-4227 for Medicare or 800-318-2596 for Marketplace plans, and scroll past any paid search ads.'
  },
  {
    id: '2026-09-18-deepfake-celebrity-endorsement-scam',
    published: '2026-09-18',
    title: 'Deepfake Celebrity Endorsements Are Driving a Spike in Fake Deals and Giveaways',
    blurb: 'The AARP Fraud Watch Network reports a spike in fake endorsement scams using AI-altered images, videos, and stolen likenesses of celebrities. The deceptive ads appear on social media, and the giveaway or "special deal" is the trap: if claiming it requires sending money, it is a scam.',
    body: 'The AARP Fraud Watch Network helpline has seen a spike in fake endorsement scams. Criminals use images, edited videos, and stolen likenesses of famous celebrities to build credibility, placing deceptive ads on social media where a familiar face creates instant trust. Today\'s technology makes it easy to alter video and audio so public figures appear to say things they never said.\n\nThe tell is the ask. Be cautious of offers or giveaways backed by famous personalities, and do not buy a product based solely on a celebrity endorsement. If you are unsure, look up news coverage or check the celebrity\'s official links to confirm the endorsement is real. And if you are being encouraged to send money in any form to claim a "free" prize or special deal, know it is a scam.',
    vector: 'social',
    targets: ['seniors', 'everyone'],
    scamopediaCategory: 'lottery_winner',
    sourceUrl: 'https://www.aarp.org/states/virginia/deepfakes-and-ai-scams-famous-faces-fake-deals/',
    sourceName: 'AARP Virginia',
    whatToLookFor: [
      'A social media ad showing a celebrity appearing to endorse a product or giveaway',
      'Video or audio of a public figure that seems slightly off: awkward timing, odd phrasing, or a claim the person would never make',
      'A "free" prize or special deal that requires you to send money or payment details to claim',
      'No trace of the endorsement in news coverage or on the celebrity\'s official channels'
    ],
    whatToDo: 'Before believing a celebrity endorsement, check news coverage and the person\'s official links, and never send money to claim a "free" prize or deal.'
  },
  {
    id: '2026-09-17-fbi-law-enforcement-impersonation-update',
    published: '2026-09-17',
    title: 'FBI: Law Enforcement and Government Impersonation Scams Have Cost More Than $1.6 Billion',
    blurb: 'The FBI updated its warning on scammers impersonating law enforcement and government officials, reporting nearly 61,000 complaints and over $1.6 billion in losses between January 2025 and July 2026. The new twist: scammers now use AI to appear as officials on video calls, and new pretexts target professional licenses.',
    body: 'Between January 2025 and July 2026, the FBI\'s IC3 received nearly 61,000 complaints of law enforcement or government impersonation scams, with losses over $1.6 billion. Scammers primarily call, but also text and email, often spoofing authentic phone numbers, email addresses, and employee names of well-known agencies. They use urgent, aggressive tones, keep you on the phone, and urge you not to tell anyone, then demand payment via prepaid cards, couriers, bank wires, or cryptocurrency.\n\nTwo new elements make this harder to spot. Scammers use AI to appear as officials on video calls, adding the appearance of legitimacy. And they have new pretexts beyond the usual crime and jury-duty threats: claims that your passport, driver\'s license, or professional license is expiring and must be renewed for a fee (medical practitioners report license-revocation threats), and threats of extradition or passport cancellation aimed at people from foreign countries. Law enforcement will never call or text to demand payment or personal information.',
    vector: 'call',
    targets: ['everyone'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://www.ic3.gov/PSA/2026/PSA260917',
    sourceName: 'FBI IC3 Public Service Announcement',
    whatToLookFor: [
      'A caller using an urgent, aggressive tone who will only speak to you and asks you not to tell anyone',
      'Threats of arrest, prosecution, fines, license revocation, or extradition unless you pay',
      'A "law enforcement" official appearing on a video call, which may be AI-generated',
      'Demands to pay via prepaid cards, couriers, bank wires, or cryptocurrency'
    ],
    whatToDo: 'Hang up and verify using an official number or website you look up yourself, never the contact information the caller provides, and report the call at ic3.gov and ReportFraud.ftc.gov.'
  },
  {
    id: '2026-09-15-farm-equipment-impersonation-scam',
    published: '2026-09-15',
    title: 'Scammers Pose as Farm Equipment Businesses to Sell Tractors That Never Arrive',
    blurb: 'The FTC is hearing about scammers impersonating farm equipment businesses, selling tractors and machinery to farmers who pay thousands by wire transfer for equipment that never shows up. The ads appear on social media and in search results, and sometimes use the name of a business you already trust.',
    body: 'The scam starts with an ad for a tractor at a good price, whether you find it while scrolling social media or searching for a business you have bought from before. When you reach out, the "business" sends a purchase agreement and invoice and asks you to wire thousands of dollars as a deposit or full payment, then schedules a delivery date.\n\nThe delivery never comes. It turns out there was never a legitimate business behind it, and the scammer stops answering or makes up another excuse, like a problem with the delivery truck. You are left without the money or the equipment.',
    vector: 'social',
    targets: ['everyone'],
    scamopediaCategory: 'online_shopping',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/09/scammers-are-impersonating-farm-equipment-businesses',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A social media or search ad for equipment at a price that looks like a good deal',
      'A purchase agreement and invoice sent right after first contact, with no in-person inspection',
      'Requests to pay thousands of dollars by wire transfer as a "deposit" or full payment',
      'A scheduled delivery that keeps getting delayed with new excuses'
    ],
    whatToDo: 'Search the company name plus "scam" or "complaint" and scroll past paid ads to confirm the real business, and never send money by wire transfer, gift card, cryptocurrency, or payment app.'
  },
  {
    id: '2026-09-03-fake-qr-code-parking-scam',
    published: '2026-09-03',
    title: 'Fake QR Codes Stuck Over Parking Meters Can Lead to Sites That Steal Your Money and Login Info',
    blurb: 'Scammers are covering up legitimate QR codes on parking meters with their own. Scanning the fake code can take you to a site designed to steal your money, your personal information, or both. If your QR reader shows the link first, check it for spelling mistakes before you click.',
    body: 'Parking QR codes seem convenient, but scammers have taken to covering real QR codes on parking meters with their own. If you scan the fake code, it can take you to a website designed to steal your money, your personal information, or both.\n\nThe protection is simple: before you scan, look at where the code will send you. Many QR readers show you the link before you click, so check it for spelling mistakes or switched letters. And if you think you scanned a bad code, do not interact with the site, change any password you entered, and review your credit card and bank statements for transactions you did not make.',
    vector: 'web',
    targets: ['everyone'],
    scamopediaCategory: 'package_delivery',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A QR code on a parking meter (or similar public spot) that looks freshly placed or layered over another code',
      'A link from the code with spelling mistakes or switched letters',
      'A payment page that asks for more information than a parking fee should',
      'Unexpected charges on your card or bank account after scanning'
    ],
    whatToDo: 'Preview the link before scanning, skip the scan if it looks off, and if you did enter credentials, change those passwords and review your statements. Then report it at ReportFraud.ftc.gov.'
  },
  {
    id: '2026-09-01-spoofed-car-dealership-websites',
    published: '2026-09-01',
    title: 'Scammers Clone Real Car Dealership Websites to Collect Upfront Payments for Cars That Do Not Exist',
    blurb: 'Scammers are setting up fake car dealership websites, often using AI to clone a real dealer\'s site down to the logos, listings, photos, and even fake customer testimonials. They advertise rare or hard-to-find vehicles, take your upfront payment by wire transfer, and the car never exists.',
    body: 'Scammers clone a real auto dealer\'s website, sometimes with AI, copying the brand logos, vehicle listings, and photos in detail. Some sites even include fake customer testimonials. They advertise rare muscle cars or hard-to-find classics to pull you in, describe the buying process in detail, and offer flexible return policies to put you at ease.\n\nWhen you show up, the real dealership has no record of your order or your payment. The FTC\'s advice: search the dealer\'s name with "scam," "review," or "complaint," and remember that glowing reviews may be faked, too. Ask to see the car in person, or through a mobile inspection service if it is far away. If the dealer insists on wire transfer only for an upfront payment, walk away.',
    vector: 'web',
    targets: ['everyone'],
    scamopediaCategory: 'online_shopping',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/09/scammers-are-spoofing-car-dealership-websites-what-you-need-know',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A dealer website with rare or classic vehicles at prices that pull you in',
      'Negative search hits for the dealer\'s name with "scam" or "complaint," or suspiciously glowing reviews',
      'A refusal to let you see the car or dealership in person or through a mobile inspection service',
      'A demand for upfront payment by wire transfer only'
    ],
    whatToDo: 'Verify the car and dealership in person or through a mobile inspection service, and walk away from any dealer who insists on upfront payment by wire transfer only.'
  },
  {
    id: '2026-08-27-fake-disaster-relief-charity-scam',
    published: '2026-08-27',
    title: 'Fake Disaster Relief Charities Steal Donations Meant for Hurricane and Earthquake Victims',
    blurb: 'In the wake of recent hurricanes, floods, and earthquakes, scammers are creating fake charities and impersonating well-known ones to steal disaster relief donations. A familiar name or a post from a friend does not make a charity real. Look it up before you give.',
    body: 'After every major weather emergency or natural disaster, scammers rush in to steal money meant for relief. They create fake charities that seem official, or they impersonate well-known organizations, hoping the familiar name will draw your donation. Either way, your money goes to the scammer, not the people in need.\n\nBefore you give, do some research: search for the cause using terms like "hurricane relief" or "wildfire recovery," and look charities up on CharityWatch or Give.org to see whether they are established organizations or ones that appeared overnight. If someone asks you to donate by text, check the charity\'s website first and confirm you have the right number. Legitimate charities accept donations in many ways, never only cash, gift cards, wires, or cryptocurrency.',
    vector: 'web',
    targets: ['everyone'],
    scamopediaCategory: 'charity',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/08/when-donating-support-those-need-not-scammer',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A charity that appeared right after a disaster with no established track record',
      'A familiar charity name in a text or social post, but with a number or link you have not seen before',
      'Donation requests that only accept cash, gift cards, wire transfer, or cryptocurrency',
      'A social media donation post from a friend that you have not verified against the charity\'s official channels'
    ],
    whatToDo: 'Look the charity up on CharityWatch or Give.org and confirm the donation number on its official website before you give, and report charity imposters at ReportFraud.ftc.gov.'
  },
  {
    id: '2026-08-24-veterans-savings-program-postcard-scam',
    published: '2026-08-24',
    title: 'Fake "Veterans Savings Program" Postcards Are Phishing for Your SSN and Bank Details',
    blurb: 'Veterans across the country are getting postcards claiming they or their spouse qualify for extra monthly benefits through a "Veterans Savings Program" that does not exist. The mailers name real benefits like CHAMPVA or TRICARE For Life to seem legitimate, then pressure you to call and share your Social Security number or bank account information.',
    body: 'Scammers are mailing postcards to veterans (and their spouses) claiming they might qualify for extra monthly benefits through a "Veterans Savings Program." There is no such program. To seem credible, the postcard may list the state you live in and reference real VA benefits like CHAMPVA or TRICARE For Life. The message urges you to call right away or risk losing out.\n\nThe rush is the tell. Legitimate VA communications will not pressure you to act immediately or ask for sensitive details over the phone. The goal of the call is to get you to share your Social Security number or bank account information. If a postcard like this arrives, do not respond or call the number on it. If you have a benefits question, contact the VA yourself at 1-800-827-1000, a number you look up yourself, not the one printed on the card.',
    vector: 'mail',
    targets: ['military'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/08/how-spot-postcard-scam-targeting-veterans',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A postcard claiming you or your spouse qualify for extra monthly veterans benefits',
      'A program called the "Veterans Savings Program," which is not a real VA program',
      'References to real benefits like CHAMPVA or TRICARE For Life, used to seem legitimate',
      'Urgent language telling you to call immediately or "risk losing out"'
    ],
    whatToDo: 'Do not respond or call the number on the postcard. If you have a benefits question, contact the VA yourself at 1-800-827-1000 using a number you look up yourself.'
  },
  {
    id: '2026-08-20-brushing-scam-unexpected-package',
    published: '2026-08-20',
    title: 'Unexpected Packages You Never Ordered Are Part of a "Brushing" Scam',
    blurb: 'Scammers are mailing cheap, unrequested packages (baby wipes, toothpaste, seeds) to people\'s doorsteps. The delivery "validates" your address so they can post fake reviews under your name. Some packages include a QR code note that leads to a phishing site. Getting one can also be a sign your personal information was compromised.',
    body: 'You get a package you never ordered, addressed to you, from a company like Amazon or a seller you have never heard of. Inside is something cheap and random: baby wipes, toothpaste, or seeds. Scammers send these to "validate" that your name and address work. Once delivery is confirmed, they use your name to post fake reviews about their business online, "brushing up" their sales and ratings.\n\nThe risk goes beyond the free item. Some packages include a note with a QR code asking you to scan it to find out who sent the package or process a return. Scanning can take you to a phishing site that steals credit card numbers, usernames, and passwords. And an unrequested package can be a sign that someone has, or is looking to steal, your personal information. You do not need to return anything you never ordered, and you do not have to pay for it.',
    vector: 'mail',
    targets: ['online-shoppers', 'everyone'],
    scamopediaCategory: 'package_delivery',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/08/unexpected-package-you-got-could-be-brushing-scam',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'An unexpected package addressed to you that you did not order, containing something cheap and random (baby wipes, toothpaste, seeds)',
      'A package that appears to come from a known marketplace like Amazon but is from a seller you have never heard of',
      'A note inside with a QR code telling you to scan it to find out who sent the package or process a return',
      'Fake product reviews posted under your name on an online store'
    ],
    whatToDo: 'Do not scan any QR code in the package. Change the passwords on your online shopping accounts, report the seller to the marketplace so they can investigate, and check your credit weekly for free at AnnualCreditReport.com.'
  },
  {
    id: '2026-08-17-bill-pay-impersonator-search-ads',
    published: '2026-08-17',
    title: 'Bill Pay Impersonators Pose as Real Companies in Paid Search Ads',
    blurb: 'Dishonest companies buy paid search ads so their site appears at the top when you search to pay a bill, then collect your payment instead of the company you meant to pay. In its complaint against Doxo, the FTC said the company posed as the official payment channel for companies and agencies like Labcorp, AT&T, and state toll authorities, adding fees you never expected.',
    body: 'You search online for a company bill-pay page, and the top result looks right: familiar name, official-sounding. But it is a paid search ad for a different company that has no relationship with the one you meant to pay. In the FTC complaint against Doxo, a paid ad made Doxo appear as the official payment page of a well-known lab company, even though no such relationship existed. Doxo also mispresented itself as an official payment channel for companies and state agencies, including Labcorp, AT&T, and state toll authorities.\n\nThe tell is in the results and the fees. Paid search results are advertised: the company paid to appear there, which says nothing about whether it is legitimate. When you finally pay, the site may add charges you never agreed to. Scroll past the paid ads, and if you know the official web address, type it directly into your browser instead of clicking a search result.',
    vector: 'web',
    targets: ['everyone'],
    scamopediaCategory: 'banking',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/08/searching-online-bill-pay-impersonators',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'The top search result is marked as an ad or sponsored result, not the official company site',
      'A payment site that looks like a company or agency but has no stated relationship to it',
      'Unexpected service or processing fees added at checkout',
      'A URL that is not the official website address of the company you meant to pay'
    ],
    whatToDo: 'Scroll past the paid search results and type the official web address directly into your browser, or pay only from a site you already trust.'
  },
  {
    id: '2026-08-13-tax-debt-relief-scam',
    published: '2026-08-13',
    title: 'Tax Debt Relief Scammers Promise to Eliminate Your Back Taxes for "Pennies on the Dollar"',
    blurb: 'The FTC warns that dishonest tax relief companies promise to eliminate back taxes for a fraction of what you owe, before even reviewing your situation. They charge upfront fees, impersonate the government with threatening letters, and leave you further in debt. The FTC secured a nearly $10 million settlement against American Tax Service for running these scams.',
    body: 'Dishonest tax relief companies promise to get rid of your back taxes for "pennies on the dollar" before even looking into your situation. They charge service fees without doing anything and leave you further in the hole. The FTC secured a nearly $10 million settlement against American Tax Service (ATS), which mailed fake government letters demanding people call by a specific date or risk property seizure, and ran ads on TV, radio, podcasts, and online that led to scammy sales calls.\n\nOnly the IRS or your state revenue department can decide what tax relief programs you qualify for. No company can guarantee a result, and anyone asking for full payment upfront is a red flag.',
    vector: 'mail',
    targets: ['everyone'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/08/struggling-tax-debt-heres-what-know',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Promises that you "qualify" for a tax relief program or that your debt can be settled for a fraction of what you owe',
      'Requests to pay the full service fee upfront before any work is done',
      'Letters impersonating the government with threats of property seizure or demands to call by a specific date',
      'Ads on TV, radio, or podcasts from tax relief companies with no verifiable track record'
    ],
    whatToDo: 'Visit the IRS Taxpayer Advocate Service for federal tax help, or contact your state comptroller for state taxes. Never pay a private company upfront to resolve tax debt.'
  },
  {
    id: '2026-08-10-scammy-social-media-ads',
    published: '2026-08-10',
    title: 'Scammers Run Fake Ads on Social Media, and the Platform Does Not Vet What You See',
    blurb: 'The FTC warns that social media platforms do not always thoroughly vet the ads in your feed. In 2025, people reported more than $95 million in losses from scams that started with social media ads: fake brand impersonators, knockoff sellers, and fake investment programs all run ads alongside legitimate ones.',
    body: 'When you see a great deal in your social media feed, the ad might look real, but scammers can pay to place ads just like legitimate businesses. In 2025, consumers reported more than $95 million in losses from scams that started with social media ads. Scammers impersonate real brands, sell knockoff products, and tout fake investment programs, using personalized targeting based on your interests and shopping habits.\n\nSocial media platforms do not vet every ad or advertiser. An ad in your feed does not mean the company has been checked or approved.',
    vector: 'social',
    targets: ['online-shoppers', 'everyone'],
    scamopediaCategory: 'online_shopping',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/08/are-ads-social-media-vetted-or-checked-scams-heres-what-know',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Ads for well-known brands offering steep discounts (50% or more) that seem too good to be true',
      'Links from social media ads to unfamiliar websites with slightly-off brand names or URLs',
      'Ads promoting investment or money-making programs with guaranteed returns',
      'Sellers asking for payment methods that offer no buyer protection'
    ],
    whatToDo: 'Before buying from a social media ad, search the company name plus "scam" or "complaint" to check its reputation, and report fake ads at ReportFraud.ftc.gov.'
  },
  {
    id: '2026-08-07-investment-training-scam-social-media',
    published: '2026-08-07',
    title: 'Investment Training Scams on Social Media Promise You Can "Learn to Trade" and Quit Your Job',
    blurb: 'Social media is flooded with people flashing fancy cars and exotic trips, claiming you can have the same lifestyle by "learning to trade." The FTC sued International Markets Live for using fake educators and false earning claims to recruit young people into an investment training scheme. Its leaders must now turn over assets worth over $90 million.',
    body: 'Social media is full of people flashing luxury lifestyles and claiming you can do the same by "learning to trade." The FTC sued International Markets Live (also known as IM Mastery Academy and IYOVIA), which advertised "educators" with no legitimate credentials and used false earning claims to recruit people. The company is no longer in business, its leaders must turn over $90 million in assets, and they are banned from selling trading training services.\n\nTrading is risky, there are no guaranteed returns, and you can lose a lot of money fast. Anyone who promises otherwise is selling a dream, not education.',
    vector: 'social',
    targets: ['investors'],
    scamopediaCategory: 'investment',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/08/how-spot-investment-training-scams-social-media',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Posts or ads showing luxury lifestyles (fancy cars, exotic trips) tied to "learning to trade" or "investing"',
      'Promises of guaranteed returns or claims that trading carries little to no risk',
      '"Educators" or coaches with no verifiable financial credentials or track record',
      'Pressure to sign up for paid training programs or coaching before you have time to research'
    ],
    whatToDo: 'Research the company and its promoters by searching their name plus "scam" or "fraud," and remember that no one can guarantee you will make money trading.'
  },
  {
    id: '2026-08-01-crypto-atm-senior-scam-minnesota-ban',
    published: '2026-08-01',
    title: 'Minnesota Bans Crypto ATMs After Scams Cost Residents Nearly $1 Million',
    blurb: 'Minnesota banned cryptocurrency ATMs effective August 1 after logging 134 scam complaints and nearly $1 million in losses between 2023 and 2025. Scammers keep victims on the phone while sending them to nearby crypto kiosks to convert cash into irreversible crypto payments. Nationwide, the FBI recorded over 13,400 crypto kiosk complaints in 2025 with losses topping $388 million.',
    body: 'Minnesota banned crypto ATMs effective August 1 after tying roughly $1 million in scam losses to the machines between 2023 and 2025. Scammers keep victims on the phone while sending them to nearby kiosks to convert cash into irreversible crypto payments, coaching them through every screen tap and telling them to ignore warning labels. Fake emergencies like missed jury duty, family accidents, and account security threats create enough panic that people override their instincts.\n\nThe problem is nationwide. The FBI\'s IC3 received more than 13,400 crypto kiosk complaints in 2025 with losses topping $388 million, and over half involved people over 50. Crypto ATMs accept cash, process quickly, and leave little room for recovery, making them a favorite tool for scammers who rely on fear and urgency.',
    vector: 'call',
    targets: ['seniors', 'everyone'],
    scamopediaCategory: 'investment',
    sourceUrl: 'https://mn.gov/commerce/news/?id=17-749033',
    sourceName: 'Minnesota Department of Commerce',
    whatToLookFor: [
      'Callers creating a sense of emergency (jury duty, family accident, account threat) and directing you to a crypto ATM',
      'Someone staying on the phone while you withdraw cash and visit a kiosk, coaching you through the screens',
      'Instructions to ignore warning labels on the crypto ATM',
      'Requests to convert cash to cryptocurrency as a way to "protect" money or pay a fine'
    ],
    whatToDo: 'If anyone, especially a caller claiming to be law enforcement or a bank, directs you to a cryptocurrency ATM, treat it as a scam. Hang up and verify with the actual agency using a number you look up yourself.'
  },
  {
    id: '2026-07-27-va-benefits-application-fee-scam',
    published: '2026-07-27',
    title: 'Scammers Charging Veterans to Apply for VA Benefits, but Applying Is Always Free',
    blurb: 'Scammers pose as VA representatives and offer to help military veterans apply for benefits for a fee. The FTC warns that applying through the VA is always free, and accredited Veterans Service Organizations also help at no cost. Never pay someone to file your VA claim.',
    body: 'Scammers target service members and veterans preparing to leave the military, reaching out by phone, text, email, or social media and claiming to work for the VA or be "approved" by it. They offer to help you apply for benefits you are "missing," get a 100% disability rating, or speed up the claims process, all for a fee. The FTC warns that none of these programs are real.\n\nThe VA will never charge you to apply for benefits, whether online or in person. Accredited representatives and Veterans Service Organizations also help at no cost. If someone asks you to pay to file your VA claim, they are not working for the government.',
    vector: 'call',
    targets: ['military'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/07/veterans-dont-pay-apply-va-benefits',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Unexpected calls, texts, or social media messages from someone offering to help with VA benefits for a fee',
      'Claims that the person is "approved" by the VA or can guarantee a specific disability rating',
      'Offers to speed up the claims process or skip the line for a payment',
      'Pressure to pay upfront before benefits are processed'
    ],
    whatToDo: 'Apply directly at VA.gov for free, or use the VA\'s Accreditation Search tool to find a verified representative who helps at no cost.'
  },
  {
    id: '2026-07-20-fbi-ic3-deepfake-recovery-scam',
    published: '2026-07-20',
    title: 'Fake FBI/IC3 Recovery Agents Now Using AI Deepfake Videos to Re-Target Scam Victims',
    blurb: 'The FBI warns that criminals are impersonating IC3 recovery staff, using AI deepfake videos of real FBI officials and spoofed IC3 websites to re-target people who have already lost money to scams. First contact comes through Facebook Messenger, Telegram, or other chat apps.',
    body: 'The FBI warns that criminals are impersonating IC3 recovery staff through Facebook Messenger, Telegram, and online forums, places the real FBI never uses. They pose as assigned "recovery agents" with badge photos, official-sounding titles, and fake case numbers. Two upgrades to the 2026 version make it harder to dismiss: AI-generated deepfake videos of senior FBI officials appearing to endorse a recovery process, and spoofed IC3 complaint websites that harvest identity and banking information.\n\nThe real IC3 will never contact you first, has no social media presence, and never charges a fee to recover funds. If someone claiming to be from the FBI asks you to pay to get your money back, it is a scam.',
    vector: 'social',
    targets: ['prior-victims'],
    scamopediaCategory: 'recovery',
    sourceUrl: 'https://www.ic3.gov/PSA/2026/PSA260720',
    sourceName: 'FBI IC3 Public Service Announcement',
    whatToLookFor: [
      'Direct messages on Facebook Messenger or Telegram from someone claiming to be an FBI agent or IC3 recovery specialist',
      'AI-generated video clips of FBI officials endorsing a specific recovery process or portal',
      'Links to IC3 complaint portals on domains that are not ic3.gov',
      'Any request to pay a fee, tax, or bond to "unlock" recovered funds'
    ],
    whatToDo: 'Stop the conversation immediately. Type ic3.gov yourself into your browser to verify, and report the impersonation at reportfraud.ftc.gov.'
  },
  {
    id: '2026-07-20-fcc-bank-impersonation-scam-warning',
    published: '2026-07-20',
    title: 'FCC Warns: Bank Impersonation Scams Cause the Highest Losses of Any Imposter Category',
    blurb: 'The FCC updated its warning on bank impersonation scams, noting that victims often lose everything in their accounts. Scammers call or text with fake fraud alerts, then pressure you to confirm account details, move funds, or convert money to gold or cryptocurrency to "protect" it. Banks will never ask you to move your money to protect it.',
    body: 'Bank impersonation scams cause the highest losses of any imposter category, according to FTC data cited in an updated FCC advisory. Scammers call or text with a phony fraud alert, then ask you to "authenticate" your account by confirming your account number, Social Security number, password, or PIN. More advanced variants claim to be working with a government agency and pressure you to move funds to another account or convert them to gold or cryptocurrency to "protect" your money.\n\nBanks will never call or text and ask you to move your money. The FCC has taken enforcement action against enablers. In April 2026, it proposed a $4.5 million fine against a phone provider that allowed tens of thousands of fake bank impersonation calls to reach consumers.',
    vector: 'call',
    targets: ['everyone'],
    scamopediaCategory: 'banking',
    sourceUrl: 'https://www.fcc.gov/consumers/scam-alert/bank-impersonation-scams',
    sourceName: 'FCC Consumer Advisory',
    whatToLookFor: [
      'Unexpected calls or texts claiming to be from your bank about suspicious activity or a fraud alert',
      'Requests to confirm your account number, Social Security number, password, or PIN over the phone',
      'Instructions to move your money to a "safe" account or convert it to gold or cryptocurrency',
      'Pressure to take immediate action before you have time to verify'
    ],
    whatToDo: 'Hang up and call your bank directly using the customer service number on your account statement or the back of your card. Never use a number from the suspicious call or text.'
  },
  {
    id: '2026-07-20-fake-treatment-center-search-ads',
    published: '2026-07-20',
    title: 'Fake Treatment Centers Hide in Paid Search Ads to Steer People Seeking Addiction Help',
    blurb: 'The FTC warns that scammers buy paid search ads using the names of real substance use disorder clinics. When you search for a treatment center by name, the top result may look legitimate but link to an impersonator\'s website and phone number. Telemarketers then try to redirect you to their own facility.',
    body: 'Scammers buy paid search ads using the names of real substance use disorder clinics. When you search for a clinic by name, the top result may display that clinic\'s name but link to an impersonator\'s website and phone number. When you call, telemarketers answer with generic greetings like "Admissions" and avoid direct questions about whether you reached the right place, trying to steer you into their own facility.\n\nThis works because it targets a moment of genuine need. Someone searching for addiction treatment is often stressed, rushed, and trusting, which makes them less likely to question whether they have reached the right number. The FTC has taken enforcement action, including a recent case against Evoke Wellness, LLC that advertised under multiple real clinic names.',
    vector: 'web',
    targets: ['healthcare'],
    scamopediaCategory: 'healthcare',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/07/looking-substance-use-disorder-clinic-scroll-past-paid-ads',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Search results showing a clinic\'s name but linking to an unfamiliar website or phone number',
      'Telemarketers answering with generic greetings like "Admissions" instead of the clinic\'s actual name',
      'Avoidance of direct questions about whether you have reached the right treatment center',
      'Paid ads that look like organic search results for well-known clinics'
    ],
    whatToDo: 'Scroll past paid search results to verify contact information, or type the treatment center\'s website address directly into your browser.'
  },
  {
    id: '2026-07-13-fake-rental-listings-military-moves',
    published: '2026-07-13',
    title: 'Fake Rental Listings Target Military Members Rushing to Find Housing During PCS Moves',
    blurb: 'The FTC warns that scammers create fake rental listings specifically targeting military members dealing with last-minute permanent change of station (PCS) orders. Below-market rent, excuses for why you cannot see the unit in person, and demands for payment via gift cards or wire transfers are the key red flags.',
    body: 'Scammers create fake rental listings targeting military members dealing with last-minute PCS orders, posting non-existent properties with stolen photos and below-market prices that grab attention when time is short. Because they can\'t show the unit, they make up excuses (deployed, out of the country, dealing with an emergency) and demand payment via gift cards, cryptocurrency, or wire transfer. Once you pay, they disappear.\n\nThe FTC advises slowing down even when rushing. Search the address online for duplicate listings with different landlords, ask someone you trust to drive by, or contact the relocation office at your new base to verify before sending money.',
    vector: 'web',
    targets: ['military'],
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/07/how-spot-fake-rental-listings-during-military-move',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Rental listings priced significantly below market rate in your new duty station area',
      'Landlords who cannot or will not show the property in person, offering excuses like being deployed or out of the country',
      'Photos that match listings on other sites under different landlords or prices',
      'Payment demands via gift cards, cryptocurrency, or wire transfer services like Western Union or MoneyGram'
    ],
    whatToDo: 'Verify the listing by searching the address online, checking it out in person, or contacting the relocation or housing referral office at your new base before sending any money.'
  },
  {
    id: '2026-07-09-unclaimed-life-insurance-mail-scam',
    published: '2026-07-09',
    title: 'Letters Claiming You Inherited Unclaimed Life Insurance Money Are a Scam',
    blurb: 'People are receiving letters in the mail from law firms claiming a client with their last name died and left them millions in life insurance proceeds. The FTC warns the letters are from scammers, not lawyers, and the policies do not exist. Responding puts your personal and financial information at risk.',
    body: 'Scammers are sending letters claiming to be from law firms, saying a client with your last name died and left millions in life insurance proceeds with you named as heir. The letter proposes splitting the funds between you, charities, and the law firm. The policy does not exist, and the letter is not from a lawyer. If you respond, the scammers will try to collect your personal and financial information or ask for processing fees.\n\nThis works because it preys on temptation. The "same last name" detail makes the letter feel personal and credible, but receiving millions from a stranger you never met is the hallmark of an inheritance scam.',
    vector: 'mail',
    targets: ['everyone', 'seniors'],
    scamopediaCategory: 'lottery_winner',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/07/unclaimed-life-insurance-money-its-scam',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A letter from an unfamiliar law firm claiming you are an heir to a life insurance policy',
      'The claim that the deceased client simply shares your last name',
      'A request to split proceeds among you, charities, and the law firm',
      'Any ask for personal information, bank details, or upfront fees to "release" the funds'
    ],
    whatToDo: 'Do not respond. Throw the letter away and warn family members, especially older relatives, that these letters are scams.'
  },
  {
    id: '2026-07-06-debt-relief-scams-military',
    published: '2026-07-06',
    title: 'Debt Relief Scammers Target Military With Fake "Military Debt Forgiveness" Programs',
    blurb: 'The FTC warns that debt relief scammers call military members offering "exclusive" military debt forgiveness programs that do not exist. Scammers use official-sounding names, claim ties to military banks, and demand upfront fees. It is illegal for any debt relief company to charge before settling debts.',
    body: 'Debt relief scammers call military members out of the blue, using official-sounding names to suggest ties to USAA, Navy Federal, or credit bureaus. They offer to enroll you in "exclusive" military debt forgiveness programs that do not exist, after you pay an upfront fee. It is illegal for any debt relief company to charge you before they help.\n\nSome scammers pressure you to pay them instead of your real creditors. Missing payments on your real debt can lower your credit score, increase what you owe, and even affect your security clearance.',
    vector: 'call',
    targets: ['military'],
    scamopediaCategory: 'banking',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/07/can-you-spot-debt-relief-scams-target-military',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Unexpected calls from debt relief companies using military-sounding names or claiming ties to USAA, Navy Federal, or credit bureaus',
      'Offers to enroll you in "exclusive" military debt forgiveness or veteran debt relief programs',
      'Upfront fee requirements before any debts are settled, which is illegal',
      'Pressure to stop paying your real creditors and pay the debt relief company instead'
    ],
    whatToDo: 'Contact your lender directly about repayment options, or find free financial counseling through an on-base personal financial manager (active duty) or the VA (veterans).'
  },
  {
    id: '2026-06-11-jury-duty-fake-warrant-scam',
    published: '2026-06-11',
    title: 'Jury Duty Scammers Now Text and Email Fake Arrest Warrants to Make Their Threats Look Real',
    blurb: 'Scammers calling about missed jury duty have added a new tactic: sending official-looking arrest warrant documents via text and email. The documents include your name, a fine amount, and threats of arrest, but they are entirely fake. Real courts will never send a warrant by text or email, and they will never demand payment over the phone.',
    body: 'Jury duty scams typically start with an urgent call from someone claiming to be a U.S. Marshal or local police officer. To catch you off guard, the caller may already know your name or address. They say you missed jury duty and threaten arrest unless you pay a fine via payment app or cryptocurrency. The new twist: scammers now follow up with a text or email containing a fake arrest warrant, complete with your personal details and a fine amount, to make the threat feel official.\n\nReal law enforcement will never text or email you an arrest warrant. Courts never demand payment over the phone. And no government agency will ask you to pay with cryptocurrency, gift cards, or wire transfer services like Western Union.',
    vector: 'call',
    targets: ['everyone'],
    scamopediaCategory: 'government',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/06/ignore-calls-texts-and-emails-threatening-arrest-you-missing-jury-duty',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Unexpected calls claiming you missed jury duty and face arrest or a fine',
      'Follow-up texts or emails with documents that look like arrest warrants, bench warrants, or court orders',
      'Demands to pay via payment apps, cryptocurrency, gift cards, or wire transfer services',
      'Threats that the warrant will be executed if you hang up or do not pay immediately'
    ],
    whatToDo: 'Hang up. Do not open or click any links in the text or email. If you are truly summoned for jury duty, you will receive a physical letter from the court with clear instructions.'
  },
  {
    id: '2026-06-09-fake-health-insurance-search-ads',
    published: '2026-06-09',
    title: 'Fake Health Insurance Websites Hide in Paid Search Results, So Scroll Past the Ads to Find Real Sources',
    blurb: 'When you search for health insurance or Medicare programs online, the top results may be paid ads from impersonator websites designed to look like official government pages. The FTC settled with MediaAlpha for running ads that mimicked HealthCare.gov. These sites collect personal information, charge unnecessary fees, or sign people up for misleading services.',
    body: 'Scammers buy paid search ads that mimic official government health insurance websites. When you search for "ACA insurance" or "Medicare," the top results may display familiar government branding, colors, and language, but link to impersonator sites designed to harvest your personal information or charge fees for services that are free through official channels. The FTC has taken enforcement action against companies running these campaigns, including a settlement with MediaAlpha for ads that closely resembled HealthCare.gov.\n\nThese ads work because most people click the first search result they see. The impersonator sites are designed to look convincing at a glance, using .com or .org domains instead of .gov, but otherwise copying government layouts and language.',
    vector: 'web',
    targets: ['healthcare', 'seniors'],
    scamopediaCategory: 'healthcare',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/06/searching-health-insurance-keep-scrolling-avoid-government-impersonators',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Search results for health insurance or Medicare that look like government sites but end in .com, .org, or other non-.gov domains',
      'A small "Ad" or "Sponsored" label next to the top search results',
      'Websites that copy government branding, colors, and language but have slightly different URLs',
      'Sites that ask for personal information or payment before showing you plan options'
    ],
    whatToDo: 'Scroll past paid ads to find organic results, and always check that the URL ends in .gov for government health programs like HealthCare.gov or Medicare.gov.'
  },
  {
    id: '2026-06-08-captcha-phishing-malware-scam',
    published: '2026-06-08',
    title: 'Fake CAPTCHA Screens Trick People Into Installing Malware With Keyboard Commands',
    blurb: 'Scammers are embedding fake CAPTCHA verification screens into websites, asking visitors to type keyboard commands like "Windows + R" followed by "Ctrl + V" and "Enter." Real CAPTCHAs never ask you to run commands. Following these steps pastes and executes hidden malware that can steal login credentials and banking data.',
    body: 'The FTC is reporting a phishing scam that mimics the CAPTCHA verification screens you see on websites daily. The fake screen looks like a standard human verification, asking you to prove you are not a robot, but instead of selecting images or typing characters, it instructs you to press keyboard commands like "Windows + R," then "Ctrl + V," then "Enter."\n\nThose commands open the Windows Run dialog, paste hidden malware from your clipboard, and execute it. Once installed, the malware can steal email logins, mobile banking credentials, and any other information accessible on your device. Real CAPTCHAs will never ask you to run commands, open programs, or download files.',
    vector: 'web',
    targets: ['everyone'],
    scamopediaCategory: 'tech_support',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/06/how-spot-captcha-scam',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'A CAPTCHA-style screen that asks you to type keyboard commands (like "Windows + R" or "Cmd + Space") instead of selecting images or typing characters',
      'Instructions to paste and run code, open a Run dialog, or download a file as part of "verification"',
      'A CAPTCHA prompt that appears on a website you did not navigate to directly',
      'Anything downloading to your device after responding to a verification screen'
    ],
    whatToDo: 'Close the tab immediately. If something downloaded, disconnect from the internet, run a security scan, and change your passwords from a different device.'
  },
  {
    id: '2026-06-03-ftc-impersonator-photo-id-scam',
    published: '2026-06-03',
    title: 'Scammers Claiming to Be FTC Agents Send Fake Photo IDs by Text to "Verify" Their Identity',
    blurb: 'Scammers are texting people and claiming to be FTC agents who can help recover money lost to previous scams. To build trust, they send photos of employee IDs and badges, all fake. The FTC warns that real employees will never contact you by text or messaging app, never text you a photo ID, and never help you recover lost funds.',
    body: 'Scammers are reaching out via text messages and apps like WhatsApp, claiming to be FTC employees or "agents" assigned to help you recover money you lost in a previous scam. To convince you they are legitimate, they send photos of employee IDs and badges, all fabricated. Once they have your trust, they ask for money, financial account access, or personal information under the guise of "processing" a refund.\n\nThe FTC is clear: real employees will never contact you first by text or messaging app, will never send a photo of their ID to prove who they are, and will never offer to recover money you lost to a scam. If someone texts you a badge and claims to work for the FTC, they are a scammer.',
    vector: 'sms',
    targets: ['prior-victims'],
    scamopediaCategory: 'recovery',
    sourceUrl: 'https://consumer.ftc.gov/consumer-alerts/2026/06/real-ftc-employee-wont-text-you-their-photo-id-verify-their-identity',
    sourceName: 'FTC Consumer Alert',
    whatToLookFor: [
      'Unexpected text messages or WhatsApp messages from someone claiming to be an FTC agent or employee',
      'Photos of employee IDs, badges, or government credentials sent to "verify" the caller identity',
      'Offers to help you "recover" or "refund" money you lost to a previous scam',
      'Requests for financial information, bank account access, or payments to "process" a recovery'
    ],
    whatToDo: 'Block the number and do not respond. The FTC will never contact you by text to recover funds. Report impersonators at ReportFraud.ftc.gov.'
  }
];

/** Get all entries sorted newest-first. */
export function getAllBulletins(): BulletinEntry[] {
  return [...bulletins].sort((a, b) => b.published.localeCompare(a.published));
}

/** Get all unique vectors present in data. */
export function getVectors(): Vector[] {
  const found = new Set(bulletins.map(a => a.vector));
  const all: Vector[] = ['email', 'sms', 'call', 'social', 'mail', 'web'];
  return all.filter(v => found.has(v));
}

/** Get entry by slug (the `id` field). */
export function getBulletinBySlug(slug: string): BulletinEntry | undefined {
  return bulletins.find(a => a.id === slug);
}

/** Get all slugs (for prerendering). */
export function getBulletinSlugs(): string[] {
  return bulletins.map(a => a.id);
}

/** Filter bulletins by active vectors and targets. */
export function filterBulletins(
  all: BulletinEntry[],
  vectors: Set<Vector>,
  targets: Set<string>
): BulletinEntry[] {
  return all.filter(a =>
    vectors.has(a.vector) && a.targets.some(t => targets.has(t))
  );
}
