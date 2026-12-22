// Facts come from each app's own website or store listing; marketing/research/competitors/soult.md has the sources.
const checked = '22 December 2026';

const list = [
  {
    slug: 'soult',
    name: 'Soult',
    full: 'Soult Digital',
    source: 'soultdigital.com and its App Store listing',
    hero: "Soult keeps your family's vault on its servers.",
    cards: {
      data: "On Soult's servers in Mumbai, for every user wherever they live. Soult says authorised staff can open the documents during a death claim.",
      closes: 'Your family needs Soult running to raise a claim and open it.',
      pay: 'Every year. The Legacy plan is about ₹35,400 over 10 years. Stop paying and it goes read-only.',
    },
    rows: {
      where: "Soult's servers", open: 'During a death claim', handover: 'Claim and staff approval',
      closes: 'No', price: '₹2,360–7,080 a year', stop: 'Vault goes read-only', originals: 'No',
      limits: '3 / 20 / 30 by plan', passwords: 'Yes', memories: 'Yes', languages: '9 languages',
    },
    pick: ['A company to store it in the cloud', 'Executors to log in on their own phones', 'The app in an Indian language'],
    faq: [{ q: 'Can I move from Soult to Collator?', a: 'Yes. Download your documents from Soult while your plan is active, then add them to Collator. Most families finish in an afternoon.' }],
    alt: {
      summary: 'A cloud "digital life vault" for assets, documents, memories and passwords, opened to executors after a death claim.',
      best: 'People who want a company to hold everything', platforms: 'iPhone, Android',
      where: 'Its servers (AWS Mumbai, for every country)', access: 'Executor claim, approved by Soult staff', price: '₹2,360–7,080 a year',
    },
  },
  {
    slug: 'sort-my-legacy',
    name: 'Sort My Legacy',
    full: 'Sort My Legacy',
    source: 'sortmylegacy.com',
    hero: "Sort My Legacy keeps your family's plan on its servers.",
    cards: {
      data: 'On Sort My Legacy\'s servers. Passwords are encrypted on your device; the rest is encrypted on their side.',
      closes: 'Your executor needs Sort My Legacy running to report a death and open the plan.',
      pay: 'Free for up to 10 assets, then ₹999, ₹2,499 or ₹5,999 every year.',
    },
    rows: {
      where: 'Its servers', open: 'Passwords no, the rest is held by them', handover: 'Executor reports death, 7-day wait',
      closes: 'No', price: 'Free (10 assets), then ₹999–5,999 a year', originals: 'No',
      limits: '10 assets on the free plan', passwords: 'Yes', will: 'Yes',
    },
    pick: ['Help drafting a simple Will in the same app', 'Family members with their own logins', 'A web version as well as the apps'],
    faq: [{ q: 'Does Sort My Legacy write a valid Will?', a: 'It has a Will builder based on the Hindu Succession Act. Collator does not draft Wills; it records where yours is and what it covers. For anything complex, speak to a lawyer.' }],
    alt: {
      summary: 'An estate planner with an asset inventory, password vault and a Will builder for the Hindu Succession Act.',
      best: 'Drafting a simple Will alongside your list', platforms: 'iPhone, Android, web',
      where: 'Its servers (passwords encrypted on device)', access: 'Executor reports death; 7-day wait; then read-only', price: 'Free (10 assets), then ₹999–5,999 a year',
    },
  },
  {
    slug: 'pass-down',
    name: 'Pass Down',
    full: 'Pass Down',
    source: 'passdown.co',
    hero: 'Pass Down keeps your vault on its servers and releases it after a death check.',
    cards: {
      data: 'On Pass Down\'s servers in India, with zero-knowledge encryption.',
      closes: 'Your nominee needs Pass Down running to complete the death check and receive the vault.',
      pay: 'Pass Down does not publish its prices.',
    },
    rows: {
      where: 'Its servers in India', open: 'Says it can\'t (zero-knowledge)', handover: 'Check-ins, calls, death certificate',
      closes: 'No', price: 'Not published', originals: 'No', passwords: 'Yes',
    },
    pick: ['Passwords and logins passed on automatically after a verified death', 'Missed check-ins to start the process', 'A backup nominee if the first can\'t be reached'],
    faq: [{ q: 'How does Pass Down decide someone has died?', a: 'It says it uses a four-stage check: missed check-ins, calls to you and then to named people, and a death certificate with verified identity.' }],
    alt: {
      summary: 'A vault for accounts, insurance, investments and passwords, released to a named nominee after a four-step death check.',
      best: 'Passing on logins and passwords', platforms: 'iPhone, Android',
      where: 'Its servers in India, zero-knowledge encryption', access: 'Missed check-ins, calls and a death certificate', price: 'Not published',
    },
  },
  {
    slug: 'eternasafe',
    name: 'EternaSafe',
    full: 'EternaSafe',
    source: 'its App Store listing',
    hero: 'EternaSafe keeps your vault on its servers and opens it after long inactivity.',
    cards: {
      data: 'On EternaSafe\'s servers in India, with zero-knowledge encryption.',
      closes: 'Your nominee needs EternaSafe running to pass the review and get access.',
      pay: 'Free to download, with a paid subscription.',
    },
    rows: {
      where: 'Its servers in India', open: 'Says it can\'t (zero-knowledge)', handover: 'Inactivity, ID check, admin review',
      closes: 'No', price: 'Subscription', originals: 'No', passwords: 'Yes', android: 'No',
    },
    pick: ['Passwords and business-continuity notes together', 'Access that starts after long inactivity', 'An app for iPad and Mac too'],
    faq: [{ q: 'Is EternaSafe on Android?', a: 'Its App Store listing covers iPhone, iPad and Mac. We found no Android version. Collator is on iPhone and Android.' }],
    alt: {
      summary: 'An encrypted vault for passwords, documents and business-continuity notes, with read-only access for nominees.',
      best: 'Business owners on Apple devices', platforms: 'iPhone, iPad, Mac',
      where: 'Its servers in India, zero-knowledge encryption', access: 'Long inactivity, ID check and admin review', price: 'Free app, paid subscription',
    },
  },
  {
    slug: 'digilocker',
    name: 'DigiLocker',
    full: 'DigiLocker',
    source: 'DigiLocker and Zerodha Varsity\'s guide to DigiLocker nominees',
    hero: 'DigiLocker holds the government\'s copies of your papers. Collator holds the rest.',
    useBoth: true,
    cards: {
      data: 'On government servers. Only documents issued or fetched from official sources.',
      closes: 'It\'s a government service, so it isn\'t going anywhere.',
      pay: 'Free.',
    },
    rows: {
      where: 'Government servers', handover: 'Nominee alerted from death records',
      price: 'Free', originals: 'No', property: 'Only if issued digitally', list: 'No',
    },
    pick: ['Official copies of Aadhaar, PAN, licence and mark sheets', 'Demat, mutual fund and NPS statements in one place', 'Nominees alerted automatically after a death is recorded'],
    faq: [{ q: 'Do I need both?', a: 'Most families should use both. DigiLocker proves what the government issued. Collator is the full list: every account, policy, property, nominee and where each original is kept.' }],
    alt: {
      summary: 'The government locker. Pull in demat, mutual fund, NPS and bank statements, and add nominees who can view them after death.',
      best: 'Official statements and IDs. Use it with any app above', platforms: 'iPhone, Android, web',
      where: 'Government servers', access: 'Death record triggers nominee alert', price: 'Free',
    },
  },
];

