// Illustrative workflows until approved client material is available.
export const projects = [
  {
    "slug": "fintech-ledger",
    "title": "Reconciling payments",
    "type": "Payments",
    "visualLabel": "Ledger",
    "kind": "Illustrative example",
    "problem": "A finance team needs to match provider settlements to individual payments.",
    "result": "Track payments in a ledger and compare them with settlement records.",
    "workflow": [
      "Record the payment",
      "Match the settlement",
      "Review differences"
    ],
    "team": [
      "Abdullah",
      "A'sem"
    ],
    "tech": [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Kubernetes",
      "OpenTelemetry"
    ]
  },
  {
    "slug": "health-platform",
    "title": "A patient portal",
    "type": "Security & Architecture",
    "visualLabel": "Patient platform",
    "kind": "Illustrative example",
    "problem": "Patients need access to their records while staff need a history of who viewed them.",
    "result": "Separate patient and staff access, encrypt sensitive records, and log access for review.",
    "workflow": [
      "Sign in",
      "Check access",
      "Record the visit"
    ],
    "team": [
      "Omar",
      "A'sem",
      "Ahmad"
    ],
    "tech": [
      "Go",
      "PostgreSQL",
      "Kafka",
      "Terraform",
      "OPA",
      "Vault",
      "Kubernetes"
    ]
  },
  {
    "slug": "saas-quality",
    "title": "More reliable releases",
    "type": "Quality & Reliability",
    "visualLabel": "Quality systems",
    "kind": "Illustrative example",
    "problem": "Unreliable tests make it hard to decide whether a release is ready.",
    "result": "Separate unstable checks, test service contracts, and monitor the rollout.",
    "workflow": [
      "Test the change",
      "Review failing checks",
      "Monitor the release"
    ],
    "team": [
      "Ahmad",
      "A'sem"
    ],
    "tech": [
      "TypeScript",
      "Jest",
      "Pact",
      "fast-check",
      "LitmusChaos",
      "Grafana",
      "Unleash"
    ]
  },
  {
    "slug": "marketplace-payments",
    "title": "Marketplace payouts",
    "type": "Payments",
    "visualLabel": "Payouts",
    "kind": "Illustrative example",
    "problem": "One order can include items from several sellers. The marketplace needs to track each share and its fee.",
    "result": "Record the order, calculate each share, and reconcile the outgoing payments against the ledger.",
    "workflow": [
      "Record the payment",
      "Calculate seller shares",
      "Reconcile payouts"
    ],
    "team": [
      "Abdullah",
      "Ahmad"
    ],
    "tech": [
      "Rust",
      "GraphQL",
      "React",
      "PostgreSQL",
      "Redis",
      "Fly.io"
    ]
  }
]
