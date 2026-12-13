// Blade Team — Real people, real credentials
// Photos go in public/team/{name}.jpg (400x400 recommended)
export const team = [
  {
    name: "A'sem",
    role: "Systems design",
    line: "Plans how your tools fit together and how your team will run them.",
    owns: [
      "Map how information moves between your tools",
      "Choose the database and hosting setup",
      "Plan upgrades as usage grows"
    ],
    ask: [
      "Connecting an older system to a new one",
      "Keeping hosting costs manageable"
    ],
    photo: 'team/asem.jpg',
    initials: "A'S",
    color: 'color-navy-100',
  },
  {
    name: 'Abdullah',
    role: "Payments",
    line: "Connects checkout to your payment provider and helps you match payouts to orders.",
    owns: [
      "Connect checkout and payment providers",
      "Track charges, refunds, and payouts",
      "Check that payment records match the money received"
    ],
    ask: [
      "Handling a failed or repeated payment",
      "Finding a difference in a payout report"
    ],
    photo: 'team/abdullah.jpg',
    initials: 'AB',
    color: 'color-amber-50',
  },
  {
    name: 'Omar',
    role: "Data security",
    line: "Checks who can see customer information and how the software keeps it private.",
    owns: [
      "Set access rules for customers and staff",
      "Review how sensitive information is stored",
      "Investigate security issues and prioritize fixes"
    ],
    ask: [
      "Giving staff the right level of access",
      "Keeping a record of who accessed sensitive data"
    ],
    photo: 'team/omar.jpg',
    initials: 'OM',
    color: 'color-emerald-50',
  },
  {
    name: 'Ahmad',
    role: "Testing and reliability",
    line: "Tests the tasks your customers rely on and sets up alerts when something breaks.",
    owns: [
      "Test common customer tasks before release",
      "Check what happens when a connected service fails",
      "Set up monitoring and alerts"
    ],
    ask: [
      "Catching a bug before an update goes live",
      "Knowing when customers are running into errors"
    ],
    photo: 'team/ahmad.jpg',
    initials: 'AH',
    color: 'color-teal-50',
  },
]
