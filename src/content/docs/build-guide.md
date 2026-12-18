# Build guide for the launch

The AI Affiliate Manager launches before Aff-Starter OS. Until the OS is live it runs on DialogBrain, talks to brands and the team on Telegram and in Microsoft Teams, and keeps records in the launch database on AWS. When Aff-Starter OS is live (target: first week of January 2027), records move to it and the agent's data tools point at the OS API. Field mapping for that move is [TBC]. How DialogBrain reaches the AWS database, and how records move, is open decision D26.

Every message is a draft that a person approves. There is no auto-send.

## What is live at launch, and what is not

- Conversation layer: DialogBrain.
- Launch channels for brands and the internal team: Telegram and Microsoft Teams. On Telegram, one group per brand, with affiliate chats kept separate. Teams carries the same conversations. How the Teams tenant is connected in DialogBrain is [TBC].
- System of record until Aff-Starter OS: the launch database on AWS.
- Which Telegram account or bot the AI speaks from is [TBC] (D2). A native Telegram Mini App button needs a bot (D27).
- Whether the Mini App is launched natively or the form is a hosted web form on AWS is [TBC] (D27).
- Whether form submissions, including uploads, reach the agent and the launch database on the right thread is [TBC] (D29).
- Whether a sent Telegram message can be edited in place, and whether a button tap is recognised as a reply matched to a role, is [TBC] (D28).
- Whether scheduled drafts wait for a person and never send on expiry is [TBC] (D30).
- Data retention and where transcripts live is [TBC] (D14).
- KPI targets are [TBC] (D15).
- Follow-up cadence for silent affiliates: the knowledge base proposes one follow-up after 2 business days and one after a week (D20).

## Setup order

The day-by-day plan is in the launch plan. The build order is:

1. Telegram account or bot, one group per brand, and the internal team on Telegram and in Teams. Which Telegram account or bot, whether the internal team uses one group or direct messages, and how the Teams tenant is connected, is [TBC].
2. Load knowledge base files 01 to 19, this guide's open decisions, and the brand profiles once they are confirmed.
3. Create the AWS database and the tables below. Database type in the launch plan is a recommendation only: Amazon RDS for PostgreSQL. The choice is [TBC].
4. Put an API in front of that database and connect it to the agent. Whether DialogBrain uses an HTTP API, MCP, or its own workspace database is [TBC] (D26).
5. Run brand onboarding in each brand group before any deal is put forward.
6. Run the acceptance tests in draft mode. Nothing is sent without a person approving the draft.

## Launch database tables

These are the tables in the launch plan.

| Table | What it holds |
|---|---|
| brands | Profile: currency, markets, Hybrid approval mode, RevShare maximum, monthly affiliate spend limit, flat fee budget, listing fee budget and exposure, licences, assets status, onboarding progress, Telegram group id |
| brand_contacts | Name, Telegram user id, role at the brand |
| affiliates | Company, contact, preferred channel, intake method |
| sources | URL or handle, traffic type, claimed markets, locally licensed answer per market, country page confirmed per market, Ontario (CA-ON) where a locally licensed list applies |
| deals | Type, currency, CPA, RevShare, fee, baseline, expected FTDs, duration, cap, markets, placement, status, pending gates |
| deal_checks | Traffic check, page check, placement check, player value needed, verdict |
| approvals | Draft or deal, approver, decision, text before and after |
| affiliate_intake_submissions | The intake form, including placement and fee details when a fee is asked for |
| brand_feedback | Monthly feedback, changed fields, brand re-confirm, Operations Manager re-check |
| pending_gates | Open or cleared gates per brand, affiliate or deal |
| messages_log | Draft text, sent text, who approved |
| player_values | One row per region or GEO and accepted source type. "Not sure yet" is pending per deal |
| cpa_maximums | One row per region or GEO. Never one global number |
| offer_ranges | One row per region or GEO and deal type. Opening range about 20% below the maximum |
| users | Name, role, Telegram user id |
| roles | Access scope |
| audit_log | Who or the AI, action, before and after |

## Where each flow writes

| Flow | Launch database |
|---|---|
| 1 Brand onboarding | brands, brand_contacts, player_values, cpa_maximums, offer_ranges, pending_gates |
| 2 Affiliate intake | affiliates, sources, affiliate_intake_submissions |
| 3 Warm outreach | messages_log. A reply continues in affiliate_intake_submissions |
| 4 Matching | Reads brands and sources. Does not create a deal |
| 5 Negotiation | messages_log. Terms stay a draft until the AM submits |
| 6 Proposal | deals, deal_checks, messages_log. The business case is internal |
| 7 Pending | deals status, approvals, messages_log |
| 8 Go-live | Reads deals and the real tracking link. messages_log |
| 9 Weekly numbers | Reads performance. Nudge recommendations are not a decision |
| 10 Payments | messages_log. Late pay is an escalation, not a new amount |
| 11 Calls | Notes saved only after the AM approves |
| 12 Escalation | messages_log. Never routed to the CEO |
| 13 Copilot | Reads only. Drafts are not sent |
| 14 Knowledge gaps | Unanswered questions, then the knowledge base when the owner approves |
| 15 Edits and daily summary | brands, brand_feedback, pending_gates. Only the changed field is re-checked |

## Integrations

| System | Role at launch |
|---|---|
| DialogBrain | Inbox, drafts, knowledge, handoff. Write tools off except create_deal_draft and add_note |
| Telegram | Launch channel for affiliates, one group per brand, and the internal team |
| Teams | Launch channel for affiliates, brand conversations, and the internal team, alongside Telegram. How the tenant is connected in DialogBrain is [TBC] |
| Mini App or web form | Brand onboarding, affiliate intake, monthly feedback. Native WebApp button versus a hosted form on AWS is [TBC] (D27) |
| AWS launch database | System of record until Aff-Starter OS. Reached through an HTTP API or MCP, or DialogBrain's workspace database. Which one is [TBC] (D26) |
| Semrush | Real traffic by country for sites. If a lookup cannot be run, the traffic is not checked. Never invent a figure |
| Aff-Starter OS | Not in the launch path. When it is live, it becomes the system of record. Field mapping is [TBC] |

## Switch to Aff-Starter OS

When Aff-Starter OS is live it becomes the system of record. Export brands, affiliates, sources, deals, deal checks, approvals and player values from the AWS database and load them into Aff-Starter OS. Field mapping is [TBC]. Point the agent's data tools from the AWS API to the Aff-Starter OS API. How that switch is done is [TBC] (D26). Keep the AWS database read-only for a period after the switch, then archive it. The length of that period is [TBC]. Telegram and Teams stay the channels unless decided otherwise.

## Open decisions to leave open

D2, D14, D15, D20, D26, D27, D28, D29 and D30 are open. The full list is in the specification, section 18.
