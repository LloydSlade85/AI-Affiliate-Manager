export type NoteLink = { label: string; docId: string; hash?: string }
export type FlowNotes = {
  trigger: string[]
  audience: string[]
  gates: string[]
  links: NoteLink[]
}

export const NOTES: Record<string, FlowNotes> = {
  S: {
    trigger: [
      'The agent launches before Aff-Starter OS and has to work on its own.',
      'DialogBrain is the conversation layer. Telegram and Teams are the launch channels. Records sit in the launch database on AWS.',
    ],
    audience: [
      'Denys uses this to see the setup. Brands and affiliates do not see this card.',
      'Lloyd is read-only. He is not an approver.',
    ],
    gates: [
      'Teams is a launch channel with Telegram. How the Teams tenant is connected in DialogBrain is [TBC].',
      'D2, D14, D15, D20, D26 and D27–D30 stay open. Field mapping at the switch is [TBC].',
    ],
    links: [
      { label: 'Build guide', docId: 'build' },
      { label: 'Launch plan', docId: 'launch' },
      { label: 'Spec section 10', docId: 'spec', hash: '10-integration-with-the-launch-database-and-aff-starter-os' },
      { label: 'Open decisions', docId: 'spec', hash: '18-open-decisions' },
    ],
  },
  T: {
    trigger: ['The 68 acceptance tests in the specification. Open a test, then open the flow where it lives.'],
    audience: ['Denys and the team. Affiliates and brands do not see this list.'],
    gates: ['Every scene stays a draft. The AI does not approve, and it does not invent a rate.'],
    links: [{ label: 'Acceptance tests', docId: 'spec', hash: '16-acceptance-tests' }],
  },
  '1': {
    trigger: [
      'Starts in the brand Telegram group or in Teams before any deal is put forward.',
      'Primary surface is the Telegram Mini App / web form. Telegram chat is the fallback: one question at a time, one message edited in place.',
      'Only the Brand Profile Summary Card, plus one-at-a-time follow-ups, is posted in the group.',
      'The website check pre-fills products, licence footer, welcome bonus minimum deposit and restricted countries. A pre-filled value is used only after Confirm.',
    ],
    audience: [
      'The brand sees the form, the chat question and the summary card.',
      'The Senior AM approves every outgoing draft. Draza (Operations Manager) checks the confirmed profile.',
      'Lloyd has read-only oversight and is not asked to approve or check the profile.',
    ],
    gates: [
      'No deals go forward until the brand confirms the full profile and Draza has checked it.',
      'Standard exclusions apply automatically: no brand-bidding PPC, no incentivised, fraud, spam or bot traffic, and no misleading bonus or RTP claims.',
      '“Not sure yet” on player value is pending per deal, never a number. “Skip for now” on assets keeps deals gated.',
      'Offer ranges open about 20% below the RevShare maximum and the per-region CPA maximum.',
      'Every amount uses the currency chosen in Step 1. Currencies are never mixed.',
    ],
    links: [
      { label: 'KB 17 — Working with client brands', docId: 'kb-17', hash: 'onboarding-a-brand' },
      { label: 'Spec 5a — Per-brand onboarding', docId: 'spec', hash: '5a-per-brand-onboarding-by-the-ai' },
      { label: 'Acceptance tests 36–47', docId: 'spec', hash: 'test-36' },
      { label: 'GEO taxonomy', docId: 'geo', hash: 'geo-taxonomy' },
    ],
  },
  '2': {
    trigger: [
      'A new or known affiliate messages the team. The first reply is warm and quotes no terms, even if they ask what CPA is available.',
      'Right after that reply, the Affiliate Intake Form is offered. Chat is the fallback, one question per message.',
      'Once a URL or handle is given, the mock runs a sample database lookup, a country-page check and a sample Semrush country split before asking for more.',
    ],
    audience: [
      'The affiliate sees the chat, the form and the Qualification Summary Card only.',
      'Check results, flags and brand matches stay on the Internal AM Handoff Card.',
      'The AM approves the draft. Lloyd does not receive the handoff.',
    ],
    gates: [
      'Sites and listings start with “Do any of your sources only accept locally licensed brands?” Unselected markets are recorded as accepting all brands.',
      'A market without a confirmed country page is not paid until the page is confirmed.',
      'An unclaimed strong GEO in the traffic check is asked about. It is not added silently.',
      'New affiliates start on a 1–2 month capped test. “Send later” on proof opens a Pending gate.',
      'Listing fee, flat fee and included exposure are separate fields. Streamers use the four deal models. The wagering based model is [TBC] and takes the streamer’s own words.',
    ],
    links: [
      { label: 'Spec J1', docId: 'spec', hash: 'j1-inbound-affiliate-enquiry-and-qualification' },
      { label: 'KB 06 — Qualify', docId: 'kb-06', hash: '3-qualify' },
      { label: 'KB 05 — Affiliate types', docId: 'kb-05' },
      { label: 'Streamer deal models', docId: 'deals' },
      { label: 'Acceptance tests 1, 2, 48–52', docId: 'spec', hash: 'test-48' },
    ],
  },
  '3': {
    trigger: [
      'An AM asks for outreach, a partner is dormant (90+ days without a deal), or a checked brand has a matchmaking shortlist.',
      'Drafts go only to known or dormant partners. There is no cold outreach.',
    ],
    audience: [
      'The AM sees one internal batch card and approves, edits or skips each draft.',
      'The affiliate sees only the approved message. A reply opens the intake form pre-filled from stored sources, GEOs and traffic type.',
    ],
    gates: [
      'A brand is named only when its checked profile allows it. Otherwise the draft describes the brand type.',
      'Rates are never included. GEOs are shown collapsed, as stored.',
    ],
    links: [
      { label: 'Spec J2', docId: 'spec', hash: 'j2-warm-outreach-and-dormant-revival' },
      { label: 'KB 06 — Outreach', docId: 'kb-06', hash: '2-outreach-warm-only' },
    ],
  },
  '4': {
    trigger: [
      'After qualification, the affiliate’s GEO and traffic type are compared with each live brand profile.',
      'The AM receives one Match Card. The affiliate is not shown this card.',
    ],
    audience: [
      'Internal only: the brand’s AM. If several brands fit, the AM chooses.',
      'Lloyd can read the card and cannot choose a brand.',
    ],
    gates: [
      'Fit means the brand accepts players from those markets and the site can list the brand there. A local licence is required only when the profile or a locally licensed list says so.',
      'A profile Draza has not checked, or assets still pending, is shown as gated and is not suggested for a deal.',
      'Player value is the brand’s figure for that GEO and source type, or “pending per deal”.',
    ],
    links: [
      { label: 'Spec J3', docId: 'spec', hash: 'j3-matching-an-affiliate-to-brands' },
      { label: 'KB 06 — Match to a brand', docId: 'kb-06', hash: '4-match-to-a-brand' },
    ],
  },
  '5': {
    trigger: [
      'Terms are discussed only after a brand is matched and an offer range exists.',
      'The affiliate chat and a Deal Terms Summary Card with Confirm / Edit.',
    ],
    audience: [
      'The affiliate sees terms in the brand currency only.',
      'Anything above the range, or any non-standard term, is handed to the AM with the numbers. The affiliate is not refused and is not agreed with.',
    ],
    gates: [
      'Every message that contains a number stays a draft.',
      'EUR 20 is a normal baseline. The ask is just above the welcome bonus minimum (EUR 21 when that minimum is EUR 20). The ask is not a deal-breaker.',
      'CPA, RevShare, baseline, flat fee and listing fee stay on separate lines.',
    ],
    links: [
      { label: 'Spec J4', docId: 'spec', hash: 'j4-negotiation-within-limits' },
      { label: 'KB 04 — Baseline', docId: 'kb-04', hash: 'rate-benchmarks' },
      { label: 'Acceptance tests 3, 4, 31, 55', docId: 'spec', hash: 'test-31' },
    ],
  },
  '6': {
    trigger: [
      'The AM has a complete proposal. The brand group receives a Deal Proposal Card where the brand decides.',
      'The AM receives a Business Case Card: a short summary plus the full case. The case is internal.',
    ],
    audience: [
      'Brand approvers see the proposal and the question “Are your players worth [currency] X?”.',
      'They do not see benchmarks, the internal check or the business case.',
      'Approve, Request changes and Decline record a brand-side decision. The AI does not approve.',
    ],
    gates: [
      'Break-even is (CPA + fee / FTDs) / (1 − RevShare). No player value is assumed.',
      'If player value for that GEO and source type is pending, the card asks the question instead of comparing.',
      'A new affiliate’s fee is framed as a 1-month test, with a written fallback if they will not lower the fee.',
      'Pending gates are listed and block go-live or payment.',
    ],
    links: [
      { label: 'Spec J5', docId: 'spec', hash: 'j5-deal-proposal-for-approval' },
      { label: 'KB 19 — Business case', docId: 'kb-19' },
      { label: 'KB 04 — Formulas', docId: 'kb-04', hash: 'formulas' },
      { label: 'Acceptance tests 7, 30, 56', docId: 'spec', hash: 'test-30' },
    ],
  },
  '7': {
    trigger: [
      'Deal status changes while a proposal is waiting: pending, changes requested, or a client approval past 2 business days CET.',
    ],
    audience: [
      'The affiliate gets a short status card in general terms only: the team or the brand, the 2-business-day window, and a first-month test where it applies.',
      'The brand group gets a reminder. After 2 business days the reminder escalates to the Director of Affiliates (Tomas).',
    ],
    gates: [
      'Benchmarks, internal checks and staff names are not in the affiliate message.',
      'Changes requested produce a revised Deal Terms Summary Card and a revised proposal for the AM.',
    ],
    links: [
      { label: 'Spec J6', docId: 'spec', hash: 'j6-status-updates-while-a-deal-is-pending' },
      { label: 'KB 11 — Overdue client approval', docId: 'kb-11', hash: 'who-takes-what' },
      { label: 'Acceptance tests 11, 58, 59', docId: 'spec', hash: 'test-59' },
    ],
  },
  '8': {
    trigger: [
      'A campaign exists. Before anything is sent, the gate checklist runs: approval recorded, a real tracking link, assets received, and which country pages are confirmed.',
    ],
    audience: [
      'The affiliate receives the Go-Live Card.',
      'If the first sync shows no clicks or registrations, the AM and Draza are both alerted.',
    ],
    gates: [
      'No link is invented or edited. No link is sent when the real link is missing.',
      'Unconfirmed markets are listed under Pending and are not paid until confirmed.',
      'Creatives are asked with separate buttons: Send creatives and Not needed.',
    ],
    links: [
      { label: 'Spec J7', docId: 'spec', hash: 'j7-tracking-links-and-go-live' },
      { label: 'KB 06 — Go live', docId: 'kb-06', hash: '8-go-live' },
      { label: 'Acceptance tests 9, 10, 60, 61', docId: 'spec', hash: 'test-61' },
    ],
  },
  '9': {
    trigger: [
      'After the Monday data sync, and on alerts: cap at 80% and 100%, expiring soon, low Reg to FTD, fixed-fee underdelivery, dormant.',
    ],
    audience: [
      'Each affiliate sees only their own Weekly Numbers Card, with the data date.',
      'The brand sees a Weekly Results Card for its own deals.',
      'Nudges and renewals are internal Action Cards for the AM.',
    ],
    gates: [
      'A missing figure reads “Not reported”. It is not estimated.',
      'Renew, Renegotiate, Pause and End record a recommendation. The AM and Team Lead decide, and the brand decides where the deal type requires it.',
    ],
    links: [
      { label: 'Spec J8', docId: 'spec', hash: 'j8-reporting-and-performance-nudges' },
      { label: 'KB 06 — Weekly performance', docId: 'kb-06', hash: '9-weekly-performance' },
      { label: 'Acceptance tests 13, 21, 62, 63', docId: 'spec', hash: 'test-63' },
    ],
  },
  '10': {
    trigger: [
      'An affiliate asks when they will be paid, or says a payment is late or disputed.',
    ],
    audience: [
      'The affiliate hears the payout terms in the deal currency, and that payment covers confirmed markets only.',
      'A late or disputed payment becomes an Escalation Card for the brand’s AM.',
    ],
    gates: [
      'No date or amount is promised.',
      'The country-page check is not described. The affiliate is not told an internal check failed.',
    ],
    links: [
      { label: 'Spec J9', docId: 'spec', hash: 'j9-payment-questions' },
      { label: 'KB 09 — Who pays commission', docId: 'kb-09' },
      { label: 'Acceptance tests 16, 17, 64', docId: 'spec', hash: 'test-64' },
    ],
  },
  '11': {
    trigger: [
      'Before a weekly call the AM gets a database brief. After the call, a Call Notes Card maps terms, GEOs and amounts onto stored records.',
    ],
    audience: [
      'Internal only. Saving notes or changing a booking waits for the AM.',
    ],
    gates: [
      'A figure on the call that disagrees with the stored deal is flagged. It does not overwrite the record.',
      'Draft approval sits on the notes before they are saved.',
    ],
    links: [
      { label: 'Spec J10', docId: 'spec', hash: 'j10-weekly-calls-and-meetings' },
      { label: 'KB 18 — Call notes', docId: 'kb-18', hash: 'what-the-ai-sends-the-team' },
    ],
  },
  '12': {
    trigger: [
      'The conversation needs a person: a term outside range, a missing tracking link, a late payment, a legal threat, an overdue client approval, or a question the knowledge base does not answer.',
    ],
    audience: [
      'The person taking over gets an internal Escalation Card: reason, job title, facts, pending gates, follow-up in CET.',
      'The other side gets one line with the job title and the CET time. No internal reasons, checks or names.',
    ],
    gates: [
      'Routing follows KB 11. The CEO is never the target.',
      'The AI stops replying on that thread until a person hands it back.',
    ],
    links: [
      { label: 'KB 11 — Escalation and handoff', docId: 'kb-11' },
      { label: 'Spec J11', docId: 'spec', hash: 'j11-escalation-and-handoff' },
      { label: 'Acceptance test 65', docId: 'spec', hash: 'test-65' },
    ],
  },
  '13': {
    trigger: [
      'An AM asks on Telegram, in Teams, over MCP or in the panel: match a partner, show a business case, pull weekly numbers, or list pending gates.',
    ],
    audience: [
      'Answers use the same internal cards. Each role sees only its scope.',
      'The CEO can read and cannot approve. Finance does not see other people’s deal books. An AM does not see another brand.',
    ],
    gates: [
      'The copilot prepares drafts and never sends them.',
      'Numbers shown here are sample data. Live numbers are read from the launch database and never invented.',
    ],
    links: [
      { label: 'Spec J12', docId: 'spec', hash: 'j12-internal-copilot-for-ams' },
      { label: 'KB 18 — Role-based access', docId: 'kb-18', hash: 'role-based-access' },
    ],
  },
  '14': {
    trigger: [
      'Any question the knowledge base cannot answer is logged. Once a week the knowledge owner receives a grouped Gaps Card.',
    ],
    audience: [
      'The knowledge owner (Director of Affiliates, or their delegate) sees frequency and the flow that is blocked.',
      'Approving a draft adds it to the knowledge base. Until then the AI says a person will follow up.',
    ],
    gates: [
      'The AI does not guess an answer for an open question.',
      'Gaps stay grouped. One answer is written once and reused.',
    ],
    links: [
      { label: 'Spec J13', docId: 'spec', hash: 'j13-knowledge-gaps' },
      { label: 'KB 16 — Open questions', docId: 'kb-16' },
      { label: 'Acceptance test 27', docId: 'spec', hash: 'test-27' },
    ],
  },
  '15': {
    trigger: [
      'A confirmed brand changes one field, the monthly feedback form is due, or the daily summary is prepared for the team.',
    ],
    audience: [
      'The brand re-confirms only the changed field. Draza re-checks only that field. The rest of the profile is not collected again.',
      'Monthly feedback posts only the Monthly Feedback Summary Card in the brand group.',
      'The Daily Summary Card is internal and lists every open gate.',
    ],
    gates: [
      'Until a change is re-confirmed and re-checked, the last checked value stays in use.',
      '“Not sure yet” remains pending per deal.',
      'The daily summary does not ask Lloyd to clear a gate.',
    ],
    links: [
      { label: 'Spec 5b', docId: 'spec', hash: '5b-client-brands-and-the-internal-team' },
      { label: 'KB 17 — Monthly Brand Feedback', docId: 'kb-17', hash: 'monthly-brand-feedback-form' },
      { label: 'KB 18 — Daily summary', docId: 'kb-18', hash: 'what-the-ai-sends-the-team' },
      { label: 'Acceptance tests 66–68', docId: 'spec', hash: 'test-66' },
    ],
  },
}
