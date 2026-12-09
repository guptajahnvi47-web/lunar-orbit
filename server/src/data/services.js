// Seed data. Run `npm run seed` after editing; it upserts by slug.
export const SERVICES = [
  {
    slug: 'software-it-consulting',
    pillar: 'Platforms',
    color: '#4aa3ff',
    title: 'Software & IT Consulting',
    items: [
      'Custom development for mobile, web and enterprise applications',
      'IT strategy and development services',
      'Tech consulting and product development',
      'Seamless system integration and rapid product deployment'
    ],
    tags: ['MedTech', 'AI', 'Fintech', 'Blockchain', 'Logistics', 'Cloud'],
    order: 1
  },
  {
    slug: 'business-operations-compliance',
    pillar: 'Process',
    color: '#f4b81d',
    title: 'Business Operations & Compliance',
    items: ['Payroll processing', 'Accounting services and tax filing', 'Audit readiness', 'Accurate documentation support'],
    tags: [],
    order: 2
  },
  {
    slug: 'training-hr-careers',
    pillar: 'People',
    color: '#ffe7a1',
    title: 'Training, HR & Careers',
    items: [
      'Corporate training and upskilling for modern teams',
      'HR solutions',
      'Career development coaching',
      'Full-time opportunities for candidates'
    ],
    tags: [],
    order: 3
  }
];
