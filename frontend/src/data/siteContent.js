export const workflowSteps = [
  {
    title: 'Upload license details',
    description:
      'Send your unused seats, contracts, or license inventory through a guided intake built for operations teams.',
    icon: 'Upload',
  },
  {
    title: 'Get a market valuation',
    description:
      'SoftSell benchmarks buyer demand, validates transfer rules, and shares a clear resale estimate.',
    icon: 'BadgeDollarSign',
  },
  {
    title: 'Approve and get paid',
    description:
      'Complete the transfer paperwork and receive a payout once the license handoff is finalized.',
    icon: 'WalletCards',
  },
]

export const reasons = [
  {
    title: 'Security-first transfers',
    description:
      'Every resale workflow is documented, auditable, and designed to protect account access and ownership records.',
  },
  {
    title: 'High-intent buyers',
    description:
      'We match surplus licenses against active marketplace demand so teams recover stronger value.',
  },
  {
    title: 'Fast decisions',
    description:
      'Most valuations are returned within one business day, so unused software does not sit idle for weeks.',
  },
  {
    title: 'Clear operator support',
    description:
      'A resale specialist helps with approvals, transfer constraints, and payout coordination from start to finish.',
  },
]

export const testimonials = [
  {
    quote:
      'SoftSell turned our unused Microsoft and Atlassian seats into budget we could move into infrastructure refresh work. The process was fast and unusually clear.',
    name: 'Priya Menon',
    role: 'Director of IT Operations',
    company: 'Summit Harbor',
  },
  {
    quote:
      'We expected the resale process to be messy. Instead, we had valuation guidance in a day and payout shortly after transfer approval.',
    name: 'Ethan Brooks',
    role: 'Procurement Manager',
    company: 'Redline Commerce',
  },
]

export const trustLogos = [
  'Adobe',
  'Microsoft',
  'Salesforce',
  'Atlassian',
  'HubSpot',
  'Slack',
]

export const quickQuestions = [
  'Is my data secure during the transfer?',
  'How long does the valuation take?',
  'What license types do you accept?',
]

export const chatResponses = {
  'Is my data secure during the transfer?':
    'Yes. SoftSell only handles the transfer workflow and verification metadata required for resale. Account access, internal data, and user content stay outside the transaction.',
  'How long does the valuation take?':
    'Most valuation requests are reviewed within one business day. High-demand license categories can move faster when documentation is complete.',
  'What license types do you accept?':
    'We review SaaS subscriptions, enterprise agreements, security software, developer tooling, and selected perpetual licenses that permit transfer.',
}

export const valuationBadges = {
  'SaaS Subscription': 'High Demand',
  'Enterprise Agreement': 'Priority Review',
  'Perpetual License': 'Transfer Check Needed',
  'Developer Tools': 'Instant Payout Available',
  'Security Software': 'Buyer Demand Rising',
}

export const initialForm = {
  name: '',
  email: '',
  company: '',
  licenseType: 'SaaS Subscription',
  message: '',
}
