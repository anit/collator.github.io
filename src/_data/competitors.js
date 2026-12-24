// Facts come from each app's own website or store listing; marketing/research/competitors/soult.md has the sources.
const checked = '22 December 2026';

const list = [
  {
    slug: 'soult',
    name: 'Soult',
    full: 'Soult Digital',
    altFor: 'in India',
    source: 'soultdigital.com and its App Store listing',
    hero: "Soult keeps your family's vault on its servers.",
    cards: {
      data: "On Soult's servers in Mumbai, for every user wherever they live. Soult says authorised staff can open the documents during a death claim.",
      closes: 'Your family needs Soult running to raise a claim and open it.',
      pay: 'Every year. The Legacy plan is about ₹35,400 over 10 years. Stop paying and it goes read-only.',
    },
    rows: {
      where: "Soult's servers", open: 'During a death claim', handover: 'Claim and staff approval',
      closes: 'No', price: '₹2,360 to ₹7,080 a year', stop: 'Vault goes read-only', originals: 'No',
      limits: '3 / 20 / 30 by plan', passwords: 'Yes', memories: 'Yes', languages: '9 languages',
    },
    pick: ['A company to store it in the cloud', 'Executors to log in on their own phones', 'The app in an Indian language'],
    faq: [{ q: 'Can I move from Soult to Collator?', a: 'Yes. Download your documents from Soult while your plan is active, then add them to Collator.' }],
    alt: {
      summary: 'A cloud "digital life vault" for assets, documents, memories and passwords, opened to executors after a death claim.',
      best: 'People who want a company to hold everything', platforms: 'iPhone, Android',
      where: 'Its servers (AWS Mumbai, for every country)', access: 'Executor claim, approved by Soult staff', price: '₹2,360 to ₹7,080 a year',
    },
  },
  {
    slug: 'everplans',
    name: 'Everplans',
    full: 'Everplans',
    altFor: 'for NRI families',
    source: "everplans.com's pricing, FAQ and security pages",
    hero: "Everplans keeps your family's plan online and shares it with Deputies you choose.",
    cards: {
      data: "Online, with Everplans. Everplans says its administrators can never see what you fill in.",
      closes: 'Your Deputies reach your plan through Everplans, so it has to be running.',
      pay: 'The base plan holds 3 items. Premium is $99.99 a year.',
    },
    rows: {
      where: 'Online, with Everplans', open: 'Says its administrators can\'t', handover: 'Deputies you choose',
      closes: 'Needs Everplans running', price: '$99.99 a year for Premium', limits: '3 items on the base plan', android: 'Yes', india: 'Not mentioned',
    },
    pick: ['Guided checklists for US paperwork', 'Several Deputies who can see your plan now', 'A web version as well as the apps'],
    faq: [{ q: 'Does Everplans work for Indian families?', a: "Everplans is priced in dollars, and its pricing, FAQ and security pages don't mention India, Indian nominees or Indian document types. Collator covers India and 18 other countries, including the US, in one vault." }],
    alt: {
      summary: 'A US planning service with checklists, shared with Deputies you choose.',
      best: 'US families who want checklists and shared access', platforms: 'iPhone, Android, web',
      where: 'Its servers', access: 'Deputies you choose', price: '$99.99 a year for Premium',
    },
  },
  {
    slug: 'trustworthy',
    name: 'Trustworthy',
    full: 'Trustworthy',
    altFor: 'for NRI families',
    source: "trustworthy.com's pricing, FAQ and security pages",
    hero: "Trustworthy keeps your family's documents online, with cloud partners, and opens them to collaborators after a verified death.",
    cards: {
      data: "Online, with Trustworthy's cloud partners. Trustworthy says its team can't see passwords or account numbers.",
      closes: 'Your family needs Trustworthy running to check the death certificate and give them Legacy Access.',
      pay: 'Silver $10, Gold $20 or Platinum $40 a month, paid yearly. If it lapses, you resubscribe to get back in.',
    },
    rows: {
      where: "Trustworthy's cloud partners", open: "Says its team can't see passwords", handover: 'Death certificate and ID check',
      closes: 'Needs Trustworthy running', price: '$10 to $40 a month, paid yearly', stop: 'Resubscribe to get back in', android: 'Yes', passwords: 'Yes', india: 'Not mentioned',
    },
    pick: ['Family members with their own logins', 'A concierge to help you organise (Platinum)', 'Breach alerts on stored passwords'],
    faq: [{ q: 'Can Trustworthy hold Indian documents?', a: "You can upload any file. But Trustworthy is a San Francisco company priced in dollars, and its pages don't mention Indian nominees, legal heirs or Indian document types. Collator records Indian document types and each asset's legal heirs next to your US papers." }],
    alt: {
      summary: 'A US family vault for documents, accounts and estate papers. Collaborators get Legacy Access after a verified death.',
      best: 'US households who want several logins and a concierge', platforms: 'iPhone, Android, web',
      where: 'Its servers (cloud partners)', access: 'Death certificate and ID check', price: '$10 to $40 a month, paid yearly',
    },
  },
  {
    slug: 'goodtrust',
    name: 'GoodTrust',
    full: 'GoodTrust',
    altFor: 'for NRI families',
    checked: '24 December 2026',
    source: "mygoodtrust.com's home and pricing pages and its help center",
    hero: 'GoodTrust drafts US Wills and trusts and keeps them, with a digital vault, in your online account.',
    cards: {
      data: 'Online, in your GoodTrust account. Trusted contacts you choose see each document now, after your passing or never.',
      closes: 'Your trusted contacts reach your documents through GoodTrust, so it has to be running.',
      pay: '$149 for Estate+, with a year of updates. After that, $39 a year to keep editing or downloading your documents.',
    },
    rows: {
      where: 'Online, in your GoodTrust account', handover: 'Trusted contacts, now or after your passing',
      closes: 'Needs GoodTrust running', price: '$149, then $39 a year', stop: "Can't edit or download documents",
      will: 'Yes, described as valid in all 50 US states', india: 'Not mentioned',
    },
    pick: ['A US Will, trust and directives in one sitting', 'Up to 4 family members on one plan', 'Support 7 days a week'],
    faq: [
      { q: 'Does GoodTrust work for Indian families?', a: "GoodTrust describes its Wills, trusts and directives as valid in all 50 US states. Its home page, pricing page and help center don't mention India, Indian nominees or Indian document types. Collator covers India and 18 other countries, including the US, in one vault." },
      { q: 'Can I use GoodTrust and Collator together?', a: 'Yes. GoodTrust drafts US documents. Collator keeps the whole family list, in India and abroad, with who inherits each asset and where each original is kept.' },
    ],
    alt: {
      summary: 'A US estate planning service: Will, trust and directives, with a digital vault shared with trusted contacts.',
      best: 'US families drafting a Will or trust online', platforms: 'Web',
      where: 'Its servers', access: 'Trusted contacts, now or after your passing', price: '$149, then $39 a year',
    },
  },
  {
    slug: 'digilocker',
    name: 'DigiLocker',
    full: 'DigiLocker',
    altFor: 'in India',
    source: 'DigiLocker and Zerodha Varsity\'s guide to DigiLocker nominees',
    hero: 'DigiLocker holds the government\'s copies of your papers. Collator holds the rest.',
    useBoth: true,
    cards: {
      data: 'On government servers. Only documents issued or fetched from official sources.',
      closes: 'It\'s a government service, so it isn\'t going anywhere.',
      pay: 'Nothing. It is a government service.',
    },
    rows: {
      where: 'Government servers', handover: 'Nominee alerted from death records',
      price: 'No charge', originals: 'No', property: 'Only if issued digitally', list: 'No',
    },
    pick: ['Official copies of Aadhaar, PAN, licence and mark sheets', 'Demat, mutual fund and NPS statements in one place', 'Nominees alerted automatically after a death is recorded'],
    faq: [{ q: 'Do I need both?', a: 'Most families should use both. DigiLocker proves what the government issued. Collator is the full list: every account, policy and property, who inherits each and where each original is kept.' }],
    alt: {
      summary: 'The government locker. Pull in demat, mutual fund, NPS and bank statements. Add nominees who can view them after death.',
      best: 'Official statements and IDs. Use it with any app above', platforms: 'iPhone, Android, web',
      where: 'Government servers', access: 'Death record triggers nominee alert', price: 'No charge',
    },
  },
];

