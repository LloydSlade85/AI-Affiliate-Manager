# Launch plan — pre-OS

The AI Affiliate Manager launches before Aff-Starter OS and must be live by 24 Dec 2026. It runs on DialogBrain. Client brands talk to it in one Telegram group per brand and in Microsoft Teams, and the internal team works with it on Telegram and in Teams. Until Aff-Starter OS is live (target: first week of January 2027), it uses a database on AWS, and it connects to Aff-Starter OS when the OS is live.

Items marked [TBC with Denys] are not confirmed in the DialogBrain docs.

## 1. Telegram setup

### Brand groups
- One Telegram group per client brand, named "Aff-Starter x [Brand] (Client)" (see 15 Platform and compliance notes).
- Members: the brand's contacts, the brand's AM, and the AI's Telegram account or bot.
- The AI answers only in the group of the brand the message comes from, and never shares another brand's data.

### Internal team
- One internal Telegram group, named "[Entity] | [Function] (Internal)", or direct messages with the AI. Which one is used: [TBC].
- Team members approve, edit or reject drafts by reply. Whether a Telegram reply can approve a DialogBrain draft: [TBC with Denys].

### Account and permissions
- DialogBrain can connect an ordinary Telegram account ("your existing chats and groups come with it") or a Telegram bot created with BotFather ("The token alone is sufficient — no Telegram user account is needed"). Which one the AI uses: [TBC with Denys].
- "A Telegram BOT cannot add a member or create a group — the Bot API has no method for either. To bring someone in, mint an invite_link and send it to them." If a bot is used, a person creates each group and adds the bot.
- A connected Telegram account can create groups: group.create "Create a new group on a channel: a Telegram group ... owned by the connected account."
- Whether the AI account or bot must be a group admin to see every message in a group: [TBC with Denys].
- Triggers can be limited to groups: incoming_message conditions include "context_types: ["dm","group","channel","livechat"]" and "group_mode: "mentions_only" or "questions"".
- Telegram group topics: not covered in the docs read. [TBC with Denys].

## 1a. Microsoft Teams

Teams is a launch channel together with Telegram. Affiliates, brand conversations, and the internal team use it. The same drafts, cards and approval rules apply. How the Teams tenant is connected in DialogBrain is [TBC].

## 2. Proposed AWS database design

Database type: recommendation only, Amazon RDS for PostgreSQL. Choice and setup: [TBC].