const collatorAlt = {
  slug: 'collator', name: 'Collator', mine: true,
  alt: {
    summary: "Your family's assets, documents, passwords, nominees and people, across India and 18 other countries, with where every original paper is kept. Nothing goes to a server.",
    best: 'Families in India and abroad who want full control and no yearly bill', platforms: 'iPhone, Android',
    where: 'On your phone only', access: 'Hand over the phone, or an exported file', price: 'Pay once',
  },
};

const collatorRows = {
  where: 'Your phone', open: 'Impossible', handover: 'Phone or exported file', closes: 'Yes',
  price: 'Pay once', stop: 'Nothing changes', originals: 'Yes', limits: '15 records, then pay once', passwords: 'Yes, on your phone', memories: 'No',
  languages: 'English', will: 'No', android: 'Yes', property: 'Yes', list: 'Yes',
};

const rowLabels = [
  ['where', 'Where data lives', true], ['open', 'Company can open it', true], ['handover', 'Handover', true],
  ['closes', 'Works if the company closes', true], ['price', 'Price', true], ['stop', 'If you stop paying', true],
  ['originals', 'Where originals are kept', true], ['list', 'Full list of what you own', true],
  ['property', 'Property papers, FD receipts, policies', true], ['limits', 'Limits on assets', true],
  ['android', 'Android', true], ['passwords', 'Passwords', true], ['memories', 'Memories and afterlife notes', false], ['will', 'Will builder', false],
  ['languages', 'Indian languages', false],
];

for (const c of list) {
  c.checked = checked;
  c.table = rowLabels.filter(([k]) => c.rows[k]).map(([k, label, ours]) => ({ label, collator: collatorRows[k], them: c.rows[k], ours }));
  c.alternatives = [collatorAlt, ...list.filter((o) => o !== c)];
}

module.exports = list;
