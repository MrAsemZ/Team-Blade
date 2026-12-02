export const projects = [
  {
    "slug": "fintech-ledger",
    "title": "Matching payments to orders",
    "type": "Payments",
    "visualLabel": "Ledger",
    "kind": "Illustrative example",
    "problem": "Staff need to see which customer payments reached the bank and which still need attention.",
    "result": "Match each payment to an order and flag any difference for review.",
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
    ],
    "benefit": "Finance staff could spend their time investigating exceptions.",
    "decision": "Use a unique payment reference so a repeated provider notification cannot count the same payment twice."
  },
  {
    "slug": "health-platform",
    "title": "Giving patients access to records",
    "type": "Security & Architecture",
    "visualLabel": "Patient platform",
    "kind": "Illustrative example",
    "problem": "Patients need access to their records while staff need a history of who viewed them.",
    "result": "Patients sign in to view their own records. Staff can check who opened a record and when.",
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
    ],
    "benefit": "Patients could find information directly and staff could investigate access questions.",
    "decision": "Use role-based access control and a separate audit log to keep permissions and access history distinct."
  },
  {
    "slug": "saas-quality",
    "title": "Making releases more reliable",
    "type": "Quality & Reliability",
    "visualLabel": "Quality systems",
    "kind": "Illustrative example",
    "problem": "Unreliable tests make it hard to decide whether a release is ready.",
    "result": "Check the tasks customers use, investigate failed checks, and watch for errors as the update goes live.",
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
    ],
    "benefit": "Engineers could catch broken workflows before they reach more customers.",
    "decision": "Contract tests can catch incompatible changes between services before a release."
  },
  {
    "slug": "marketplace-payments",
    "title": "Paying marketplace sellers",
    "type": "Payments",
    "visualLabel": "Payouts",
    "kind": "Illustrative example",
    "problem": "One order can include items from several sellers. The marketplace needs to track each share and its fee.",
    "result": "Split the order into seller shares and fees, then match each outgoing payment to its share.",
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
    ],
    "benefit": "Operators could trace a seller’s payout back to the order.",
    "decision": "Double-entry ledger records let the team check that seller shares and fees balance against the original payment."
  }
]
