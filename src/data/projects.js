export const projects = [
  {
    slug: 'blade-studio',
    title: 'The Blade studio website',
    kind: 'Our own website',
    problem: 'Someone considering Blade needs to see our work, meet the engineers, and understand how to start a project.',
    result: 'We built the site you’re browsing. Its pages help visitors find the right service, see what delivery involves, and start a project brief.',
    workflow: ['Find a relevant service or example', 'Check who will build it and how we work', 'Start a brief with the selected context'],
    benefit: 'Each example has a shareable address and carries its context into the project brief.',
    decision: 'Hash routes let visitors open those addresses directly on a static host without server-side rewrites.',
    tools: [
      ['React', 'Builds the pages and interactive project brief.'],
      ['React Router', 'Connects each project to its own shareable address.'],
      ['Vite', 'Packages the site into static files for GitHub Pages.'],
    ],
    source: 'https://github.com/MrAsemZ/Team-Blade',
  },
]

export const capabilities = [
  {
    "slug": "crm",
    "title": "Customer & sales management (CRM)",
    "problem": "Keep customer details, conversations, and follow-ups together so your sales team knows who to contact next.",
    "scenario": "A salesperson adds a new lead, records what was discussed, and sets a reminder for the next call.",
    "question": "How do leads reach your team, and what happens before a sale closes?",
    "tools": [
      [
        "Permissions",
        "Give each salesperson access to the records they need."
      ],
      [
        "Activity history",
        "Record calls, notes, and changes against each customer."
      ]
    ]
  },
  {
    "slug": "restaurant-website",
    "title": "Restaurant websites",
    "problem": "Help guests browse your menu on their phones, find your location, and reserve a table.",
    "scenario": "A guest checks the menu on their phone, sees which tables are available, and books a time that suits them.",
    "question": "Do guests book tables, order for pickup, or simply need an up-to-date menu?",
    "tools": [
      [
        "Content management",
        "Let staff update dishes, prices, and opening hours."
      ],
      [
        "Booking integration",
        "Connect reservations to the system your staff already use."
      ]
    ]
  },
  {
    "slug": "landing-pages",
    "title": "Landing pages & front-end development",
    "problem": "Turn a campaign or an existing design into a fast, accessible page with a clear next step.",
    "scenario": "A visitor follows a campaign link, reads the offer, and sends an inquiry from the same page.",
    "question": "Who is the page for, and what should someone do after reading it?",
    "tools": [
      [
        "Responsive layouts",
        "Adapt content and controls to phones, tablets, and desktops."
      ],
      [
        "Form validation",
        "Help visitors catch missing or incorrect details before submitting."
      ]
    ]
  },
  {
    "slug": "online-stores",
    "title": "E-commerce stores",
    "problem": "Give customers a place to browse products, pay online, and follow their orders.",
    "scenario": "A shopper picks a product, pays at checkout, and follows the order through delivery.",
    "question": "What do you sell, where do you ship, and how do you handle orders today?",
    "tools": [
      [
        "Payment integration",
        "Connect checkout to your preferred payment provider."
      ],
      [
        "Inventory sync",
        "Keep stock counts aligned as orders come in."
      ]
    ]
  },
  {
    "slug": "saas",
    "title": "Subscription software (SaaS)",
    "problem": "Build a product customers can sign into and use online, with accounts, subscription plans, and tools for your support team.",
    "scenario": "A customer creates an account, invites their teammates, and manages the subscription in one place.",
    "question": "What task will customers pay to do, and what should the first version include?",
    "tools": [
      [
        "Tenant isolation",
        "Keep each customer organization’s data separate."
      ],
      [
        "Subscription billing",
        "Handle plan changes, renewals, and payment status."
      ]
    ]
  }
]
