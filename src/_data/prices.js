const launch = [
  { region: 'India', code: 'IN', currency: 'INR', amount: '999', label: '₹999' },
  { region: 'United States', code: 'US', currency: 'USD', amount: '29.99', label: '$29.99' },
  { region: 'United Arab Emirates', code: 'AE', currency: 'AED', amount: '79.99', label: 'AED 79.99' },
  { region: 'Saudi Arabia', code: 'SA', currency: 'SAR', amount: '79.99', label: 'SAR 79.99' },
  { region: 'Qatar', code: 'QA', currency: 'QAR', amount: '79.99', label: 'QAR 79.99' },
  { region: 'Kuwait, Bahrain and Oman', currency: 'USD', amount: '19.99', label: 'US$19.99' },
];

module.exports = {
  list: launch,
  by: Object.fromEntries(launch.filter((p) => p.code).map((p) => [p.code, p])),
  headline: ['IN', 'US', 'AE'],
};