| Table | Main fields |
|---|---|
| brands | brand_id, name, tier, language, currency (preferred: EUR, USD, GBP, USDT, or custom), onboarding method (Mini App / web form or Telegram chat), website pre-fill (fields pre-filled from the brand's website, and whether the brand confirmed or edited each), Hybrid approval mode, RevShare maximum, monthly affiliate spend limit (separate from CPA maximum), flat fee (exposure fee) budget yes/no and amount, listing fee (one-time listing fee) budget yes/no and amount, expected exposure and period for listing fees, accepted markets, excluded markets (GEOs stored with the Tier, Region, Country list; groups stored as groups; written-in GEOs matched to the same list), accepted source types, licences, welcome bonus minimum deposit, payout cycle, brand-specific affiliate rules, comments and notes (open written field), assets status (ready now, later, or received) and assets received yes/no, onboarding progress (current section and question, for resume), pending items, last monthly feedback sent at and completed at, Telegram group id |
| brand_contacts | contact_id, brand_id, name, Telegram user id, role at the brand |
| affiliates | affiliate_id, company, contact name, Telegram handle, preferred channel, status, first contact date, intake method (Mini App / web form or Telegram chat), intake form offered at |
| sources | source_id, affiliate_id, source type, traffic type, URL or handle, claimed markets (Tier, Region, Country list), locally licensed only answer per market, Ontario (CA-ON) separate where a locally licensed list applies, traffic check result and date, country page confirmed per market, pre-check results shown to the affiliate and their Confirm or Edit |
| deals | deal_id, brand_id, affiliate_id, source_id, deal type, currency, CPA, RevShare %, fee, baseline, expected FTDs, duration, cap, markets (Tier, Region, Country list), placement details (flat fee (exposure fee), listing fee (one-time listing fee), and for a listing fee the included site exposure and period, kept separate), status, decided by, decided at, pending gates (brand assets pending, country pages not confirmed, stats missing, brand player value pending per deal) |
| deal_checks | check_id, deal_id, traffic check, page check per market, placement check, player value needed, brand player value (only if the brand gave one), red flags, verdict, reasons, checked at |
| approvals | approval_id, item type (draft message or deal), item id, approver user id, decision (approved, edited, rejected), response method (Deal Proposal Card button or text reply, for brand decisions), text before and after, decided at |
| affiliate_intake_submissions | submission_id, affiliate_id, source_id, DialogBrain thread id, intake method (Mini App / web form or Telegram chat), source URL or handle, source type, traffic type, GEOs (Tier, Region, Country list), locally licensed only answer and markets selected, expected FTDs, track record files or links, contact name, preferred channel, currency of amounts given, placement and fee details (only when a flat, listing or fixed fee is asked for), comments, pre-filled values and the affiliate's Confirm or Edit, status (in progress, submitted), pending items, submitted at |
| brand_feedback | feedback_id, brand_id, month, method (Mini App / web form or Telegram chat), player values per GEO and source type confirmed or edited, limits and budgets confirmed or edited, market changes, comments, changed fields, brand re-confirmed at, Operations Manager re-checked at, status, submitted at |
| pending_gates | gate_id, brand_id, affiliate_id, deal_id, gate type (brand profile not checked by the Operations Manager, brand assets pending, country page not confirmed, stats missing, placement details missing, brand player value pending per deal, changed profile field not re-checked), status (open or cleared), opened at, cleared at |
| messages_log | message_id, Telegram chat id, sender, direction, draft text, sent text, status, approved by, timestamps |
| player_values | brand_id, GEO (region, GEO or split-out country; Tier, Region, Country list value), source type (one row per accepted source type), player value (guided range, exact value, or Not sure yet, saved as pending per deal), currency (the brand's preferred currency), given by, given at (one row per region or GEO and accepted source type) |
| cpa_maximums | brand_id, GEO (region, GEO or split-out country), CPA maximum (guided range, exact value, or No CPA), currency (the brand's preferred currency), given by, given at (one row per region or GEO; never one global number) |
| offer_ranges | brand_id, GEO (region, GEO or split-out country), deal type (RevShare, Hybrid, CPA), offer range, suggested default yes/no (opening about 20% below the maximum, up to the maximum), accepted default or customised, given by, given at (one row per region or GEO and deal type) |
| users | user_id, name, role, Telegram user id, active |
| roles | role, access scope (brands covered, read or approve) |
| audit_log | entry_id, user or AI, action, table and record, before and after, timestamp |

## 2a. Brand onboarding before deals go forward

Each launch brand is onboarded by the AI in its Telegram group and in Teams before the AI puts deals forward for it.

- When onboarding starts in the brand's Telegram group, the AI offers the Telegram Mini App / web form as the recommended primary option, with Telegram chat as the choice for brands that prefer to answer in chat. Either way, answers are saved as they come in.
- The Mini App / web form has a searchable GEO tree with a write-in box, a table of player value (player LTV) by accepted source type and region or GEO with a "Copy row" button, and drag-and-drop asset upload. Whether DialogBrain can launch a Telegram Mini App (WebApp button) natively, or links out to a hosted web form on AWS: [TBC with Denys] (section 7).
- Only the final Brand Profile Summary card, and short follow-up questions for missing or unclear items asked one at a time, are posted in the brand group. In Telegram chat, the AI edits one single onboarding message in place as buttons are tapped, or runs the interactive chat in a direct message or onboarding topic where available.
- Before Step 1, the AI checks the brand's live website (products, licence footer, welcome bonus minimum deposit, restricted countries in the terms and conditions) and pre-fills those fields, so the brand taps Confirm or Edit.
- Currency: Step 1 asks the preferred currency (EUR, USD, GBP, USDT, or custom). Every player value, CPA maximum, monthly affiliate spend limit and fee budget option is shown in that currency.
- In Telegram chat, the AI asks one clear question at a time and never sends a wall of open questions in one message.
- Select options or written input: wherever selectable options make sense (GEOs, player value (player LTV), CPA maximum, RevShare maximum, welcome bonus minimum deposit, payout cycle, products, licences, accepted traffic types, fee budgets), the AI always offers both complete select buttons and a written or custom text option, in Telegram chat and in the Mini App / web form. Every option is its own separate button, never two choices on one button, and every guided numeric question has its full set of ranges plus a written or custom value option.
- Order: basics and accepted markets (currency first), then affiliate rules with accepted traffic types first, then Hybrid approval mode and RevShare maximum, then region cards, then welcome bonus minimum deposit and payout cycle, then monthly affiliate spend limit, offer ranges and fee budgets, then assets, brand-side approvers, and comments and notes. Accepted traffic types come before the region cards, so the AI knows which source types to ask about.
- The AI collects the full brand profile: basics and accepted markets, player economics, deal limits, affiliate rules, assets and brand-side approvers (see 17 Working with client brands).
- GEOs: accepted and excluded markets use the Tier, Region, Country list in 17 Working with client brands (tier, then region, then country, or Worldwide). In the picker, every individual country can be selected or cleared on its own, never lumped together, and each region has Select All and Clear. The brand can also write its accepted or excluded GEOs in directly as text, and can write in custom GEOs or exclusions at any point. Full selections are stored as groups and expanded to individual countries for matching, validation and live page checks.
- Region cards, one pass per region or GEO: each region card collects the player value (player LTV) for each accepted source type and the CPA maximum together, so the brand never goes through all regions twice. Player value is always asked for each accepted source type directly. On later region cards and split-out countries, the shortcuts are separate buttons: "Copy {previous region}", "Copy {previous region} & edit" (change only the 1 or 2 source types or the CPA maximum that differ, then Done), "Apply to all remaining regions", "Enter fresh", and "Split by individual country".
- Player economics: player value (player LTV) per accepted GEO and per accepted source type (for example SEO, streamer or PPC in each accepted market), not only one overall average, with the welcome bonus minimum deposit and payout cycle. For each source type in each region or GEO, the guided picker is: Under {currency} 100, {currency} 100-200, {currency} 200-350, {currency} 350-500, {currency} 500-750, {currency} 750-1,000, {currency} 1,000+, Not sure yet, or a written exact value.
- Deal limits: RevShare maximum is picked from 25%, 30%, 35%, 40%, 45%, 50%, 55% or 60%, or a written custom value. CPA maximum is asked per region or GEO by default, never as one global number, with the guided picker: No CPA, Up to {currency} 50, {currency} 50-100, {currency} 100-150, {currency} 150-200, {currency} 200-250, {currency} 250-350, {currency} 350+, or a written exact value. Offer ranges are per region or GEO by default, per deal type (RevShare, Hybrid, CPA). Once the RevShare maximum and the per-GEO CPA maximums are set, the AI suggests opening ranges about 20% below the maximum, negotiable up to the maximum, and the brand taps "Accept default" or "Customise". CPA maximum and monthly affiliate spend limit are asked as separate fields, never bundled together. The AI asks separately whether the brand has a budget for flat fees (exposure fees) and for listing fees (one-time listing fees), and the budget or limit for each. For listing fees, it also asks what exposure on the site the brand expects to be included, and for what period.
- Comments and notes: the brand profile has an open written comments and notes field, in the Telegram group and in the Mini App / web form, for any extra context, nuance or special instructions in the brand's own words. It is optional.
- Affiliate rules: standard exclusions (no brand-bidding PPC, no incentivised, fraud, spam or bot traffic, no misleading bonus or RTP claims) apply by default, so onboarding only asks for brand-specific rules.
- The brand confirms the profile, then the Operations Manager (Draza) checks it.
- Until the full profile is confirmed by the brand and checked by the Operations Manager, the AI puts forward no deals for that brand.
- Profiles and onboarding answers are kept in the launch database until Aff-Starter OS is live, then Aff-Starter OS.
- Onboarding UX: the Mini App / web form as the primary path, pre-fill from the brand's website, currency chosen in Step 1, one question at a time with a progress line, Back and Skip for now, resume with "Continue where we left off", one region card per region or GEO with copy, copy and edit, apply, enter fresh and split shortcuts, echo and confirm for written GEOs, follow-up only on missing or unclear form items, "Not sure yet" on player value saved as pending per deal, suggested offer ranges with Accept default or Customise, an immediate prompt for the asset link or upload when the brand says the assets are ready, assets pending kept gated until received, a phone-readable confirmation summary, separate buttons for every option, and re-confirmation and re-check of only the changed field after confirmation (see 17 Working with client brands).

Data for this: the brands table holds the profile sections, player values per region or GEO and source type are in player_values, CPA maximums per region or GEO in cpa_maximums, and offer ranges per region or GEO and deal type in offer_ranges. The brands table also holds the collection method the brand picked, whether the brand has confirmed the profile and when, and whether the Operations Manager has checked it and when.

## 3. How DialogBrain connects to the database
- DialogBrain gives each workspace its own database: db.create "Provision this workspace's own database (one per workspace)." The docs do not say where that database is hosted, or that it can be an external database on AWS. [TBC with Denys]
- The workspace database can be read and written by the agent: db.query "Read from this workspace's own database", db.execute "Run SQL (CREATE TABLE / INSERT / UPDATE / DELETE / ALTER) against this workspace's own database."
- DialogBrain's platform page says: "Connect your own MCP server or any HTTP/OpenAPI spec to a single agent — Notion, GitHub, your internal CRM, anything."
- An HTTP API can be added as tools: integrations.add_endpoints "Add one or more API endpoints to an HTTP-API integration as callable tools", with auth "{type:'bearer', token:'...'} or {type:'api_key', token:'...', header_name:'X-API-Key'}".
- Proposed connection: a small API on AWS in front of the AWS database, connected to the agent as an HTTP-API integration or MCP server. Whether this works for reading and writing deal records: [TBC with Denys].
- Alternative: use the DialogBrain workspace database until Aff-Starter OS is live. [TBC with Denys]
- Outgoing events: "DialogBrain sends HTTP POST requests to your webhook URL when events occur." Events include message.received, draft.created and handoff.requested. "Every delivery includes an X-DialogBrain-Signature header signed with your subscription's secret."

## 4. Security basics
- Access: each team member has their own login; role-based access as in 18 Working with the internal team. How role-based access is enforced for replies in Telegram: [TBC with Denys].
- The AWS database is not open to the internet; only the API and named administrators connect. Database credentials and API keys are stored as secrets, never in chat or documents.
- Only workspace owners or admins manage DialogBrain webhooks: "Only a workspace owner or admin can create, list, change, delete or read the deliveries of webhooks".
- Audit log: every draft, approval, edit, rejection, deal decision and data change is logged with who and when. DialogBrain keeps agent traces: agents.traces_list and agents.trace_get.
- Backups of the AWS database run daily, with a tested restore.
- Brand groups contain only that brand's people.

## 5. Switch to Aff-Starter OS
- When Aff-Starter OS is live (target: first week of January 2027), it becomes the system of record.
- Export brands, affiliates, sources, deals, deal checks, approvals and player values from the AWS database and load them into Aff-Starter OS. Field mapping: [TBC].
- Point the AI's data tools from the AWS API to the Aff-Starter OS API. [TBC with Denys]
- Keep the AWS database read-only for a period after the switch, then archive it. Length of that period: [TBC].
- Telegram and Teams stay the channels for brands and the team unless decided otherwise.

## 6. Timeline to live on 24 Dec 2026
| Date | Work | Owner |
|---|---|---|
| Fri 18 Dec | Confirm Telegram setup (account or bot, groups), the Teams connection (how the tenant is connected is [TBC]), database connection options and reply-based approvals with Denys. Confirm launch brands and brand contacts | DialogBrain setup (Denys), Director of Affiliates |
| Sat 19 Dec | Create the Telegram account or bot and connect it to DialogBrain. Connect Teams for the same conversations. How the tenant is connected is [TBC]. Create the internal group. Load knowledge base files 01-19 | DialogBrain setup (Denys) |
| Sun 20 Dec | Create the AWS database and tables. Build the API in front of it, or set up the chosen alternative. Set access and backups | Database and AWS setup |
| Mon 21 Dec | Connect the database to the agent. Create the launch brands, ready for onboarding in their Telegram groups and in Teams (section 2a) | DialogBrain setup (Denys), Operations Manager |
| Tue 22 Dec | Create one Telegram group per launch brand and add the AI. Start onboarding each launch brand in its Telegram group and in Teams (section 2a). Test draft approval by reply with the team | Operations Manager, brand AMs |
| Wed 23 Dec | Full test: affiliate qualification, deal check and verdict, proposal to the brand group framed as players needed at value needed, approval, daily summary, escalation. Fix issues | Brand AMs, Team Leads, DialogBrain setup (Denys) |
| Thu 24 Dec | Go live. Daily summary starts. Monitor drafts and approvals | Director of Affiliates, brand AMs |

## 7. Needed from Denys
- Whether the AI uses an ordinary Telegram account or a Telegram bot, and whether it must be a group admin to read all group messages.
- How the Microsoft Teams tenant is connected in DialogBrain. [TBC]
- Whether Telegram group topics are supported.
- Whether a team member can approve, edit or reject a draft by replying in Telegram.
- Whether the DialogBrain workspace database can be an external database on AWS, or whether the AWS database should be reached through an HTTP API or MCP server.
- How role-based access can be enforced for team members on Telegram.
- How scheduled runs work for the daily summary (schedule triggers support "daily" with a time and timezone).
- How the agent later switches its data tools to Aff-Starter OS.
- Whether DialogBrain supports launching a Telegram Mini App (WebApp button) natively for brand onboarding, the Affiliate Intake Form and the monthly Brand Feedback Form, or links out to a hosted web form on AWS. Native Mini App buttons need a Telegram bot rather than a Telegram account. [TBC with Denys]
- Whether DialogBrain can edit a sent Telegram message in place, attach inline buttons to drafts, and recognise a button tap (for example Approve, Request changes or Decline on a Deal Proposal Card) as a reply matched to the person's role. [TBC with Denys]
- Whether Mini App or web form submissions, including uploads, reach the agent and the launch database linked to the right thread and contact, from affiliate chats as well as brand groups. [TBC with Denys]
- Whether scheduled drafts (weekly numbers, outreach batches, monthly brand feedback) can be created as drafts that wait for a person and never send on expiry. [TBC with Denys]

## 8. Needed from Lloyd
- Which brands are live at launch, and who their brand contacts are.
- Whether the internal team uses one group or direct messages.
- Who owns the Telegram account or bot, and who creates the brand groups.
- Who sets up and administers the AWS database.
- Questions on cost, to be answered by Lloyd before any cost is planned: the cost of the DialogBrain plan, the cost of the AWS database and API, and any Telegram or other service costs.