const collatorAlt = {
  slug: 'collator', name: 'Collator', mine: true,
  alt: {
    summary: "Your family's assets, documents, passwords and people, across India and 18 other countries, with who inherits each and where every original paper is kept. It stays on your phone, with no Collator server.",
    best: 'Families in India and abroad who want full control and no yearly bill', platforms: 'iPhone, Android',
    where: 'On your phone', access: 'Hand over the phone, or an exported file', price: 'Pay once',
  },
};

const collatorRows = {
  where: 'Your phone', open: 'No', handover: 'Phone or exported file', closes: 'Yes',
  price: 'Pay once', stop: 'Nothing changes', originals: 'Yes', limits: '15 records, then pay once', passwords: 'Yes, on your phone', memories: 'No',
  languages: 'English', will: 'No', android: 'Yes', property: 'Yes', list: 'Yes', india: 'India and 18 countries',
};

const rowLabels = [
  ['where', 'Where data lives', true], ['open', 'Company can open it', true], ['handover', 'Handover', true],
  ['closes', 'Works if the company closes', true], ['price', 'Price', true], ['stop', 'If you stop paying', true],
  ['originals', 'Where originals are kept', true], ['list', 'Full list of what you own', true],
  ['property', 'Property papers, FD receipts, policies', true], ['limits', 'Limits on assets', true],
  ['android', 'Android', true], ['india', 'Indian papers and legal heirs', true], ['passwords', 'Passwords', true], ['memories', 'Memories and afterlife notes', false], ['will', 'Will builder', false],
  ['languages', 'Indian languages', false],
];

for (const c of list) c.checked = c.checked || checked;
const altChecked = [...new Set(list.map((c) => c.checked))].join(' and ');

for (const c of list) {
  c.altChecked = altChecked;
  c.table = rowLabels.filter(([k]) => c.rows[k]).map(([k, label, ours]) => ({ label, collator: collatorRows[k], them: c.rows[k], ours }));
  c.alternatives = [collatorAlt, ...list.filter((o) => o !== c)];
}

module.exports = list;
