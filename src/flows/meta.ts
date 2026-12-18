export type FlowMeta = {
  id: string
  code: string
  group: string
  title: string
  summary: string
}

export const FLOWS: FlowMeta[] = [
  { id: 'S', code: 'Launch', group: 'Standalone', title: 'Before Aff-Starter OS', summary: 'DialogBrain, Telegram, Teams, the AWS launch database, and the later switch.' },
  { id: 'T', code: 'Tests', group: 'Standalone', title: 'Acceptance tests 1–68', summary: 'Each test from the specification, with the ones that need a scene you can open.' },
  { id: '1', code: '5a', group: 'Onboarding', title: 'Brand onboarding', summary: 'Mini App and chat fallback, through the profile card Draza checks.' },
  { id: '2', code: 'J1', group: 'Affiliate journey', title: 'Inbound enquiry', summary: 'First reply with no terms, then intake, pre-checks and both summary cards.' },
  { id: '3', code: 'J2', group: 'Affiliate journey', title: 'Warm outreach', summary: 'Personalised drafts for known and dormant partners only.' },
  { id: '4', code: 'J3', group: 'Affiliate journey', title: 'Brand matching', summary: 'GEO × traffic fit, with gated brands kept out of the suggestion.' },
  { id: '5', code: 'J4', group: 'Affiliate journey', title: 'Negotiation', summary: 'Inside the offer range, baseline ask, and handoff above the range.' },
  { id: '6', code: 'J5', group: 'Affiliate journey', title: 'Proposal and business case', summary: 'Brand decision card and the internal case with the maths written out.' },
  { id: '7', code: 'J6', group: 'Affiliate journey', title: 'Pending updates', summary: 'Affiliate status, revised terms, and the overdue reminder to Tomas.' },
  { id: '8', code: 'J7', group: 'Affiliate journey', title: 'Tracking and go-live', summary: 'Gate checklist, Go-Live Card, and the no-traffic sync alert.' },
  { id: '9', code: 'J8', group: 'Live operations', title: 'Weekly numbers and renewals', summary: 'Affiliate numbers, brand results, nudges and renewal recommendations.' },
  { id: '10', code: 'J9', group: 'Live operations', title: 'Payment questions', summary: 'Payout terms in the deal currency, and escalation when pay is late.' },
  { id: '11', code: 'J10', group: 'Live operations', title: 'Calls and meetings', summary: 'Pre-call brief and call notes that flag conflicts with the record.' },
  { id: '12', code: 'J11', group: 'Internal', title: 'Escalation and handoff', summary: 'Routed by job title. Never to the CEO.' },
  { id: '13', code: 'J12', group: 'Internal', title: 'AM copilot', summary: 'Match, case, numbers and gates, scoped to the role asking.' },
  { id: '14', code: 'J13', group: 'Internal', title: 'Knowledge gaps', summary: 'Weekly grouped questions, ranked, with an approve-to-KB draft.' },
  { id: '15', code: '5b', group: 'Internal', title: 'Edits, feedback, daily summary', summary: 'One changed field, the monthly form, and every open gate.' },
]

export const GROUPS = ['Standalone', 'Onboarding', 'Affiliate journey', 'Live operations', 'Internal']
