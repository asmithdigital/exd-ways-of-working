import { useState, useEffect, useRef, Fragment } from "react";
import './App.css';

const T = { navy: "#0c1c38", teal: "#0a6b54", bg: "#f8f7f4", white: "#fff", border: "#e2dfd8", text: "#1a1a1a", muted: "#4a4a4a", light: "#6b7280", amber: "#92400e", amberBg: "#fef9ec", infoBg: "#eef7f4", navyBg: "#eef0f4", futureBg: "#f5f3ff", futureBc: "#8b5cf6", yellow: "#FFE600" };
const ff = "'DM Sans',system-ui,sans-serif";

const ROLES = {
  uxd: { l: "UX Designer", bg: "#ede9fe", c: "#5b21b6" },
  content: { l: "Content", bg: "#fce7f3", c: "#be185d" },
  service: { l: "Service Design", bg: "#d1fae5", c: "#065f46" },
  ba: { l: "BA", bg: "#fef3c7", c: "#92400e" },
  product: { l: "Product", bg: "#fee2e2", c: "#991b1b" },
  uxmgr: { l: "UX Manager", bg: "#dbeafe", c: "#1e40af" },
  srmgr: { l: "Senior Manager EXD", bg: "#f3f4f6", c: "#374151" },
  all: { l: "Everyone", bg: "#e0e7ff", c: "#3730a3" },
};

const Tags = ({ rs }) => (
  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
    {rs.map(r => <span key={r} style={{ fontFamily: ff, fontSize: 11.5, fontWeight: 600, padding: "3px 10px", borderRadius: 100, background: ROLES[r]?.bg, color: ROLES[r]?.c }}>{ROLES[r]?.l}</span>)}
  </div>
);

const H2 = ({ children }) => <h2 style={{ fontFamily: ff, fontSize: 28, fontWeight: 700, color: T.navy, lineHeight: 1.2, marginBottom: 16, marginTop: 0 }}>{children}</h2>;
const H3 = ({ children, mt }) => <h3 style={{ fontFamily: ff, fontSize: 18, fontWeight: 600, color: T.navy, marginTop: mt ?? 28, marginBottom: 10 }}>{children}</h3>;
const Label = ({ children }) => <div style={{ fontFamily: ff, fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: T.teal, marginTop: 32, marginBottom: 12, paddingTop: 18, borderTop: `1px solid ${T.border}` }}>{children}</div>;
const P = ({ children, s }) => <p style={{ fontFamily: ff, marginBottom: 14, lineHeight: 1.7, fontSize: 16, color: T.text, ...s }}>{children}</p>;
const Bul = ({ items }) => (
  <ul style={{ margin: "10px 0 16px", paddingLeft: 0, listStyle: "none" }}>
    {items.map((x, i) => <li key={i} style={{ fontFamily: ff, position: "relative", paddingLeft: 18, marginBottom: 9, lineHeight: 1.65, fontSize: 15, color: T.text }}>
      <span style={{ position: "absolute", left: 0, top: 9, width: 6, height: 6, borderRadius: "50%", background: T.teal, opacity: .45 }} />{x}
    </li>)}
  </ul>
);

const Box = ({ type, label, children }) => {
  const s = { amber: { bg: T.amberBg, bc: "#e8c547", lc: T.amber }, info: { bg: T.infoBg, bc: T.teal, lc: T.teal }, navy: { bg: T.navyBg, bc: T.navy, lc: T.navy }, future: { bg: T.futureBg, bc: T.futureBc, lc: "#7c3aed" } }[type] || { bg: T.infoBg, bc: T.teal, lc: T.teal };
  return <div style={{ background: s.bg, borderLeft: `3px solid ${s.bc}`, borderRadius: "0 8px 8px 0", padding: "14px 18px", margin: "18px 0", fontSize: 15, lineHeight: 1.6, fontFamily: ff }}>
    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: s.lc, marginBottom: 5 }}>{label}</div>
    {children}
  </div>;
};

const Prompt = ({ text }) => <div style={{ background: "#1a1f2e", color: "#e0e4ec", padding: "14px 18px", borderRadius: 8, fontSize: 13.5, lineHeight: 1.6, fontFamily: "monospace", margin: "14px 0 18px", whiteSpace: "pre-wrap", overflowX: "auto" }}>{text}</div>;

const Step = ({ n, title, desc, onClick }) => (
  <div className={onClick ? "step-item" : ""} onClick={onClick} style={{ display: "flex", gap: 12, marginBottom: 14, padding: onClick ? "10px 12px" : "0", borderRadius: 8, border: onClick ? `1px solid ${T.border}` : "none", background: "#fff", transition: "background .15s" }}>
    <div style={{ width: 28, height: 28, borderRadius: "50%", background: T.teal, color: "#fff", fontFamily: ff, fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>{n}</div>
    <div>
      <div style={{ fontFamily: ff, fontSize: 15, fontWeight: 600, color: T.navy, marginBottom: 2 }}>{title}{onClick && <span style={{ color: T.teal, fontSize: 12, marginLeft: 8 }}>View details →</span>}</div>
      {desc && <P s={{ fontSize: 14, color: T.muted, marginBottom: 0 }}>{desc}</P>}
    </div>
  </div>
);

const WhoWhat = ({ rows }) => (
  <table style={{ width: "100%", borderCollapse: "collapse", margin: "14px 0 20px", fontFamily: ff, fontSize: 14 }}>
    <thead>
      <tr style={{ borderBottom: `2px solid ${T.border}` }}>
        <th style={{ textAlign: "left", padding: "8px 12px 8px 0", color: T.navy, fontWeight: 600 }}>Who</th>
        <th style={{ textAlign: "left", padding: "8px 0", color: T.navy, fontWeight: 600 }}>What they do</th>
      </tr>
    </thead>
    <tbody>
      {rows.map(([who, what], i) => (
        <tr key={i} style={{ borderBottom: `1px solid ${T.border}` }}>
          <td style={{ padding: "8px 12px 8px 0", color: T.muted, verticalAlign: "top", whiteSpace: "nowrap", fontWeight: 500 }}>{who}</td>
          <td style={{ padding: "8px 0", color: T.text, lineHeight: 1.6 }}>{what}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

function Drawer({ step, onClose }) {
  if (!step) return null;
  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div style={{ position: "fixed", top: 0, right: 0, width: "min(900px, 92vw)", height: "100vh", background: "#fff", boxShadow: "-4px 0 32px rgba(0,0,0,.14)", zIndex: 201, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        <div style={{ background: T.navy, padding: "22px 28px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexShrink: 0 }}>
          <div>
            <div style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "#5ce0b8", marginBottom: 6 }}>Step detail</div>
            <h2 style={{ fontFamily: ff, fontSize: 22, fontWeight: 700, color: "#fff", margin: 0, lineHeight: 1.2 }}>{step.title}</h2>
          </div>
          <button className="close-btn" onClick={onClose} style={{ background: "rgba(255,255,255,.08)", border: "none", color: "#fff", width: 34, height: 34, borderRadius: "50%", cursor: "pointer", fontFamily: ff, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginLeft: 16, transition: "background .15s" }}>×</button>
        </div>
        <div style={{ padding: "28px 32px", flex: 1 }}>
          {step.roles && <Tags rs={step.roles} />}
          <P>{step.desc}</P>
          {step.inputs && <><H3 mt={20}>Inputs</H3><Bul items={step.inputs} /></>}
          {step.outputs && <><H3 mt={16}>Outputs</H3><Bul items={step.outputs} /></>}
          {step.steps && <><H3 mt={16}>All steps in this stage</H3>{step.steps.map((s, i) => <Step key={i} n={i + 1} title={s.title} desc={s.desc} />)}</>}
          {step.template && <><Label>Template</Label><pre style={{ fontFamily: "monospace", fontSize: 13, background: "#f5f5f0", padding: "12px 16px", borderRadius: 6, whiteSpace: "pre-wrap", color: T.text, lineHeight: 1.6 }}>{step.template}</pre></>}
          {step.tips && <><Label>Tips</Label><Bul items={step.tips} /></>}
          {step.prompt && <><Label>Claude prompt</Label><Prompt text={step.prompt} /></>}
        </div>
      </div>
    </>
  );
}

// ── DATA ──────────────────────────────────────────────────────────────────────

const OPS_TABS = [
  { id: "intake", l: "Intake & Prioritisation" },
  { id: "selfserve", l: "Self-serve" },
  { id: "discovery", l: "Discovery" },
  { id: "delivery", l: "Delivery" },
  { id: "qa", l: "QA" },
  { id: "decisionlog", l: "Decision Log" },
  { id: "dualtrack", l: "Dual-track" },
];

const INTAKE_STAGES = [
  {
    id: "receive", label: "Receive request", short: "Receive request",
    desc: "Work arrives from squad ceremonies, manager channels, PM/PO requests, and cross-functional requests. Every piece of work needs a clear entry point so nothing gets lost or actioned without visibility.",
    roles: ["uxd", "content", "service", "uxmgr"],
    whoWhat: [
      ["UX Designer", "Attends squad ceremonies, monitors team channels, surfaces requests from conversations"],
      ["UX Manager", "Receives manager-to-manager requests, cross-team escalations"],
      ["Content", "Flags copy-only requests that come through separate channels"],
      ["Service Design", "Receives cross-channel or strategic requests"],
    ],
    steps: [
      { title: "Monitor entry points", desc: "Squad ceremonies (standups, planning, retros), Slack channels (#exd-studio, squad channels), direct PM/PO messages, manager-to-manager requests." },
      { title: "Capture immediately", desc: "Don't action or estimate. Just capture. Add to the backlog that same day so nothing sits in someone's head or inbox." },
      { title: "Acknowledge receipt", desc: "Reply to the requester confirming it has been captured and when they can expect routing. Sets expectations early." },
    ],
    tips: ["Don't promise timelines at intake — that happens at governance", "If a request is urgent, escalate to UX Manager immediately rather than waiting for the next governance meeting", "Cross-functional requests often arrive informally — formalise them by logging even if it feels minor"],
  },
  {
    id: "log", label: "Log + classify", short: "Log + classify",
    desc: "Every request is logged as a backlog item with enough information to make a routing decision. Consistent classification makes governance meetings faster and ensures nothing gets lost between intake and action.",
    roles: ["uxd", "uxmgr"],
    whoWhat: [
      ["UX Designer", "Logs the request with type, requester, urgency, and initial notes"],
      ["UX Manager", "Reviews log weekly, validates classifications, flags conflicts"],
    ],
    steps: [
      { title: "Log in Jira backlog", desc: "Create a backlog item using the standard template. Include: request title, type (discovery/delivery/self-serve/BAU), requester name and squad, urgency, date received." },
      { title: "Classify the type", desc: "Discovery: new research needed before designing. Delivery: requirements clear, design can start. Self-serve: team can do it with guidance. BAU: operational work." },
      { title: "Add context notes", desc: "What problem is being solved? What is the deadline pressure? Is there existing research? This saves time at filter gate." },
    ],
    template: `BACKLOG ITEM TEMPLATE
──────────────────────────────────────────
Title: [Brief description of request]
Type: Discovery / Delivery / Self-serve / BAU
Requester: [Name] — [Squad/Team]
Urgency: High / Medium / Low
Date received: [DD/MM/YYYY]
Date logged: [DD/MM/YYYY]
Logged by: [Designer name]

Context notes:
- What problem is being solved?
- Any existing research or prior work?
- Deadline pressure?
- Initial pathway thinking?

Status: Backlog → Filter gate pending`,
    tips: ["Use consistent classification — if in doubt between Discovery and Delivery, mark Discovery. It is easier to downgrade than upgrade.", "Log everything, even if it seems minor. Visibility is the point.", "BAU requests still need a log entry — they are often where scope creep hides."],
  },
  {
    id: "filter", label: "Filter gate", short: "Filter gate",
    desc: "Three questions determine whether a request goes straight to design or needs discovery first. This is Decision Log #1 — the decision and rationale are documented regardless of the outcome. The filter gate creates a defensible record and makes trade-offs visible to everyone involved.",
    roles: ["uxd", "uxmgr", "product"],
    whoWhat: [
      ["UX Designer", "Applies the three questions, documents the decision"],
      ["UX Manager", "Reviews escalated decisions, co-signs on skip-discovery calls"],
      ["Product", "Provides business context, urgency, and risk tolerance"],
    ],
    steps: [
      { title: "Question 1: Does this need studio time?", desc: "Could the team do it with guidance using existing patterns and design system components? If yes — route to Self-serve. If no — continue." },
      { title: "Question 2: Has discovery been done?", desc: "Is there existing research, validated user needs, or prior delivery that establishes the problem clearly? If yes — route to Delivery. If no — continue." },
      { title: "Question 3: Are we proceeding without discovery?", desc: "If skipping discovery, document who made that decision, the trade-offs accepted, and what will be used as a proxy for user insight. This is Decision Log #1." },
      { title: "Document and route", desc: "Record the outcome in the backlog item and link to the decision log entry. Route to the appropriate pathway." },
    ],
    template: `DECISION LOG #1 — FILTER GATE
──────────────────────────────────────────
Request: [Title from backlog]
Date: [DD/MM/YYYY]
Decision makers: [Names and roles]

Filter gate outcome:
☐ Routed to Self-serve
☐ Routed to Discovery
☐ Routed to Delivery (discovery skipped)
☐ Routed to BAU

If discovery skipped:
Why was discovery skipped?
[Reason — e.g. prior research covers this, deadline constraint, low-risk change]

Who made the decision to skip?
[Name, role, and authority level]

Trade-offs accepted:
[What are we accepting by not doing discovery?]

Proxy for user insight:
[What will inform design decisions instead? Analytics, prior research, stakeholder input?]

Signed: [UX Manager or Senior Manager EXD]`,
    tips: ["Never skip the log entry even when routing to Self-serve — it is a decision too", "If there is pressure to skip discovery on something significant, escalate to UX Manager before logging. Do not absorb that pressure silently.", "The filter gate is for the team's clarity, not as a barrier. Most things will be clear quickly."],
    boxes: [{ type: "info", label: "Why the filter gate matters", text: "Without a filter gate, design work starts without a shared understanding of what problem is being solved or whether the problem is real. The gate is not about saying no — it is about making sure everyone has the same answer to 'why are we doing this?'" }],
  },
  {
    id: "route", label: "Route to pathway", short: "Route to pathway",
    desc: "Every logged item is assigned to a pathway within one week of being received. Routing decisions are visible to the team so capacity planning is possible and conflicts surface early.",
    roles: ["uxd", "uxmgr"],
    whoWhat: [
      ["UX Designer", "Proposes routing based on filter gate outcome"],
      ["UX Manager", "Confirms routing, flags capacity conflicts, escalates when needed"],
    ],
    steps: [
      { title: "Assign pathway", desc: "Discovery, Delivery, Self-serve, or BAU. Update the backlog item status." },
      { title: "Assign owner", desc: "Who is the lead designer for this item? Content and Service Design involvement noted at this point." },
      { title: "Estimate size", desc: "T-shirt size only: S / M / L / XL. Detailed estimation happens at planning, not intake." },
      { title: "Update backlog visibility", desc: "Ensure the item is visible in the shared backlog view before the next governance meeting." },
    ],
    tips: ["Routing happens within one week — if it is sitting unrouted longer, escalate", "Note content and service design dependencies at routing so they are not surprised at planning"],
  },
  {
    id: "governance", label: "Monthly governance", short: "Monthly governance",
    desc: "A cross-functional meeting reviewing the backlog for conflicts, capacity, and priorities. EXD has equal voice. This is where competing priorities are resolved before they become delivery problems.",
    roles: ["uxmgr", "srmgr", "product"],
    whoWhat: [
      ["UX Manager", "Facilitates, presents backlog state, flags capacity constraints"],
      ["Senior Manager EXD", "Resolves escalated conflicts, makes priority calls"],
      ["Product", "Represents squad priorities and deadlines"],
    ],
    steps: [
      { title: "Prepare backlog view", desc: "UX Manager prepares a view of all items in backlog, in-flight work, and completed items from the past month. Capacity overview included." },
      { title: "Review conflicts", desc: "Where do multiple squads need the same designer? Where does EXD work compete with studio-level work? Surface and resolve." },
      { title: "Agree priorities", desc: "EXD has equal voice in prioritisation decisions. Agreement is documented in the governance notes and reflected in the backlog." },
      { title: "Actions and owners", desc: "Any items requiring escalation, re-routing, or additional resource are actioned with an owner and a date before the meeting ends." },
    ],
    tips: ["Monthly governance is not optional — it is where EXD capacity is protected", "If a conflict cannot be resolved at this level, escalate to Senior Manager EXD before the meeting ends", "Governance notes are shared with all attendees"],
  },
];

const SELFSERVE_STAGES = [
  {
    id: "checkds", label: "Check design system", short: "Check design system",
    desc: "The first check: does a component already exist in the Figma library that covers this request? If yes, the team can use it directly without designer involvement in creation.",
    roles: ["uxd"],
    whoWhat: [["UX Designer", "Checks Figma library, shares Dev mode link, advises on variants and configuration"]],
    steps: [
      { title: "Open Figma library", desc: "Check the RAADS design system Figma file. Search for the component type requested." },
      { title: "Check variants", desc: "Does the component have the variant needed — size, state, colour, content type?" },
      { title: "Share Dev mode link", desc: "If it fits, share the specific component's Dev mode link with the engineering team. Include notes on which variant to use." },
    ],
    tips: ["Dev mode link is more useful than a screenshot — engineers get the actual values", "If the component exists but the requested use is non-standard, flag it rather than letting an incorrect use ship"],
  },
  {
    id: "checkpatterns", label: "Check product patterns", short: "Check product patterns",
    desc: "Has this layout or interaction been designed before? Product Figma files contain templates and patterns that can be reused or adapted without starting from scratch.",
    roles: ["uxd", "content"],
    whoWhat: [
      ["UX Designer", "Searches product Figma files for existing templates"],
      ["Content", "Checks whether copy patterns exist for this content type"],
    ],
    steps: [
      { title: "Search product files", desc: "Check the relevant product Figma files (Quote to Buy, My Account, etc.) for screens or layouts that match the request." },
      { title: "Identify reusable patterns", desc: "Note the frame and page. Share the link with a description of how to adapt it." },
      { title: "Document the pattern use", desc: "Add a comment in the Figma file noting that this pattern has been reused, and by whom, to help future auditing." },
    ],
    tips: ["Patterns are starting points, not constraints — teams can adapt them within design system guardrails"],
  },
  {
    id: "guide", label: "Guide the team", short: "Guide the team",
    desc: "A designer's time is better spent guiding than doing, when the work can be done with existing patterns. Content works on copy, engineers configure components, designers review the output.",
    roles: ["uxd", "content"],
    whoWhat: [
      ["UX Designer", "Explains how to use the pattern, reviews the output"],
      ["Content", "Writes or adapts copy within the pattern, reviews for tone and accuracy"],
      ["BA", "Validates data requirements against the pattern"],
    ],
    steps: [
      { title: "Explain the pattern", desc: "Provide the Figma link, explain which variant to use, note any constraints or gotchas." },
      { title: "Content works on copy", desc: "Content designer writes or reviews the copy for the self-serve implementation, ensuring it fits the component's content model." },
      { title: "Designer reviews output", desc: "Before the work goes to QA, the designer reviews the implementation against the pattern. A light review — 30 minutes, not a full design pass." },
    ],
    boxes: [{ type: "info", label: "Guiding is faster than doing", text: "Spending 30 minutes explaining a pattern to a team saves 2–3 days of design time. The goal is to build team capability, not dependency on the designer for every change." }],
    tips: ["Be specific when guiding — 'use the card component with the action variant' beats 'use a card'", "If the team gets stuck, a quick 15-minute call is faster than a Slack thread"],
  },
  {
    id: "notself", label: "Not self-serve?", short: "Not self-serve?",
    desc: "If the component does not exist, the request needs new design thinking, or the team cannot proceed without designer involvement — route back to the filter gate.",
    roles: ["uxd", "uxmgr"],
    whoWhat: [
      ["UX Designer", "Identifies that self-serve is not viable, documents why, re-routes"],
      ["UX Manager", "Confirms the decision to re-route, adjusts capacity planning"],
    ],
    steps: [
      { title: "Document why self-serve is not possible", desc: "Component does not exist, variant needed does not exist, the request requires new design thinking, or reuse would result in a poor user experience." },
      { title: "Route back to filter gate", desc: "Update the backlog item and send it back through the filter gate process for proper routing to Discovery or Delivery." },
    ],
    tips: ["'Not self-serve' is not a failure — it is a signal that the design system has a gap to fill", "Document the gap so it can be prioritised for design system work"],
  },
  {
    id: "qareview", label: "QA review", short: "QA review",
    desc: "Everything that ships gets QA regardless of pathway. Self-serve work is no exception.",
    roles: ["uxd", "content"],
    whoWhat: [
      ["UX Designer", "Reviews implementation against design system and pattern used"],
      ["Content", "Checks all copy against approved content"],
    ],
    steps: [
      { title: "Check against design system", desc: "Does the implementation match the component specification in Figma? Token values, spacing, states." },
      { title: "Check content", desc: "Is all copy aligned with approved content and brand guidelines?" },
      { title: "Sign off or iterate", desc: "If issues are found, document them and agree a fix before shipping. If clean, sign off." },
    ],
  },
];

const DISCOVERY_STAGES = [
  {
    id: "kickoff", label: "Kick-off", short: "Kick-off",
    desc: "Align the team on what is being researched, why, and how. A well-run kick-off prevents scope creep and ensures everyone is working towards the same research questions.",
    roles: ["uxd", "service", "content", "ba", "product"],
    whoWhat: [
      ["UX Designer", "Facilitates, defines research questions, plans methods"],
      ["Service Design", "Contributes cross-channel context, flags related journeys"],
      ["Content", "Notes any copy or messaging questions to include"],
      ["BA", "Surfaces data requirements and business constraints"],
      ["Product", "Provides business context and priority framing"],
    ],
    steps: [
      { title: "Define the research questions", desc: "What do we need to know? Not what we want to validate — honest, open questions that could be answered in multiple ways." },
      { title: "Agree scope", desc: "What is in and what is out. Which user segments. Which touchpoints. Time and resource constraints." },
      { title: "Plan the methods", desc: "Interviews, surveys, analytics review, diary studies — choose what fits the question and the timeline." },
      { title: "Identify participants", desc: "Who do we need to talk to? Work with Askable or internal recruitment to define screening criteria." },
      { title: "Assign roles", desc: "Who facilitates? Who observes? Who synthesises? Who briefs stakeholders?" },
    ],
    tips: ["Research questions should be answerable — 'How do users feel about X' is answerable; 'Should we build X' is not", "Agree upfront on what would change the direction of the project. This prevents selective hearing of results."],
  },
  {
    id: "research", label: "Research + synthesis", short: "Research + synthesis",
    desc: "Running sessions collaboratively and synthesising findings together creates richer insights than one person doing everything. UX facilitates, Service Design and Content observe independently, then the team synthesises together.",
    roles: ["uxd", "service", "content", "ba"],
    whoWhat: [
      ["UX Designer", "Facilitates sessions, leads synthesis"],
      ["Service Design", "Observes independently, notes cross-channel patterns"],
      ["Content", "Observes language use, notes copy pain points"],
      ["BA", "Notes data and system-related observations"],
    ],
    steps: [
      { title: "Plan sessions", desc: "Define session structure, questions, and tasks. Brief all observers on their role: listen, do not lead." },
      { title: "Recruit participants", desc: "Use Askable for external recruitment. Aim for 5–9 participants per research round." },
      { title: "Run sessions — UX facilitates, others observe", desc: "UX runs the session. Service Design and Content take independent notes without conferring. This prevents anchoring — each observer notices different things." },
      { title: "Collate everything raw", desc: "Collect all notes, recordings, and observations in one place before any synthesis. Do not discard anything." },
      { title: "Synthesise with Claude", desc: "Paste all raw notes into Claude with the synthesis prompt. Review the output critically — Claude identifies patterns, but the team validates them." },
      { title: "Review and iterate", desc: "Team reviews Claude's synthesis together. Correct mischaracterisations, add nuance, flag things Claude missed." },
    ],
    prompt: `Here are raw notes from [N] user research sessions about [topic]:

[PASTE ALL RAW NOTES HERE]

Please synthesise these into:
1. Key themes (3–5 major patterns across participants)
2. Supporting evidence for each theme (direct quotes and observations)
3. Outliers or contradictions worth noting
4. Severity assessment for each theme: how frequently mentioned, how much impact on the user experience
5. Gaps: what questions were not answered by this research?

Do not interpret or recommend solutions yet. Stick to what participants said and did.`,
    tips: ["Independent observation before group synthesis is essential — it prevents the loudest voice shaping the findings", "Claude's synthesis is a starting point, not the output. The team must review and validate.", "If findings are surprising, that is good. Do not sand them down to what stakeholders want to hear."],
  },
  {
    id: "prototype", label: "Prototype", short: "Prototype",
    desc: "Prototypes are built collaboratively — UX leads the design, content writes for the prototype, and the team reviews before testing. Claude can accelerate prototype creation significantly when given clear context.",
    roles: ["uxd", "content"],
    whoWhat: [
      ["UX Designer", "Leads prototype design, writes the prompt, iterates in Figma"],
      ["Content", "Writes copy for the prototype, ensures language is testable"],
    ],
    steps: [
      { title: "Identify the flow to test", desc: "What is the specific task or journey participants will walk through? Be precise — a vague prototype produces vague feedback." },
      { title: "Write the prompt — describe scenario, not UI", desc: "Tell Claude what the user is trying to do, not what buttons to put where. Let the design emerge from the scenario." },
      { title: "Iterate the prototype", desc: "Review Claude's output and iterate. Content refines copy at this stage." },
      { title: "Push to Figma", desc: "Use html.to.design or build directly in Figma. Content reviews copy in context." },
      { title: "Write the test script", desc: "Define 3–5 tasks that participants will attempt. Tie each task to a specific research question." },
    ],
    prompt: `Build an interactive HTML prototype for user testing.

Scenario: [Describe what the user is trying to do — e.g. 'A customer who has received a renewal notice wants to update their excess and see the new price before deciding to renew']

Product: [Product name]
User type: [Who is this person?]
Starting point: [Where does the scenario start?]
End point: [What counts as task completion?]
Key decision moments: [What choices will the user need to make?]

Design constraints:
- Match the visual style of [existing product / design system name]
- Mobile-first, 375px wide
- Make all interactive elements functional
- Pre-fill with realistic test data

Do not design for a specific outcome. The user should be able to succeed or fail naturally.`,
    tips: ["Test the prototype yourself before sessions — you will always find something to fix", "Content in prototypes should be realistic — lorem ipsum prevents content feedback"],
  },
  {
    id: "usertesting", label: "User testing", short: "User testing",
    desc: "Moderated usability testing with 5–9 participants. The goal is to learn, not to confirm. Observers debrief independently before discussing collectively to prevent anchoring.",
    roles: ["uxd", "service", "content"],
    whoWhat: [
      ["UX Designer", "Facilitates sessions, leads debrief"],
      ["Service Design", "Observes independently, notes cross-channel implications"],
      ["Content", "Observes language comprehension and copy clarity"],
    ],
    steps: [
      { title: "Run 5–9 sessions", desc: "Diminishing returns after 9 participants for most usability studies. 5 is the minimum to see patterns." },
      { title: "Brief observers", desc: "Observers take independent notes. They do not intervene or share observations during the session." },
      { title: "Let participants struggle", desc: "Do not help. The point of testing is to see where people get stuck. Silence is data." },
      { title: "Debrief after each session", desc: "5 minutes after each session. What were the top 3 observations? What surprised us? Note independently before discussing." },
      { title: "Collate and synthesise", desc: "Collect all session notes, recordings, and debrief notes. Use Claude synthesis prompt from the Research stage." },
      { title: "Separate MAJOR from MINOR", desc: "MAJOR: blocked task completion, significant confusion, strong emotional response. MINOR: preference comments, minor friction, nice-to-haves." },
    ],
    tips: ["'I would just call them' is a MAJOR finding — it means the digital channel failed", "Record all sessions with participant consent — synthesis is better with recordings", "Share findings within 48 hours while observations are fresh"],
  },
  {
    id: "journeymap", label: "Journey map", short: "Journey map",
    desc: "Journey maps are built from research data and maintained as living documents. They connect research findings to design opportunities and inform squad backlogs.",
    roles: ["service", "uxd", "ba"],
    whoWhat: [
      ["Service Design", "Leads journey mapping, maintains maps over time"],
      ["UX Designer", "Contributes design-relevant observations"],
      ["BA", "Validates data points and system context"],
    ],
    steps: [
      { title: "Gather all research", desc: "Synthesis notes, session recordings, analytics, previous research on this journey." },
      { title: "Prompt Claude with persona, trigger, and scope", desc: "Define who the user is, what triggers the journey, and what is in scope. The more specific, the better the output." },
      { title: "Generate stages with sentiment, pain points, and opportunities", desc: "Claude generates a structured map. Review and validate with the team — every pain point needs research evidence." },
      { title: "Export to Miro", desc: "Journey maps live in Miro for team collaboration. Claude can format the output for Miro's import format." },
    ],
    prompt: `Create a detailed journey map for the following:

Persona: [Name and brief description — e.g. 'Sarah, 45, existing RAA member renewing home insurance for the third year']
Trigger: [What starts this journey? — e.g. 'Receives renewal notice by email']
End state: [What is the successful conclusion? — e.g. 'Policy renewed, confirmation received']
Scope: [What touchpoints are in scope? — e.g. 'Email, RAA website, phone if needed']

Research evidence available:
[PASTE SYNTHESIS NOTES OR KEY FINDINGS]

For each stage, provide:
- Stage name
- User actions
- User thoughts and feelings (with evidence from research)
- Pain points (severity: high/medium/low, with evidence)
- Opportunities for improvement
- System/backend events happening in parallel

Format as a structured table suitable for import to Miro.`,
    tips: ["Journey maps are living documents — they need updating after each delivery cycle", "Pain points without research evidence should be marked as assumptions until validated"],
    exampleButton: "journeymap",
  },
  {
    id: "dsupdate", label: "Design system update", short: "Design system update",
    desc: "Discovery may reveal gaps in the design system — patterns that do not exist or components that need new variants. These are documented and prioritised for design system work.",
    roles: ["uxd"],
    whoWhat: [["UX Designer", "Documents design system gaps found during discovery, prioritises with team"]],
    steps: [
      { title: "Note gaps found during discovery", desc: "Which components were missing? Which patterns needed workarounds? Which variants were needed but do not exist?" },
      { title: "Create design system backlog items", desc: "Log each gap as a design system backlog item with: component name, what is needed, which project surfaced it, priority." },
      { title: "Review at next design system session", desc: "Design system gaps are reviewed collectively to avoid duplicating work across squads." },
    ],
    tips: ["Design system work is its own pathway — do not let it get absorbed into delivery timelines"],
  },
  {
    id: "benchmarking", label: "Benchmarking", short: "Benchmarking",
    desc: "Establish baseline metrics before designing so we can measure impact after delivery. Benchmarking also checks the competitive landscape.",
    roles: ["uxd", "service", "ba"],
    whoWhat: [
      ["UX Designer", "Runs benchmark usability sessions, documents findings"],
      ["Service Design", "Assesses competitive landscape"],
      ["BA", "Provides analytics baseline data"],
    ],
    steps: [
      { title: "Define metrics", desc: "What will success look like? Task completion rate, time on task, satisfaction score, error rate. Agree before design starts." },
      { title: "Run baseline sessions", desc: "3–5 participants on the current experience to establish a baseline. Same tasks as post-delivery testing." },
      { title: "Document analytics baseline", desc: "Work with BA to pull current funnel metrics, drop-off rates, and error rates. This is the before state." },
      { title: "Competitive review", desc: "Review 3–5 competitor or best-in-class products for the same flow. Document what they do well." },
    ],
    tips: ["Benchmarking is only useful if you measure the same things post-delivery", "Build post-delivery benchmarking into the project plan at this stage so it is not skipped"],
  },
  {
    id: "slackupdate", label: "Slack update", short: "Slack update",
    desc: "Regular discovery updates keep stakeholders informed and create a shared record of progress. Updates happen at key milestones, not just at completion.",
    roles: ["uxd", "uxmgr"],
    whoWhat: [
      ["UX Designer", "Writes the update, shares in #exd-studio"],
      ["UX Manager", "Reviews before sharing for significant research, adds management context if needed"],
    ],
    steps: [
      { title: "Post milestone updates", desc: "After kick-off, after research sessions complete, after synthesis, after prototype is ready for testing." },
      { title: "Use consistent format", desc: "What stage are we at? What have we learned so far? What is next? Any blockers?" },
      { title: "Share findings summary when complete", desc: "A 3–5 point summary of major findings, shared in #exd-studio and with relevant stakeholders." },
    ],
    tips: ["Updates build trust — stakeholders who feel informed are less likely to intervene unexpectedly", "Keep updates brief. Link to the full document, do not paste it into Slack."],
  },
];

const DELIVERY_STAGES = [
  {
    id: "discoinputs", label: "Discovery inputs", short: "Discovery inputs",
    desc: "Delivery starts from a known problem with validated requirements. The discovery inputs brief defines what has been learned, what has been decided, and what the designer needs to know before picking up a tool.",
    roles: ["uxd", "service", "content", "ba", "product"],
    whoWhat: [
      ["UX Designer", "Reviews discovery inputs, identifies design requirements"],
      ["Service Design", "Briefs on journey context and cross-channel impacts"],
      ["Content", "Reviews any content strategy from discovery phase"],
      ["BA", "Confirms data and system requirements"],
      ["Product", "Confirms scope and MVP definition"],
    ],
    steps: [
      { title: "Review discovery outputs", desc: "Journey maps, synthesis notes, prototype feedback, benchmarking data — everything from discovery that informs this delivery." },
      { title: "Confirm MVP scope", desc: "What is shipping in this cycle? What is explicitly descoped? Document this to prevent scope creep." },
      { title: "Identify content requirements", desc: "What new copy is needed? What existing copy is changing? Align content strategy before designing." },
      { title: "Brief the full team", desc: "UX, Content, Service Design, and BA should all have the same understanding before work starts." },
    ],
    tips: ["If discovery inputs are thin, push back before starting delivery. 'We will figure it out as we go' is how delivery goes wrong.", "MVP staging documented here is referred to throughout delivery — keep it visible"],
  },
  {
    id: "designcontent", label: "Design + content", short: "Design + content",
    desc: "UX and Content co-design throughout delivery — not sequentially. Content is not a downstream task. Copy decisions affect layout, and layout decisions affect copy. The two disciplines work together from the first frame.",
    roles: ["uxd", "content"],
    whoWhat: [
      ["UX Designer", "Leads visual design, layout, interaction patterns"],
      ["Content", "Writes copy in context, reviews for tone, clarity, and accuracy"],
    ],
    steps: [
      { title: "Start in Figma together", desc: "Content joins early Figma sessions to write copy in context. Not in a separate document." },
      { title: "Iterate copy and design together", desc: "As the layout changes, copy changes. As copy changes, layout adjusts. This is normal and healthy." },
      { title: "Review against discovery insights", desc: "Regularly check: does this design address the pain points we found? Are we solving the right problem?" },
      { title: "Studio review at mid-point", desc: "Share in the EXD studio for collective input before finalising. Bring early and often — not just for a rubber stamp at the end." },
      { title: "Document design decisions", desc: "Add annotations in Figma explaining non-obvious decisions. These feed into Decision Log #2." },
    ],
    boxes: [{ type: "info", label: "Co-design, not sequential", text: "Content reviews after design is done leads to late-stage rework. When content is involved from the start, the design and copy arrive together in a better state." }],
    tips: ["Figma annotations are for engineers and future designers — be specific about behaviour, not just appearance", "If you have made a significant design decision based on a discovery insight, note the connection explicitly"],
  },
  {
    id: "quicktest1", label: "Quick test round 1", short: "Quick test round 1",
    desc: "2–3 participants, 2–3 focused questions, overnight turnaround. Not a full usability study — a rapid directional check before investing further in a design direction.",
    roles: ["uxd", "content"],
    whoWhat: [
      ["UX Designer", "Designs the test, reviews findings, iterates"],
      ["Content", "Checks comprehension of copy in the test"],
    ],
    steps: [
      { title: "Define 2–3 focused questions", desc: "What specifically do you need to validate? Not 'does this work' but 'can users find the excess selector' or 'does the pricing summary make sense'." },
      { title: "Set up in UserTesting.com", desc: "Unmoderated test with self-guided tasks. Aim for 2–3 participants. Results within 24 hours." },
      { title: "Review findings", desc: "Watch recordings, note moments of confusion or success. Bring to team debrief." },
      { title: "Iterate", desc: "Apply changes based on findings. Document what changed and why." },
    ],
    tips: ["Quick testing is not a replacement for discovery research — it is a delivery-phase tool", "2–3 participants is enough to catch obvious problems. Do not over-analyse small samples."],
  },
  {
    id: "iterate", label: "Iterate", short: "Iterate",
    desc: "Delivery is iterative. Design, test, refine — typically 2 rounds before handoff. Each iteration addresses findings from testing and internal review.",
    roles: ["uxd", "content"],
    whoWhat: [
      ["UX Designer", "Applies changes, documents rationale"],
      ["Content", "Updates copy in response to findings and design changes"],
    ],
    steps: [
      { title: "Review test findings with the team", desc: "Share what was learned, what will change, and what will not. Not every finding needs to be addressed in this cycle." },
      { title: "Prioritise changes", desc: "MAJOR findings must be addressed before handoff. MINOR findings may be captured for a future iteration." },
      { title: "Update Figma and annotations", desc: "Keep Figma as the single source of truth. Annotations updated to reflect new decisions." },
    ],
  },
  {
    id: "quicktest2", label: "Quick test round 2", short: "Quick test round 2",
    desc: "A second quick test after the first iteration, validating that changes addressed the issues found and have not introduced new ones.",
    roles: ["uxd", "content"],
    whoWhat: [
      ["UX Designer", "Runs second test, reviews results, makes final call on handoff readiness"],
      ["Content", "Validates copy changes made after round 1"],
    ],
    steps: [
      { title: "Test the same questions as round 1", desc: "This lets you see whether the iteration improved things. Same tasks, same metrics." },
      { title: "Check for new issues", desc: "Changes sometimes introduce new friction. Fresh eyes catch what the designer has become blind to." },
      { title: "Make the handoff call", desc: "Is the design ready? MAJOR issues must be resolved. MINOR issues should be documented for future iteration." },
    ],
  },
  {
    id: "dsupdate2", label: "Design system update", short: "Design system update",
    desc: "New components or patterns created during delivery are contributed back to the design system so the whole team benefits.",
    roles: ["uxd"],
    whoWhat: [["UX Designer", "Identifies reusable patterns, creates design system contributions, reviews with team"]],
    steps: [
      { title: "Identify new patterns", desc: "What did you design in this delivery cycle that does not exist in the design system? Could it be generalised?" },
      { title: "Prepare the component", desc: "Clean up the Figma layers, add variants, document usage guidelines. Contributions must be to the same quality standard as existing components." },
      { title: "Present to design team", desc: "New additions are reviewed collectively before being added to the shared library." },
    ],
  },
  {
    id: "handoff", label: "Handoff + decisions", short: "Handoff + decisions",
    desc: "Design handoff is a moment, not a file share. It includes a walkthrough with engineers, all decision context, and Decision Log #2 documenting design choices and trade-offs.",
    roles: ["uxd", "content", "ba", "product"],
    whoWhat: [
      ["UX Designer", "Leads handoff session, walks through designs, answers questions"],
      ["Content", "Present for copy questions and handoff of copy specifications"],
      ["BA", "Reviews against acceptance criteria"],
      ["Product", "Confirms scope and MVP alignment"],
    ],
    steps: [
      { title: "Prepare handoff in Figma", desc: "Dev mode enabled, all screens annotated, component links included, spacing and token values documented." },
      { title: "Run a walkthrough session", desc: "Walk engineers through the design in sequence. Explain decisions, constraints, and intended behaviour. Do not just share the link." },
      { title: "Document Decision Log #2", desc: "What were the significant design decisions? What alternatives were considered? What trade-offs were made? What is descoped for a future iteration?" },
      { title: "Content handoff", desc: "Final approved copy in a format engineers can implement without ambiguity. String IDs if applicable." },
    ],
    template: `DECISION LOG #2 — HANDOFF
──────────────────────────────────────────
Project: [Name]
Date: [DD/MM/YYYY]
Design lead: [Name]
Content lead: [Name]

Scope delivered:
[List what is included in this handoff]

Explicitly descoped (for future iteration):
[List what is NOT in scope and why]

Key design decisions:
Decision: [What was decided]
Alternatives considered: [What else was considered]
Rationale: [Why this approach]
Trade-offs: [What we are accepting]

[Repeat for each significant decision]

Discovery insights this design addresses:
[Link to the specific finding that drove this decision]

Known limitations:
[Anything the team should know about constraints or future work needed]

Signed off by: [UX Designer, UX Manager, Product]`,
    tips: ["A handoff without a walkthrough is just a file share. Engineers need context, not just pixels.", "Decision Log #2 protects everyone — if a question comes up during build, the log has the answer"],
  },
  {
    id: "readyqa", label: "Ready for QA", short: "Ready for QA",
    desc: "The design is complete, handed off, and the build is ready for QA review. The designer remains available for questions during build.",
    roles: ["uxd", "content"],
    whoWhat: [
      ["UX Designer", "Available for build questions, prepares for QA"],
      ["Content", "Reviews any copy changes that occurred during build"],
    ],
    steps: [
      { title: "Stay available during build", desc: "Engineers will have questions. A quick 15-minute answer now prevents late-stage rework later." },
      { title: "Review build at 50%", desc: "A mid-build check catches misunderstandings early. Not a full QA — just a quick look." },
      { title: "Confirm QA readiness", desc: "When engineering confirms build complete, confirm the design is still accurate and book the QA session." },
    ],
  },
];

const QA_STAGES = [
  {
    id: "dscheck", label: "Design system check", short: "Design system check",
    desc: "Every QA starts with a systematic check against the design system. Wrong tokens, incorrect spacing, or unapproved variants are caught here before they become the new normal.",
    roles: ["uxd"],
    whoWhat: [["UX Designer", "Checks implementation against design system token values and component specifications"]],
    steps: [
      { title: "Check colour tokens", desc: "Is the implementation using the correct token values? No hardcoded hex values where tokens exist." },
      { title: "Check spacing and typography", desc: "Spacing scale, font sizes, line heights, font weights — all against the design system specification." },
      { title: "Check component states", desc: "Hover, focus, active, disabled, error states — all implemented as designed." },
    ],
    tips: ["If a deviation is intentional, it still needs to be in Decision Log #3"],
  },
  {
    id: "discalign", label: "Discovery alignment", short: "Discovery alignment",
    desc: "Does the build address the problems identified in discovery? QA is not just pixel-perfect review — it is a check that the solution still solves the original problem.",
    roles: ["uxd", "service", "content"],
    whoWhat: [
      ["UX Designer", "Reviews against discovery findings and journey map"],
      ["Service Design", "Checks cross-channel impacts"],
      ["Content", "Reviews all copy against approved content"],
    ],
    steps: [
      { title: "Review against journey map", desc: "Does the implemented flow match the designed flow? Are the pain points from discovery still addressed?" },
      { title: "Check content against approved copy", desc: "All copy against the final approved version from handoff. Character limits, error messages, instructional text." },
      { title: "Flag regressions", desc: "Has anything from a previous delivery cycle been inadvertently broken?" },
    ],
  },
  {
    id: "buildvsdesign", label: "Build vs design", short: "Build vs design",
    desc: "Systematic comparison of the build against the Figma design. Deviations are documented in Decision Log #3 — some are acceptable, some require a fix.",
    roles: ["uxd", "content"],
    whoWhat: [
      ["UX Designer", "Leads the build vs design review, documents deviations"],
      ["Content", "Reviews copy implementation including punctuation, capitalisation, and formatting"],
    ],
    steps: [
      { title: "Screen-by-screen comparison", desc: "Go through every screen in the design. Check layout, spacing, colours, typography, interaction patterns." },
      { title: "Classify deviations", desc: "For each deviation: is it a build error (should be fixed), a technical constraint (document in decision log), or an approved change (document with who approved)?" },
      { title: "Document in Decision Log #3", desc: "All deviations documented — even ones being fixed. This creates a record of what the build process surfaced." },
    ],
    template: `DECISION LOG #3 — BUILD VS DESIGN (QA)
──────────────────────────────────────────
Project: [Name]
QA Date: [DD/MM/YYYY]
Reviewer: [Designer name]
Build reviewed: [Link to staging environment]

Deviations found:
──────────────────────────────────────────
#1: [Description of deviation]
Screen: [Which screen]
Classification: Build error / Technical constraint / Approved change
Action: Fix before ship / Document and accept / Flag for future iteration
Decision maker: [Who approved the deviation?]
Notes: [Why was this decision made?]

[Repeat for each deviation]

──────────────────────────────────────────
QA outcome: ☐ Approved to ship  ☐ Requires fixes  ☐ Escalated

Signed: [Designer, Content, UX Manager]`,
  },
  {
    id: "accessibility", label: "Accessibility", short: "Accessibility",
    desc: "Accessibility review is mandatory. RAA public-facing products must meet WCAG 2.1 AA. This is a legal and ethical requirement, not a nice-to-have.",
    roles: ["uxd", "content"],
    whoWhat: [
      ["UX Designer", "Runs automated and manual accessibility checks"],
      ["Content", "Checks reading level, plain language, and alt text"],
    ],
    steps: [
      { title: "Run automated check", desc: "Use axe DevTools or Lighthouse. Resolve all critical and serious issues before considering the review complete." },
      { title: "Keyboard navigation", desc: "Tab through every interactive element. Focus states visible? Logical order? All functionality accessible without a mouse?" },
      { title: "Screen reader check", desc: "Test with VoiceOver (Mac) or NVDA (Windows). Form labels, button text, alt text, landmark regions." },
      { title: "Colour contrast", desc: "All text meets 4.5:1 minimum ratio (3:1 for large text). Checked against final build, not just Figma." },
      { title: "Content review", desc: "Plain language, appropriate reading level, alt text accurate and useful, error messages clear and actionable." },
    ],
    boxes: [{ type: "navy", label: "Not optional", text: "Accessibility is not a nice-to-have. If something cannot be made accessible within the current build, document why and create a follow-up item — do not ship and forget." }],
    tips: ["Automated tools catch about 30% of issues. Manual testing is essential.", "Test with real assistive technology, not just simulations."],
  },
  {
    id: "signoff", label: "Sign-off or iterate", short: "Sign-off or iterate",
    desc: "QA concludes with a clear decision: approved to ship, approved with minor outstanding items documented, or blocked pending fixes.",
    roles: ["uxd", "content", "uxmgr"],
    whoWhat: [
      ["UX Designer", "Makes the recommendation, signs off"],
      ["Content", "Signs off on copy"],
      ["UX Manager", "Reviews escalated decisions, countersigns on contentious calls"],
    ],
    steps: [
      { title: "Resolve critical issues", desc: "No ship with critical issues outstanding. Critical = blocks task completion, fails accessibility, uses wrong brand or legal copy." },
      { title: "Document accepted deviations", desc: "Minor deviations accepted for this release are logged in Decision Log #3 with rationale." },
      { title: "Sign off", desc: "Designer and content both sign. UX Manager countersigns on significant releases." },
    ],
    tips: ["If you are uncomfortable signing off, say so. Do not sign off on something you would not want your name on.", "'Ship and fix' is sometimes appropriate — but only for genuinely minor issues, and the fix must be scheduled."],
  },
];

const DECISION_LOGS = [
  {
    id: "dl1", n: "#1", title: "Filter Gate", subtitle: "Intake & prioritisation",
    when: "When work is triaged",
    what: ["Type of work and routing decision", "Whether discovery is being skipped", "Who made the skip-discovery decision", "Trade-offs accepted", "What will serve as proxy for user insight"],
    example: "Squad requested a new excess selector for My Account. Filter gate: discovery skipped — previous QTB research covers this pattern. Decision by Product Manager and UX Manager. Trade-off: we are assuming the QTB pattern translates to My Account without validation.",
    link: { tab: "intake", stage: "filter", label: "Go to Filter Gate →" },
  },
  {
    id: "dl2", n: "#2", title: "Handoff", subtitle: "Delivery",
    when: "When design goes to engineering",
    what: ["Scope included and explicitly descoped", "Key design decisions with alternatives considered", "Discovery insights that drove decisions", "Known limitations and future work", "Signed off by designer, content, and product"],
    example: "Renewal flow redesign. Descoped: payment method update. Key decision: linear flow not tabbed — testing showed tabs confused users. Discovery insight: 68% of users in research tried to skip steps with tabs.",
    link: { tab: "delivery", stage: "handoff", label: "Go to Handoff →" },
  },
  {
    id: "dl3", n: "#3", title: "Build vs Design", subtitle: "QA",
    when: "When implementation is reviewed",
    what: ["Screen-by-screen deviations found", "Classification: build error, technical constraint, or approved change", "Decision maker for approved changes", "QA outcome: approved, requires fixes, or escalated"],
    example: "Progress bar QA: 3 deviations. (1) Padding 18px not 20px — build error, fix requested. (2) Font weight 500 not 600 — technical constraint, accepted. (3) Mobile breakpoint differs — approved change by Product for performance reasons.",
    link: { tab: "qa", stage: "buildvsdesign", label: "Go to Build vs Design →" },
  },
];

const DUALTRACK_STAGES = [
  {
    id: "strategic", label: "Strategic intake", short: "Strategic intake",
    desc: "Dual-track work is initiated at a strategic level — not from a single squad's backlog. It addresses cross-product, cross-channel problems that no individual squad can solve alone.",
    roles: ["service", "srmgr", "uxmgr"],
    whoWhat: [
      ["Service Design", "Leads dual-track initiation, owns the process"],
      ["Senior Manager EXD", "Sponsors the work, ensures resources and access"],
      ["UX Manager", "Plans capacity and assigns team involvement"],
    ],
    steps: [
      { title: "Identify the strategic problem", desc: "What cross-channel or cross-product problem is this addressing? It should be visible in multiple squads' backlogs or in strategic planning." },
      { title: "Define the hypothesis", desc: "What do we believe is happening? What would we expect to find? What would change our thinking?" },
      { title: "Get sponsorship", desc: "Dual-track requires dedicated time, which means it needs senior endorsement. Confirm resourcing before starting." },
    ],
  },
  {
    id: "scope2", label: "Scope investigation", short: "Scope investigation",
    desc: "Before forming the full team, understand what is already known and what needs to be investigated. Avoid duplicating research that already exists.",
    roles: ["service", "uxd", "ba"],
    whoWhat: [
      ["Service Design", "Reviews existing research and journey maps"],
      ["UX Designer", "Reviews existing design work and product context"],
      ["BA", "Reviews analytics and existing data"],
    ],
    steps: [
      { title: "Review existing research", desc: "What research has been done on this area? Synthesis notes, journey maps, previous usability testing." },
      { title: "Review analytics", desc: "What does the data show? Drop-off rates, error rates, channel switching patterns." },
      { title: "Define research gaps", desc: "What do we not know that we need to know? This defines the scope of the dual-track research phase." },
    ],
  },
  {
    id: "formteam", label: "Form team", short: "Form team",
    desc: "Dual-track teams are cross-functional and include representatives from each affected squad or product area. Service Design leads.",
    roles: ["service", "uxd", "content", "ba", "product", "srmgr"],
    whoWhat: [
      ["Service Design", "Leads the team and process"],
      ["UX Designer(s)", "One from each affected squad area"],
      ["Content", "Especially for cross-channel content consistency"],
      ["BA", "For data and system context across products"],
      ["Product", "Representatives from affected squads"],
    ],
    steps: [
      { title: "Identify stakeholders", desc: "Who needs to be involved? Who needs to be informed? Who has decision-making authority?" },
      { title: "Form the core team", desc: "Keep the core team small enough to move. Include advisors from squads who attend key moments." },
      { title: "Agree cadence", desc: "How often will the team meet? What are the milestones? When will findings feed back into squad backlogs?" },
    ],
  },
  {
    id: "research2", label: "Service-level research", short: "Service-level research",
    desc: "Research that spans channels and touchpoints — not just one product. Interview customers across their full relationship with RAA, not just one transaction.",
    roles: ["service", "uxd", "content"],
    whoWhat: [
      ["Service Design", "Designs and leads the research programme"],
      ["UX Designer", "Co-facilitates and contributes product-specific expertise"],
      ["Content", "Observes and notes cross-channel communication patterns"],
    ],
    steps: [
      { title: "Design a cross-channel research approach", desc: "Include journey diaries, contextual inquiry, or longitudinal research that captures multiple touchpoints." },
      { title: "Run sessions with diversity", desc: "Different customer types, different channels, different stages in their relationship with RAA." },
      { title: "Collate and synthesise", desc: "Use the same synthesis approach as single-product research, but with cross-channel themes as the frame." },
    ],
    prompt: `Synthesise these cross-channel research findings about [journey area]:

[PASTE ALL RESEARCH NOTES]

Identify:
1. Cross-channel inconsistencies (where the experience differs between digital, phone, and in-person)
2. Channel switching moments (where customers switch channels and why)
3. Cross-product dependencies (where one product's problem causes issues in another)
4. Service design opportunities (improvements that require coordination across multiple teams)
5. Quick wins (improvements any individual squad could make immediately)

For each finding, note: severity, frequency, affected channels, and which squad(s) could address it.`,
  },
  {
    id: "blueprint", label: "Service blueprint", short: "Service blueprint",
    desc: "The service blueprint maps the full customer experience against the behind-the-scenes processes that support it. It reveals systemic causes of customer pain.",
    roles: ["service", "uxd", "ba"],
    whoWhat: [
      ["Service Design", "Leads and owns the service blueprint"],
      ["UX Designer", "Contributes UI and interaction layer"],
      ["BA", "Contributes system and process layer"],
    ],
    steps: [
      { title: "Define the blueprint scope", desc: "Which customer journey? From what trigger to what end state? Which touchpoints and channels are included?" },
      { title: "Map customer actions", desc: "What the customer does at each stage — digital, phone, in-person." },
      { title: "Map frontstage actions", desc: "What staff or systems do that the customer can see or directly experience." },
      { title: "Map backstage actions", desc: "What happens behind the scenes to make the frontstage possible." },
      { title: "Map support processes", desc: "Systems, platforms, and processes that support the whole service." },
      { title: "Identify systemic pain points", desc: "Where does the backstage cause frontstage pain? These are the highest-value opportunities." },
    ],
    tips: ["Service blueprints are most useful when the backstage is filled in with real process owners, not assumptions", "A blueprint without backstage detail is just a journey map"],
    exampleButton: "blueprint",
  },
  {
    id: "jmupdate", label: "Journey map update", short: "Journey map update",
    desc: "Dual-track findings update the journey maps for all affected products. Squad designers are briefed on how the findings affect their work.",
    roles: ["service", "uxd"],
    whoWhat: [
      ["Service Design", "Owns the journey map updates"],
      ["UX Designer", "Applies updates to product-specific journey layers"],
    ],
    steps: [
      { title: "Update Miro journey maps", desc: "Incorporate dual-track research findings into existing journey maps. Cross-channel findings apply to multiple maps." },
      { title: "Brief squad designers", desc: "Each squad designer is briefed on how dual-track findings affect their specific product." },
      { title: "Create opportunity brief", desc: "Summarise the most significant findings and opportunities in a format that feeds directly into squad planning." },
    ],
  },
  {
    id: "opportunities", label: "Identify opportunities", short: "Identify opportunities",
    desc: "Dual-track research surfaces opportunities that are prioritised and allocated to squad backlogs. Some opportunities require cross-squad coordination.",
    roles: ["service", "uxmgr", "srmgr", "product"],
    whoWhat: [
      ["Service Design", "Synthesises opportunities from research and blueprint"],
      ["UX Manager", "Prioritises with EXD lens and capacity in mind"],
      ["Senior Manager EXD", "Confirms priorities align with strategic direction"],
      ["Product", "Provides squad capacity and business priority context"],
    ],
    steps: [
      { title: "List all opportunities", desc: "Everything surfaced by the research and blueprint, unfiltered. Include quick wins and big bets." },
      { title: "Prioritise by impact and feasibility", desc: "For each opportunity: how many customers affected, how severe the problem, how feasible to address." },
      { title: "Allocate to squads", desc: "Some opportunities go straight to a squad backlog. Others require cross-squad coordination." },
    ],
  },
  {
    id: "benchmark2", label: "Benchmark + monitor", short: "Benchmark + monitor",
    desc: "Dual-track work is most valuable when its impact can be measured over time. Establish monitoring at the start, not after delivery.",
    roles: ["service", "ba", "uxd"],
    whoWhat: [
      ["Service Design", "Defines the monitoring framework"],
      ["BA", "Implements analytics and reporting"],
      ["UX Designer", "Contributes design metrics and usability benchmarks"],
    ],
    steps: [
      { title: "Define success metrics", desc: "What would change if the systemic problem were solved? Customer satisfaction, channel switching rates, completion rates, service costs." },
      { title: "Establish baseline", desc: "Current state of all metrics before any changes are made." },
      { title: "Plan review cadence", desc: "Quarterly review of metrics post-delivery. Dual-track work has a longer impact horizon than squad work." },
    ],
  },
];

const PHASES = [
  { id: "p1", n: 1, label: "Input & Planning" },
  { id: "p2", n: 2, label: "Designer Decision" },
  { id: "p3", n: 3, label: "Filter Gate" },
  { id: "p4", n: 4, label: "Design & Iteration" },
  { id: "p5", n: 5, label: "Test & Validate" },
  { id: "p6", n: 6, label: "Deliver, QA & Docs" },
];

const PATHWAYS = [
  { id: "discovery", label: "Squad Work — Discovery", color: "#92400e", bg: "#fffbf0", badge: "#d97706", badgeText: "#fff" },
  { id: "delivery", label: "Squad Work — Delivery", color: T.teal, bg: "#f0faf7", badge: T.teal, badgeText: "#fff" },
  { id: "designsystem", label: "Self-serve / Existing Components", color: "#1e40af", bg: "#eff6ff", badge: "#1e40af", badgeText: "#fff" },
];

const WORKFLOW_ACTIVITIES = [
  { id: "w1", phase: "p1", pathway: "discovery", label: "Continuous Discovery", desc: "Ongoing background research that feeds into planning. Analytics monitoring, customer feedback review, trend scanning.", roles: ["service", "uxd", "ba"], inputs: ["Analytics dashboards", "Customer feedback channels", "Industry reports"], outputs: ["Research briefs", "Opportunity signals", "Updated journey maps"], opsLink: { tab: "discovery", stage: "benchmarking", label: "Benchmarking in Discovery tab" } },
  { id: "w2", phase: "p1", pathway: "delivery", label: "Dedicated Resource", desc: "A designer is assigned to a squad for a delivery cycle. Resource allocation is confirmed at monthly governance.", roles: ["uxd", "uxmgr"], inputs: ["Capacity plan", "Governance decision"], outputs: ["Resource assignment", "Capacity commitment"], opsLink: { tab: "intake", stage: "governance", label: "Monthly Governance in Intake tab" } },
  { id: "w3", phase: "p1", pathway: "designsystem", label: "Research & Stakeholders", desc: "Identify who needs to be involved in design system work. Who are the consumers? Who are the contributors? What are the requirements?", roles: ["uxd", "product", "ba"], inputs: ["Design system backlog", "Stakeholder map"], outputs: ["Scope definition", "Team alignment"], opsLink: null },
  { id: "w4", phase: "p2", pathway: "discovery", label: "Designer Reviews & Decides", desc: "The designer reviews the incoming request against what is known and decides whether discovery, delivery, or self-serve is the right approach. This is a collaborative call, not a solo decision.", roles: ["uxd", "uxmgr"], inputs: ["Backlog item", "Prior research", "Journey maps"], outputs: ["Routing decision", "Reasoning documented"], opsLink: { tab: "intake", stage: "filter", label: "Filter Gate in Intake tab" } },
  { id: "w5", phase: "p2", pathway: "delivery", label: "Tactic Decision", desc: "Is this discovery, delivery, or self-serve? The designer makes this call based on what is known, what discovery has been done, and the urgency of the request.", roles: ["uxd", "uxmgr", "product"], inputs: ["Filter gate questions", "Discovery status"], outputs: ["Pathway decision", "Decision Log #1"], opsLink: { tab: "intake", stage: "filter", label: "Filter Gate in Intake tab" } },
  { id: "w6", phase: "p2", pathway: "designsystem", label: "Document in Figma", desc: "Decisions about design system work are documented in Figma annotations — not just in conversations. This creates a shared record of intent.", roles: ["uxd"], inputs: ["Decision"], outputs: ["Figma annotation"], opsLink: null },
  { id: "w7", phase: "p3", pathway: "discovery", label: "Proceed with Self-serve", desc: "Patterns exist and the team can proceed without discovery. Route to self-serve with guidance from a designer.", roles: ["uxd", "content"], inputs: ["Design system check", "Pattern library"], outputs: ["Self-serve guidance", "QA confirmation"], opsLink: { tab: "selfserve", stage: "checkds", label: "Check Design System in Self-serve tab" } },
  { id: "w8", phase: "p3", pathway: "discovery", label: "Skip Discovery — Document", desc: "If proceeding to delivery without discovery, document who decided, the trade-offs accepted, and the proxy for user insight. This is mandatory.", roles: ["uxd", "uxmgr", "product"], inputs: ["Business context", "Urgency"], outputs: ["Decision Log #1", "Trade-offs documented"], opsLink: { tab: "intake", stage: "filter", label: "Filter Gate in Intake tab" } },
  { id: "w9", phase: "p3", pathway: "delivery", label: "Escalate if Needed", desc: "If the routing decision is contested or the stakes are high, escalate to Senior Manager EXD before proceeding.", roles: ["uxmgr", "srmgr"], inputs: ["Contested routing decision"], outputs: ["Escalation decision", "Documentation"], opsLink: { tab: "intake", stage: "governance", label: "Monthly Governance in Intake tab" } },
  { id: "w10", phase: "p4", pathway: "discovery", label: "Discovery Research", desc: "Interviews, analytics review, synthesis with Claude, journey mapping. UX facilitates, Service Design and Content observe independently.", roles: ["uxd", "service", "content", "ba"], inputs: ["Research plan", "Recruited participants", "Analytics access"], outputs: ["Synthesis notes", "Journey map", "Research report"], opsLink: { tab: "discovery", stage: "research", label: "Research + Synthesis in Discovery tab" } },
  { id: "w11", phase: "p4", pathway: "delivery", label: "Design & Iterate", desc: "UX and Content co-design in Figma. Not sequential — copy and design evolve together. Studio review at mid-point.", roles: ["uxd", "content"], inputs: ["Discovery inputs", "Design system", "Content brief"], outputs: ["Figma designs", "Annotated screens", "Copy in context"], opsLink: { tab: "delivery", stage: "designcontent", label: "Design + Content in Delivery tab" } },
  { id: "w12", phase: "p4", pathway: "discovery", label: "Check Design System", desc: "During discovery, identify what exists in the design system that could serve the emerging solution and what gaps exist.", roles: ["uxd"], inputs: ["Design system library"], outputs: ["Design system gap list"], opsLink: { tab: "selfserve", stage: "checkds", label: "Check Design System in Self-serve tab" } },
  { id: "w13", phase: "p4", pathway: "delivery", label: "Generate MVP in Figma", desc: "Translate discovery insights into a defined MVP scope. What ships in this cycle? What is explicitly descoped?", roles: ["uxd", "content", "product"], inputs: ["Discovery synthesis", "Scope agreement"], outputs: ["MVP Figma file", "Scope documentation"], opsLink: { tab: "delivery", stage: "discoinputs", label: "Discovery Inputs in Delivery tab" } },
  { id: "w14", phase: "p4", pathway: "designsystem", label: "Quick Iteration Testing", desc: "2–3 participants, 2–3 questions, overnight results. Directional checks during design, not full usability studies.", roles: ["uxd", "content"], inputs: ["Design in progress", "Focused questions"], outputs: ["Test findings", "Iteration notes"], opsLink: { tab: "delivery", stage: "quicktest1", label: "Quick Test Round 1 in Delivery tab" } },
  { id: "w15", phase: "p5", pathway: "discovery", label: "Usability Testing", desc: "Moderated sessions with 5–9 participants. UX facilitates, Service Design and Content observe independently. Debrief after each session.", roles: ["uxd", "service", "content"], inputs: ["Prototype", "Test script", "Recruited participants"], outputs: ["Session recordings", "Synthesis", "MAJOR/MINOR findings"], opsLink: { tab: "discovery", stage: "usertesting", label: "User Testing in Discovery tab" } },
  { id: "w16", phase: "p5", pathway: "delivery", label: "Quick Iteration Testing", desc: "Second round of quick testing after first iteration. Validates changes and checks for newly introduced friction.", roles: ["uxd", "content"], inputs: ["Iterated design", "Round 1 findings"], outputs: ["Round 2 findings", "Handoff decision"], opsLink: { tab: "delivery", stage: "quicktest2", label: "Quick Test Round 2 in Delivery tab" } },
  { id: "w17", phase: "p5", pathway: "discovery", label: "Post-delivery Benchmarking", desc: "Quarterly check after delivery: have the metrics moved? Are there new regressions?", roles: ["uxd", "service", "ba"], inputs: ["Baseline metrics", "Delivered product"], outputs: ["Benchmark report", "Regression flags"], opsLink: { tab: "discovery", stage: "benchmarking", label: "Benchmarking in Discovery tab" } },
  { id: "w18", phase: "p5", pathway: "delivery", label: "Surface Testing Decisions", desc: "Testing findings are communicated to the team before any changes are made. No silent design pivots after testing.", roles: ["uxd", "uxmgr", "product"], inputs: ["Test findings"], outputs: ["Decision documentation", "Team briefing"], opsLink: null },
  { id: "w19", phase: "p6", pathway: "discovery", label: "Move to Delivery", desc: "Discovery is complete. Insights are compiled, journey map is updated, and the work moves into a delivery cycle with a proper brief.", roles: ["uxd", "service", "content"], inputs: ["Discovery synthesis", "Updated journey map"], outputs: ["Delivery brief", "Discovery sign-off"], opsLink: { tab: "delivery", stage: "discoinputs", label: "Discovery Inputs in Delivery tab" } },
  { id: "w20", phase: "p6", pathway: "discovery", label: "Journey Maps Updated", desc: "Research is documented in the journey maps and stored in Miro. These are living documents updated after every discovery cycle.", roles: ["service", "uxd"], inputs: ["Research synthesis", "Session notes"], outputs: ["Updated Miro journey maps", "Journey documentation"], opsLink: { tab: "discovery", stage: "journeymap", label: "Journey Map in Discovery tab" } },
  { id: "w21", phase: "p6", pathway: "delivery", label: "QA Review", desc: "Designer-led QA against design system, discovery alignment, build vs design, and accessibility. Three Decision Logs reviewed.", roles: ["uxd", "content", "uxmgr"], inputs: ["Build in staging", "Figma designs", "Decision logs"], outputs: ["QA sign-off", "Decision Log #3"], opsLink: { tab: "qa", stage: "buildvsdesign", label: "Build vs Design in QA tab" } },
  { id: "w22", phase: "p6", pathway: "designsystem", label: "Post-delivery Complete", desc: "Post-delivery review confirms that what shipped matches what was designed and tested. Regressions from previous cycles are documented.", roles: ["uxd", "content"], inputs: ["Live product", "Design files", "Test benchmarks"], outputs: ["Post-delivery report"], opsLink: null },
  { id: "w23", phase: "p6", pathway: "designsystem", label: "Create Documentation", desc: "Handoff documentation, design system contributions, and process learnings are documented and shared with the team.", roles: ["uxd", "content", "service"], inputs: ["Delivery work", "Process notes"], outputs: ["Documentation", "Design system updates"], opsLink: { tab: "delivery", stage: "handoff", label: "Handoff in Delivery tab" } },
  { id: "w24", phase: "p6", pathway: "designsystem", label: "Update Design System", desc: "New components and patterns from the delivery cycle are contributed back to the shared design system. Reviewed and approved collectively before adding.", roles: ["uxd"], inputs: ["New components", "Delivery work"], outputs: ["Updated design system", "Changelog"], opsLink: { tab: "delivery", stage: "dsupdate2", label: "Design System Update in Delivery tab" } },
  { id: "w25", phase: "p6", pathway: "delivery", label: "Delivery Complete", desc: "The delivery cycle closes. Learnings are captured, the backlog item is completed, and the team resets for the next cycle.", roles: ["uxd", "content", "uxmgr"], inputs: ["QA sign-off", "All documentation"], outputs: ["Closed backlog item", "Retrospective notes"], opsLink: null },
];

const STUDIO_CADENCE = [
  { phase: "p1", label: "Squad ceremonies", desc: "standups, planning, retros — where work surfaces" },
  { phase: "p2", label: "Design crits", desc: "bring early work for collective feedback" },
  { phase: "p3", label: "Filter gate reviews", desc: "weekly triage of incoming requests" },
  { phase: "p4", label: "Studio show & tell", desc: "share in-progress work across squads" },
  { phase: "p5", label: "Research readouts", desc: "share findings before they go stale" },
  { phase: "p6", label: "Monthly governance", desc: "resolve capacity conflicts and priorities" },
];

// ── Main App ──────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState("home");
  const [opsTab, setOpsTab] = useState("intake");
  const [activeStage, setActiveStage] = useState(null);
  const [openDrawer, setOpenDrawer] = useState(null);
  const [activeActivity, setActiveActivity] = useState(null);
  const [exampleView, setExampleView] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const contentRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("p");
    if (p) {
      if (p.includes("ops")) setView("ops");
      else if (p.includes("workflow")) setView("workflow");
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
    setActiveStage(null);
    setOpenDrawer(null);
    setActiveActivity(null);
    setExampleView(null);
  }, [view, opsTab]);

  const isMobile = windowWidth < 900;

  const sidebarItems = view === "ops"
    ? OPS_TABS.map(t => ({ id: t.id, l: t.l, active: opsTab === t.id, onClick: () => { setOpsTab(t.id); setMobileMenuOpen(false); } }))
    : view === "workflow"
    ? PHASES.map(p => ({ id: p.id, l: `Phase ${p.n}: ${p.label}`, active: false, onClick: () => { const el = document.getElementById(p.id); if (el) el.scrollIntoView({ behavior: "smooth" }); setMobileMenuOpen(false); } }))
    : [];

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: ff, background: T.bg, overflow: "hidden" }}>
      {/* Mobile backdrop */}
      {isMobile && mobileMenuOpen && (
        <div onClick={() => setMobileMenuOpen(false)} style={{ position: "fixed", top: 48, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,.5)", zIndex: 299 }} />
      )}
      {/* Mobile top bar */}
      {isMobile && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 48, background: T.navy, zIndex: 302, display: "flex", alignItems: "center", padding: "0 16px", gap: 12 }}>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ background: "none", border: "none", color: "#fff", fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", padding: 0, lineHeight: 1 }}>☰</button>
          <span style={{ fontFamily: ff, fontSize: 15, fontWeight: 700, color: "#fff" }}>EXD Studio · Ways of Working</span>
        </div>
      )}
      {/* Sidebar */}
      <div style={{ width: isMobile ? 280 : 252, background: T.navy, display: "flex", flexDirection: "column", flexShrink: 0, overflow: "hidden", ...(isMobile ? { position: "fixed", top: 48, left: 0, height: "calc(100vh - 48px)", zIndex: 300, transform: `translateX(${mobileMenuOpen ? 0 : -280}px)`, transition: "transform .25s ease" } : {}) }}>
        {isMobile && (
          <button onClick={() => setMobileMenuOpen(false)} style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,.08)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ff, zIndex: 1 }}>×</button>
        )}
        <div style={{ padding: "26px 22px 18px", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
          <div style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "#5ce0b8", marginBottom: 4 }}>EXD Studio</div>
          <div style={{ fontFamily: ff, fontSize: 17, fontWeight: 700, color: "#fff", lineHeight: 1.25 }}>Ways of Working</div>
          <div style={{ fontFamily: ff, fontSize: 12, color: "rgba(255,255,255,.4)", marginTop: 3 }}>RAA · May 2026</div>
        </div>
        <nav className="sidebar-nav" style={{ padding: "10px 10px", flex: 1, overflowY: "auto" }}>
          <button className="sidebar-nav-item" onClick={() => { setView("home"); setMobileMenuOpen(false); }} style={{ width: "100%", textAlign: "left", background: view === "home" ? "rgba(255,255,255,.1)" : "transparent", border: "none", borderRadius: 8, padding: "9px 12px", fontFamily: ff, fontSize: 14, fontWeight: view === "home" ? 600 : 400, color: view === "home" ? "#fff" : "rgba(255,255,255,.65)", cursor: "pointer", marginBottom: 2, transition: "background .15s" }}>
            Home
          </button>
          <button className="sidebar-nav-item" onClick={() => { setView("ops"); setMobileMenuOpen(false); }} style={{ width: "100%", textAlign: "left", background: view === "ops" && !sidebarItems.length ? "rgba(255,255,255,.1)" : "transparent", border: "none", borderRadius: 8, padding: "9px 12px", fontFamily: ff, fontSize: 14, fontWeight: 400, color: view === "ops" ? "#fff" : "rgba(255,255,255,.55)", cursor: "pointer", marginBottom: 2, transition: "background .15s" }}>
            Operations Manual
          </button>
          <button className="sidebar-nav-item" onClick={() => { setView("workflow"); setMobileMenuOpen(false); }} style={{ width: "100%", textAlign: "left", background: "transparent", border: "none", borderRadius: 8, padding: "9px 12px", fontFamily: ff, fontSize: 14, fontWeight: 400, color: view === "workflow" ? "#fff" : "rgba(255,255,255,.55)", cursor: "pointer", marginBottom: 8, transition: "background .15s" }}>
            End-to-End Workflow
          </button>
          {sidebarItems.length > 0 && (
            <>
              <div style={{ fontFamily: ff, fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(255,255,255,.3)", padding: "8px 12px 4px" }}>
                {view === "ops" ? "Manual sections" : "Phases"}
              </div>
              {sidebarItems.map(item => (
                <button key={item.id} className="sidebar-nav-item" onClick={item.onClick}
                  style={{ width: "100%", textAlign: "left", background: item.active ? "rgba(255,255,255,.1)" : "transparent", border: "none", borderRadius: 8, padding: "7px 12px", fontFamily: ff, fontSize: 12.5, fontWeight: item.active ? 600 : 400, color: item.active ? "#fff" : "rgba(255,255,255,.55)", cursor: "pointer", marginBottom: 1, transition: "background .15s" }}>
                  {item.l}
                </button>
              ))}
            </>
          )}
        </nav>
        <div style={{ padding: "14px 18px", borderTop: "1px solid rgba(255,255,255,.08)", fontSize: 11, color: "rgba(255,255,255,.28)", fontFamily: ff, lineHeight: 1.5 }}>
          Andrew Smith · Luke Watson
        </div>
      </div>

      {/* Content */}
      <div ref={contentRef} style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        <div className="content-area" style={{ flex: 1, width: "100%" }}>
          {exampleView === "journeymap" && <JourneyMapExampleView onBack={() => setExampleView(null)} />}
          {exampleView === "blueprint" && <ServiceBlueprintExampleView onBack={() => setExampleView(null)} />}
          {!exampleView && view === "home" && <HomeView setView={setView} />}
          {!exampleView && view === "ops" && <OpsView tab={opsTab} setTab={setOpsTab} activeStage={activeStage} setActiveStage={setActiveStage} setOpenDrawer={setOpenDrawer} setExampleView={setExampleView} />}
          {!exampleView && view === "workflow" && <WorkflowView activeActivity={activeActivity} setActiveActivity={setActiveActivity} setView={setView} setOpsTab={setOpsTab} />}
        </div>
        <div className="footer-bar" style={{ borderTop: `1px solid ${T.border}`, padding: "12px 52px", display: "flex", justifyContent: "space-between", alignItems: "center", background: T.white, flexShrink: 0 }}>
          <div style={{ fontFamily: ff, fontSize: 13, color: T.light }}>EXD Studio · Andrew Smith and Luke Watson · RAA · May 2026</div>
          <div style={{ display: "flex", gap: 8 }}>
            <span style={{ fontFamily: ff, fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 100, background: "#dcfce7", color: "#166534" }}>Manual process ready</span>
            <span style={{ fontFamily: ff, fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 100, background: "#f1f5f9", color: "#64748b" }}>MCP pending</span>
          </div>
        </div>
      </div>

      <Drawer step={openDrawer} onClose={() => setOpenDrawer(null)} />
    </div>
  );
}

// ── Views ─────────────────────────────────────────────────────────────────────

function HomeView({ setView }) {
  return (
    <div>
      <div style={{ marginBottom: 6 }}><span style={{ fontFamily: ff, fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: T.teal }}>EXD Studio</span></div>
      <h1 style={{ fontFamily: ff, fontSize: 36, fontWeight: 700, color: T.navy, lineHeight: 1.15, marginBottom: 16, maxWidth: 680 }}>Ways of Working</h1>
      <P s={{ fontSize: 18, color: T.muted, maxWidth: 620, marginBottom: 32 }}>How the EXD team takes work from intake to delivery — collaboratively, with clear decision points and shared accountability across UX Design, Content, and Service Design.</P>
      <div className="landing-cards-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginBottom: 44 }}>
        <LandingCard label="Section 1" title="EXD Operations Manual" desc="Seven interactive workflow guides covering how work flows from intake through discovery, delivery, QA, and decision logging — including the dual-track service design process." icon="📋" onClick={() => setView("ops")} tags={["Intake", "Self-serve", "Discovery", "Delivery", "QA", "Decision Log", "Dual-track"]} />
        <LandingCard label="Section 2" title="UX Team End-to-End Workflow" desc="A visual overview of the six-phase design process — three work pathways, all activities, and how they connect to the detailed operational guides." icon="🗺️" onClick={() => setView("workflow")} tags={["6 Phases", "3 Pathways", "All Activities", "Studio Cadence"]} />
      </div>
      <Box type="navy" label="How the two sections connect">
        <P s={{ fontSize: 15, color: T.text, marginBottom: 0 }}>The End-to-End Workflow gives you the high-level view. The Operations Manual gives you the detail. Activities in the Workflow link directly to the relevant stages in the Manual — so you can move between the overview and the operational guide without losing context.</P>
      </Box>
      <H3 mt={40}>About this guide</H3>
      <P>This site documents the ways the EXD team works — not as a set of rules imposed from above, but as a shared system built through experience. The processes here exist because they create clarity, not because they create overhead.</P>
      <P>Everything here is collaborative. UX Designers, Content Designers, and Service Designers work together throughout — not in sequence. The studio model means work is brought early and reviewed collectively. Decision logs exist so everyone knows why things happened the way they did.</P>
      <Bul items={["Intake & Prioritisation: how work enters the studio and gets to the right pathway", "Self-serve: how the team can move without waiting for a designer", "Discovery: research-led design with clear synthesis and validation steps", "Delivery: co-design between UX and Content with quick testing loops", "QA: a systematic review before anything ships", "Decision Log: three documented decision points across every engagement", "Dual-track: service-level research that feeds into squad backlogs"]} />
    </div>
  );
}

function LandingCard({ label, title, desc, icon, onClick, tags }) {
  return (
    <div className="landing-card" onClick={onClick} style={{ background: T.white, border: `1px solid ${T.border}`, borderRadius: 16, padding: "26px", cursor: "pointer", transition: "border-color .15s, box-shadow .15s" }}>
      <div style={{ fontSize: 30, marginBottom: 12 }}>{icon}</div>
      <div style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: T.teal, marginBottom: 7 }}>{label}</div>
      <div style={{ fontFamily: ff, fontSize: 19, fontWeight: 700, color: T.navy, marginBottom: 9, lineHeight: 1.2 }}>{title}</div>
      <P s={{ fontSize: 14, color: T.muted, marginBottom: 14, lineHeight: 1.6 }}>{desc}</P>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{tags.map(t => <span key={t} style={{ fontFamily: ff, fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 100, background: T.bg, color: T.muted, border: `1px solid ${T.border}` }}>{t}</span>)}</div>
    </div>
  );
}

function OpsView({ tab, setTab, activeStage, setActiveStage, setOpenDrawer, setExampleView }) {
  const stagesMap = { intake: INTAKE_STAGES, selfserve: SELFSERVE_STAGES, discovery: DISCOVERY_STAGES, delivery: DELIVERY_STAGES, qa: QA_STAGES, dualtrack: DUALTRACK_STAGES };
  return (
    <div>
      <div style={{ marginBottom: 6 }}><span style={{ fontFamily: ff, fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: T.teal }}>Section 1</span></div>
      <H2>EXD Operations Manual</H2>
      <P s={{ color: T.muted, marginBottom: 22 }}>Interactive workflow guides for every stage of EXD work. Click a stage to see detail, click a step to open the full guide.</P>
      <div style={{ display: "flex", gap: 2, marginBottom: 28, borderBottom: `1px solid ${T.border}`, flexWrap: "wrap", paddingBottom: 0 }}>
        {OPS_TABS.map(t => (
          <button key={t.id} className={`tab-btn${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}
            style={{ fontFamily: ff, fontSize: 13.5, fontWeight: tab === t.id ? 600 : 400, color: tab === t.id ? T.teal : T.muted, background: "transparent", border: "none", borderBottom: `2px solid transparent`, padding: "9px 13px", cursor: "pointer", whiteSpace: "nowrap", transition: "all .15s", marginBottom: -1 }}>
            {t.l}
          </button>
        ))}
      </div>
      {tab === "decisionlog"
        ? <DecisionLogView setTab={setTab} setActiveStage={setActiveStage} />
        : <FlowTabView stages={stagesMap[tab] || []} activeStage={activeStage} setActiveStage={setActiveStage} setOpenDrawer={setOpenDrawer} setExampleView={setExampleView} />
      }
    </div>
  );
}

function FlowTabView({ stages, activeStage, setActiveStage, setOpenDrawer, setExampleView }) {
  const active = stages.find(s => s.id === activeStage);
  const hasRightCol = active && (active.prompt || active.template);
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 26, flexWrap: "wrap", rowGap: 8 }}>
        {stages.map((s, i) => (
          <div key={s.id} style={{ display: "flex", alignItems: "center" }}>
            <div className={`stage-box ops-stage-box${activeStage === s.id ? " active" : ""}`} onClick={() => setActiveStage(activeStage === s.id ? null : s.id)}
              style={{ background: activeStage === s.id ? "#eef7f4" : T.white, border: `1px solid ${activeStage === s.id ? T.teal : T.border}`, borderRadius: 12, padding: "12px 16px", minWidth: 140, textAlign: "center", transition: "all .15s" }}>
              <div style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, color: activeStage === s.id ? T.teal : T.light, letterSpacing: ".04em", textTransform: "uppercase", marginBottom: 3 }}>{i + 1}</div>
              <div style={{ fontFamily: ff, fontSize: 13, fontWeight: 600, color: activeStage === s.id ? T.navy : T.text, lineHeight: 1.3 }}>{s.short}</div>
            </div>
            {i < stages.length - 1 && <div style={{ width: 26, display: "flex", alignItems: "center", justifyContent: "center", color: T.light, fontSize: 14 }}>→</div>}
          </div>
        ))}
      </div>
      {active && (
        <div style={{ background: T.white, border: `1px solid ${T.border}`, borderLeft: `3px solid ${T.teal}`, borderRadius: 14, padding: "26px 30px", marginBottom: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14, gap: 16 }}>
            <div>
              <div style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: T.teal, marginBottom: 5 }}>Stage detail</div>
              <h3 style={{ fontFamily: ff, fontSize: 22, fontWeight: 700, color: T.navy, margin: 0 }}>{active.label}</h3>
            </div>
            <button onClick={() => setActiveStage(null)} style={{ background: "none", border: `1px solid ${T.border}`, borderRadius: 8, padding: "6px 14px", fontFamily: ff, fontSize: 13, color: T.muted, cursor: "pointer" }}>Close ×</button>
          </div>
          {active.roles && <Tags rs={active.roles} />}
          <div className="stage-detail-cols" style={{ display: "flex", gap: 36, alignItems: "flex-start" }}>
            <div className="stage-detail-left" style={{ flex: hasRightCol ? "0 0 55%" : "1 1 100%", minWidth: 0 }}>
              <P>{active.desc}</P>
              {active.boxes && active.boxes.map((b, i) => <Box key={i} type={b.type} label={b.label}><P s={{ marginBottom: 0, fontSize: 15 }}>{b.text}</P></Box>)}
              {active.whoWhat && <><H3 mt={18}>Who does what</H3><WhoWhat rows={active.whoWhat} /></>}
              {active.steps && (
                <>
                  <H3 mt={4}>Steps</H3>
                  {active.steps.map((s, i) => (
                    <Step key={i} n={i + 1} title={s.title} desc={s.desc} onClick={() => setOpenDrawer({ title: s.title, desc: s.desc, roles: active.roles, steps: active.steps, tips: active.tips, prompt: active.prompt, template: active.template })} />
                  ))}
                </>
              )}
              {active.tips && <><Label>Tips</Label><Bul items={active.tips} /></>}
              {active.exampleButton && setExampleView && (
                <div style={{ marginTop: 20 }}>
                  <button
                    className={active.exampleButton === "journeymap" ? "example-btn-green" : "example-btn-blue"}
                    onClick={() => setExampleView(active.exampleButton)}
                    style={{ fontFamily: ff }}
                  >
                    {active.exampleButton === "journeymap" ? "View example journey map →" : "View example service blueprint →"}
                  </button>
                </div>
              )}
            </div>
            {hasRightCol && (
              <div className="stage-detail-right" style={{ flex: "0 0 calc(45% - 36px)", minWidth: 0 }}>
                {active.prompt && <><Label>Claude prompt</Label><Prompt text={active.prompt} /></>}
                {active.template && <><Label>Template</Label><pre style={{ fontFamily: "monospace", fontSize: 13, background: "#f5f5f0", padding: "14px 18px", borderRadius: 8, overflowX: "auto", lineHeight: 1.6, color: T.text, whiteSpace: "pre-wrap" }}>{active.template}</pre></>}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function DecisionLogView({ setTab, setActiveStage }) {
  return (
    <div>
      <H3 mt={0}>Three decision points. Every engagement.</H3>
      <P s={{ color: T.muted, marginBottom: 26 }}>Decision logs exist at three moments in every EXD engagement. They are not bureaucracy — they are the shared record that means no one has to rely on memory, and no one gets blamed for decisions they did not make alone.</P>
      <div className="decision-log-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, marginBottom: 28 }}>
        {DECISION_LOGS.map(dl => (
          <div key={dl.id} style={{ background: T.white, border: `1px solid ${T.border}`, borderRadius: 14, padding: "20px 22px" }}>
            <div style={{ fontFamily: ff, fontSize: 24, fontWeight: 700, color: T.teal, marginBottom: 3 }}>{dl.n}</div>
            <div style={{ fontFamily: ff, fontSize: 16, fontWeight: 700, color: T.navy, marginBottom: 3 }}>{dl.title}</div>
            <div style={{ fontFamily: ff, fontSize: 11, color: T.light, marginBottom: 10, textTransform: "uppercase", letterSpacing: ".05em" }}>{dl.when}</div>
            <div style={{ fontFamily: ff, fontSize: 12, fontWeight: 600, color: T.muted, marginBottom: 5 }}>What gets documented:</div>
            <Bul items={dl.what} />
            <div style={{ fontFamily: ff, fontSize: 12, fontWeight: 600, color: T.navy, marginBottom: 5, marginTop: 10 }}>Example:</div>
            <P s={{ fontSize: 13, color: T.muted, fontStyle: "italic", marginBottom: 12 }}>{dl.example}</P>
            <button onClick={() => { setTab(dl.link.tab); setActiveStage(dl.link.stage); }}
              style={{ fontFamily: ff, fontSize: 13, fontWeight: 600, color: T.teal, background: "none", border: `1px solid ${T.teal}44`, borderRadius: 8, padding: "6px 14px", cursor: "pointer" }}>
              {dl.link.label}
            </button>
          </div>
        ))}
      </div>
      <Label>Standard decision log template</Label>
      <pre style={{ fontFamily: "monospace", fontSize: 13, background: "#f5f5f0", padding: "14px 18px", borderRadius: 8, overflowX: "auto", lineHeight: 1.6, color: T.text, whiteSpace: "pre-wrap", marginBottom: 22 }}>{`DECISION LOG
──────────────────────────────────────────
Project: [Name]
Log type: #1 Filter Gate / #2 Handoff / #3 Build vs Design
Date: [DD/MM/YYYY]
Decision makers: [Names and roles]

Context:
[What situation triggered this decision point?]

Decision made:
[What was decided?]

Alternatives considered:
[What else was considered and why was it not chosen?]

Rationale:
[Why was this decision made? What evidence or constraints drove it?]

Trade-offs accepted:
[What are we accepting by making this decision?]

Who was informed:
[Who knows about this decision?]

Signed: [Names and roles]`}</pre>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Box type="info" label="Why documentation matters">
          <P s={{ fontSize: 15, marginBottom: 0 }}>Decisions made in conversations are invisible to anyone who was not in the room. Documentation makes decisions visible, reviewable, and learnable. When something goes wrong, the log shows what was decided and why.</P>
        </Box>
        <Box type="amber" label="Not about blame">
          <P s={{ fontSize: 15, marginBottom: 0 }}>Decision logs protect everyone — including the designer who was asked to skip discovery, the product manager who approved a workaround, and the UX manager who signed off on a difficult call.</P>
        </Box>
      </div>
    </div>
  );
}

const ALL_PATHWAYS = [
  { id: "dualtrack", label: "Dual-track Discovery", color: "#6d28d9", bg: "#f5f3ff", badge: "#7c3aed", badgeText: "#fff" },
  { id: "discovery", label: "Squad Work — Discovery", color: "#92400e", bg: "#fffbf0", badge: "#d97706", badgeText: "#fff" },
  { id: "delivery", label: "Squad Work — Delivery", color: T.teal, bg: "#f0faf7", badge: T.teal, badgeText: "#fff" },
  { id: "designsystem", label: "Self-serve / Existing Components", color: "#1e40af", bg: "#eff6ff", badge: "#1e40af", badgeText: "#fff" },
];

const DUALTRACK_WORKFLOW = [
  { id: "dt1", phase: "p1", pathway: "dualtrack", label: "Identify strategic need", desc: "Cross-channel problem visible in multiple squad backlogs or strategic planning.", roles: ["service", "srmgr", "uxmgr"], inputs: ["Squad backlogs", "Strategic plan"], outputs: ["Problem statement", "Sponsorship confirmed"], opsLink: { tab: "dualtrack", stage: "strategic", label: "Strategic Intake in Dual-track tab" } },
  { id: "dt2", phase: "p2", pathway: "dualtrack", label: "Scope + existing research", desc: "Review what is already known. Avoid duplicating research. Define gaps.", roles: ["service", "uxd", "ba"], inputs: ["Existing research", "Analytics"], outputs: ["Research gap list", "Scope definition"], opsLink: { tab: "dualtrack", stage: "scope2", label: "Scope Investigation in Dual-track tab" } },
  { id: "dt3", phase: "p3", pathway: "dualtrack", label: "Form cross-functional team", desc: "Assemble representatives from each affected squad. Service Design leads.", roles: ["service", "uxd", "content", "ba", "product"], inputs: ["Stakeholder map"], outputs: ["Core team formed", "Cadence agreed"], opsLink: { tab: "dualtrack", stage: "formteam", label: "Form Team in Dual-track tab" } },
  { id: "dt4", phase: "p4", pathway: "dualtrack", label: "Service-level research", desc: "Cross-channel interviews and synthesis. Multiple touchpoints, not just one product.", roles: ["service", "uxd", "content"], inputs: ["Research approach", "Recruited participants"], outputs: ["Synthesis notes", "Cross-channel themes"], opsLink: { tab: "dualtrack", stage: "research2", label: "Service Research in Dual-track tab" } },
  { id: "dt5", phase: "p5", pathway: "dualtrack", label: "Service blueprint", desc: "Map customer journey against backstage processes. Reveals systemic causes of pain.", roles: ["service", "uxd", "ba"], inputs: ["Research synthesis"], outputs: ["Service blueprint", "Updated journey maps"], opsLink: { tab: "dualtrack", stage: "blueprint", label: "Service Blueprint in Dual-track tab" } },
  { id: "dt6", phase: "p6", pathway: "dualtrack", label: "Allocate to squad backlogs", desc: "Opportunities prioritised and allocated. Some require cross-squad coordination.", roles: ["service", "uxmgr", "srmgr", "product"], inputs: ["Service blueprint", "Opportunity list"], outputs: ["Squad backlog items", "Monitoring framework"], opsLink: { tab: "dualtrack", stage: "opportunities", label: "Identify Opportunities in Dual-track tab" } },
];

const ALL_ACTIVITIES = [...DUALTRACK_WORKFLOW, ...WORKFLOW_ACTIVITIES];

function ActivityDrawer({ activity, onClose, setView, setOpsTab }) {
  if (!activity) return null;
  const pw = ALL_PATHWAYS.find(p => p.id === activity.pathway) || PATHWAYS.find(p => p.id === activity.pathway);
  const ph = PHASES.find(p => p.id === activity.phase);
  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div style={{ position: "fixed", top: 0, right: 0, width: "min(560px, 42vw)", height: "100vh", background: "#fff", boxShadow: "-4px 0 32px rgba(0,0,0,.14)", zIndex: 201, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        <div style={{ background: T.navy, padding: "22px 28px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexShrink: 0, borderLeft: `4px solid ${pw?.badge || T.teal}` }}>
          <div>
            <div style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "#5ce0b8", marginBottom: 4 }}>Activity detail</div>
            <h2 style={{ fontFamily: ff, fontSize: 20, fontWeight: 700, color: "#fff", margin: 0, lineHeight: 1.2 }}>{activity.label}</h2>
            <div style={{ fontFamily: ff, fontSize: 12, color: "rgba(255,255,255,.55)", marginTop: 4 }}>{pw?.label} · {ph?.label}</div>
          </div>
          <button className="close-btn" onClick={onClose} style={{ background: "rgba(255,255,255,.08)", border: "none", color: "#fff", width: 34, height: 34, borderRadius: "50%", cursor: "pointer", fontFamily: ff, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginLeft: 16 }}>×</button>
        </div>
        <div style={{ padding: "24px 28px", flex: 1 }}>
          <Tags rs={activity.roles} />
          <P>{activity.desc}</P>
          {activity.inputs && <><H3 mt={16}>Inputs</H3><Bul items={activity.inputs} /></>}
          {activity.outputs && <><H3 mt={12}>Outputs</H3><Bul items={activity.outputs} /></>}
          {activity.opsLink && (
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: `1px solid ${T.border}` }}>
              <div style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: T.teal, marginBottom: 8 }}>Connected to Operations Manual</div>
              <button onClick={() => { setView("ops"); setOpsTab(activity.opsLink.tab); onClose(); }}
                style={{ fontFamily: ff, fontSize: 13, fontWeight: 600, color: T.teal, background: T.infoBg, border: `1px solid ${T.teal}33`, borderRadius: 8, padding: "8px 16px", cursor: "pointer" }}>
                {activity.opsLink.label} →
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function WorkflowView({ activeActivity, setActiveActivity, setView, setOpsTab }) {
  const activity = ALL_ACTIVITIES.find(a => a.id === activeActivity);
  const COL_W = 220;
  const totalW = PHASES.length * COL_W;

  return (
    <div>
      <div style={{ marginBottom: 6 }}><span style={{ fontFamily: ff, fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: T.teal }}>Section 2</span></div>
      <H2>UX Team End-to-End Workflow</H2>
      <P s={{ color: T.muted, marginBottom: 24 }}>Six phases, four work pathways, and all activities from intake to delivery. Click any activity card to see the full detail and how it connects to the Operations Manual.</P>
      <div style={{ display: "flex", gap: 14, marginBottom: 20, flexWrap: "wrap" }}>
        {ALL_PATHWAYS.map(pw => (
          <div key={pw.id} style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: pw.badge }} />
            <span style={{ fontFamily: ff, fontSize: 13, color: T.muted }}>{pw.label}</span>
          </div>
        ))}
      </div>

      {/* Scrollable diagram */}
      <div style={{ overflowX: "auto", marginBottom: 28, border: `1px solid ${T.border}`, borderRadius: 14, overflow: "auto" }}>
        <div style={{ minWidth: 160 + totalW, display: "grid", gridTemplateColumns: `160px repeat(${PHASES.length}, 1fr)` }}>
          {/* Phase header row — label cell */}
          <div style={{ background: T.navy, padding: "0 14px", display: "flex", alignItems: "center" }}>
            <span style={{ fontFamily: ff, fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "rgba(255,255,255,.35)" }}>Pathway</span>
          </div>
          {/* Phase header row — phase cells */}
          {PHASES.map(ph => (
            <div key={ph.id} id={ph.id} style={{ padding: "14px 12px", borderLeft: "1px solid rgba(255,255,255,.08)", background: T.navy, minWidth: COL_W }}>
              <div style={{ fontFamily: ff, fontSize: 9, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "#5ce0b8", marginBottom: 3 }}>Phase {ph.n}</div>
              <div style={{ fontFamily: ff, fontSize: 12, fontWeight: 600, color: "#fff", lineHeight: 1.3 }}>{ph.label}</div>
            </div>
          ))}

          {/* Pathway rows */}
          {ALL_PATHWAYS.map(pw => (
            <Fragment key={pw.id}>
              {/* Label cell */}
              <div style={{ background: T.navy, borderTop: "1px solid rgba(255,255,255,.06)", padding: "12px 14px", display: "flex", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: pw.badge, flexShrink: 0 }} />
                  <span style={{ fontFamily: ff, fontSize: 11, fontWeight: 600, color: "#fff", lineHeight: 1.3, opacity: 0.85 }}>{pw.label}</span>
                </div>
              </div>
              {/* Phase cells */}
              {PHASES.map(ph => {
                const acts = ALL_ACTIVITIES.filter(a => a.phase === ph.id && a.pathway === pw.id);
                return (
                  <div key={ph.id} style={{ padding: "8px", borderLeft: `1px solid ${T.border}`, borderTop: `1px solid ${T.border}`, minHeight: 120, minWidth: COL_W, background: pw.bg }}>
                    {acts.map(act => (
                      <div key={act.id} className="activity-card" onClick={() => setActiveActivity(activeActivity === act.id ? null : act.id)}
                        style={{ background: activeActivity === act.id ? T.white : "rgba(255,255,255,.85)", border: `1px solid ${activeActivity === act.id ? pw.color : T.border}`, borderLeft: `3px solid ${pw.badge}`, borderRadius: 8, padding: "10px 11px", marginBottom: 6, cursor: "pointer", transition: "all .15s", minHeight: 80 }}>
                        <div style={{ fontFamily: ff, fontSize: 12, fontWeight: 700, color: T.navy, lineHeight: 1.3, marginBottom: 5 }}>{act.label}</div>
                        <div style={{ fontFamily: ff, fontSize: 11, color: T.muted, lineHeight: 1.45, marginBottom: 6 }}>{act.desc.length > 80 ? act.desc.slice(0, 80) + "…" : act.desc}</div>
                        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                          {act.roles.slice(0, 3).map(r => <span key={r} style={{ fontFamily: ff, fontSize: 10, fontWeight: 600, padding: "2px 6px", borderRadius: 100, background: ROLES[r]?.bg, color: ROLES[r]?.c }}>{ROLES[r]?.l}</span>)}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </Fragment>
          ))}

          {/* Studio cadence row — label cell */}
          <div style={{ background: T.navy, borderTop: "2px solid rgba(255,255,255,.12)", padding: "8px 14px", display: "flex", alignItems: "center", minHeight: 44 }}>
            <span style={{ fontFamily: ff, fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,.4)", textTransform: "uppercase", letterSpacing: ".06em" }}>Studio Cadence</span>
          </div>
          {/* Studio cadence row — phase cells */}
          {PHASES.map(ph => {
            const cadence = STUDIO_CADENCE.filter(c => c.phase === ph.id);
            return (
              <div key={ph.id} style={{ padding: "8px", borderLeft: `1px solid ${T.border}`, borderTop: `2px solid ${T.border}`, minWidth: COL_W, background: T.navyBg }}>
                {cadence.map((c, i) => (
                  <div key={i} style={{ fontFamily: ff, padding: "6px 8px", background: "rgba(12,28,56,.07)", borderRadius: 6, marginBottom: 4 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: T.navy }}>{c.label}</div>
                    <div style={{ fontSize: 11, color: T.muted, marginTop: 2, lineHeight: 1.4 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <H3 mt={12}>Phase overview</H3>
      <div className="phase-overview-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginTop: 14 }}>
        {[
          { phase: "Phase 1", title: "Input & Planning", desc: "Work enters the studio. Continuous discovery keeps the team informed. Resources are allocated to squads. The team aligns on what is coming." },
          { phase: "Phase 2", title: "Designer Decision", desc: "The designer reviews what is known and decides the right approach. Discovery? Delivery? Self-serve? This decision is documented." },
          { phase: "Phase 3", title: "Filter Gate", desc: "Three questions determine the pathway. If discovery is skipped, the decision is documented with trade-offs. This is Decision Log #1." },
          { phase: "Phase 4", title: "Design & Iteration", desc: "UX and Content co-design. Quick iteration testing loops during delivery. Discovery research runs in parallel for the next cycle." },
          { phase: "Phase 5", title: "Test & Validate", desc: "Moderated usability testing for discovery. Quick unmoderated testing for delivery. Post-delivery benchmarking quarterly." },
          { phase: "Phase 6", title: "Deliver, QA & Docs", desc: "Design handoff, QA review, accessibility check, design system updates. Decision logs completed. The cycle closes and the next begins." },
        ].map((ph, i) => (
          <div key={i} style={{ background: T.white, border: `1px solid ${T.border}`, borderRadius: 12, padding: "16px 18px" }}>
            <div style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: T.teal, marginBottom: 5 }}>{ph.phase}</div>
            <div style={{ fontFamily: ff, fontSize: 14, fontWeight: 700, color: T.navy, marginBottom: 7 }}>{ph.title}</div>
            <P s={{ fontSize: 13, color: T.muted, marginBottom: 0, lineHeight: 1.6 }}>{ph.desc}</P>
          </div>
        ))}
      </div>

      <ActivityDrawer activity={activity} onClose={() => setActiveActivity(null)} setView={setView} setOpsTab={setOpsTab} />
    </div>
  );
}

// ── Journey Map Example View ──────────────────────────────────────────────────

const JM_STAGES = [
  {
    id: 1, label: "Receive renewal notice", channel: "Email",
    emotion: { label: "Cautious", pct: 65, color: "#f59e0b" },
    actions: [
      { text: "Opens renewal email on mobile", note: "6/9 opened on phone first" },
      { text: "Scans for price", note: "Eye-tracking: price is first fixation" },
      { text: "Clicks 'Review your renewal' CTA", note: "3/9 went to My RAA directly" },
    ],
    thinking: [
      { text: '"Has my premium gone up?"', pax: "P1,P3,P5,P7,P8" },
      { text: '"Do I need to do anything or auto-renew?"', pax: "P2,P4,P8" },
      { text: '"What am I covered for again?"', pax: "P9" },
    ],
  },
  {
    id: 2, label: "Review current policy", channel: "Web (My RAA)",
    emotion: { label: "Uncertain", pct: 50, color: "#f59e0b" },
    actions: [
      { text: "Logs into My RAA", note: "2/9 reset password" },
      { text: "Navigates to policy summary", note: "Most via top nav, 2 used search" },
      { text: "Scans vehicle and address details", note: "Looking for changes" },
      { text: "Checks coverage and excess", note: "4/9 didn't know their excess" },
    ],
    thinking: [
      { text: '"Is everything the same as last year?"', pax: "P1,P2,P5,P7" },
      { text: '"Did they update my address? I moved."', pax: "P3" },
      { text: '"What is my excess again?"', pax: "P4,P6,P8,P9" },
    ],
  },
  {
    id: 3, label: "Update personal details", channel: "Web (My RAA)",
    emotion: { label: "Frustrated", pct: 17, color: "#ef4444" },
    dropOff: "34%",
    actions: [
      { text: "Clicks 'Update details'", note: "Clear CTA, no issues" },
      { text: "Empty vehicle form presented", note: "7/9 reacted negatively" },
      { text: "Attempts to fill from memory", note: "Only 2/9 had rego" },
      { text: "Abandons form", note: "34% funnel drop-off" },
      { text: "Most don't return same session", note: "Return within 24hrs: 41%" },
    ],
    thinking: [
      { text: '"Why re-enter this? You already have my details."', pax: "P1–P9 (7/9)" },
      { text: '"I don\'t have my rego memorised."', pax: "P1,P4,P5,P8" },
      { text: '"I\'ll come back when I find my papers."', pax: "P3,P5,P8" },
    ],
  },
  {
    id: 4, label: "Review quote + compare", channel: "Web + external",
    emotion: { label: "Weighing up", pct: 41, color: "#f59e0b" },
    actions: [
      { text: "Reviews updated premium", note: "Scroll straight to number" },
      { text: "Looks for coverage details", note: "5/9 unsure what they pay for" },
      { text: "Opens competitor tabs", note: "6/9 opened at least one" },
      { text: "Checks for loyalty discount", note: "Only 1/9 found it" },
    ],
    thinking: [
      { text: '"Good deal or am I being lazy?"', pax: "P1,P3,P5,P7" },
      { text: '"What am I getting for this price?"', pax: "P2,P4,P6,P9" },
      { text: '"Years with RAA — any benefit?"', pax: "P5,P8" },
    ],
  },
  {
    id: 5, label: "Confirm + pay", channel: "Web (My RAA)",
    emotion: { label: "Relieved", pct: 75, color: "#10b981" },
    actions: [
      { text: "Selects payment (most saved card)", note: "7/9 had card on file" },
      { text: "Looks for review step", note: "4/9 expected summary" },
      { text: "Confirms renewal", note: "Quick for those who got here" },
      { text: "Gets confirmation email", note: "Checked immediately by 5/9" },
    ],
    thinking: [
      { text: '"Done for another year."', pax: "P1,P5,P7" },
      { text: '"Did I check everything? No review step."', pax: "P2,P4,P6,P9" },
      { text: '"Hope details are right."', pax: "P3,P8" },
    ],
  },
];

const JM_METRICS = [
  { label: "Email open rate", value: "72%", trend: "stable" },
  { label: "Click-through rate", value: "48%", trend: "up" },
  { label: "Policy page CSAT", value: "3.1/5", trend: "down" },
  { label: "Task completion rate", value: "58%", trend: "down" },
  { label: "Form CSAT", value: "1.8/5", trend: "down" },
  { label: "Quote-to-payment", value: "61%", trend: "stable" },
  { label: "Payment completion", value: "94%", trend: "stable" },
  { label: "Post-renewal NPS", value: "+32", trend: "down" },
];

function TrendIcon({ trend }) {
  if (trend === "up") return <span style={{ color: "#10b981", fontWeight: 700 }}>↑</span>;
  if (trend === "down") return <span style={{ color: "#ef4444", fontWeight: 700 }}>↓</span>;
  return <span style={{ color: "#94a3b8", fontWeight: 700 }}>→</span>;
}

function EmotionBar({ pct, color }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ flex: 1, height: 6, background: "#e2e8f0", borderRadius: 3 }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 3 }} />
      </div>
      <span style={{ fontFamily: ff, fontSize: 11, fontWeight: 600, color, minWidth: 30 }}>{pct}%</span>
    </div>
  );
}

function JourneyMapExampleView({ onBack }) {
  return (
    <div>
      <button onClick={onBack} style={{ fontFamily: ff, fontSize: 13, fontWeight: 600, color: T.teal, background: "none", border: `1px solid ${T.border}`, borderRadius: 8, padding: "7px 14px", cursor: "pointer", marginBottom: 24, display: "flex", alignItems: "center", gap: 6 }}>← Back</button>
      <div style={{ marginBottom: 4 }}><span style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: T.teal }}>Discovery · Journey map example</span></div>
      <h2 style={{ fontFamily: ff, fontSize: 28, fontWeight: 700, color: T.navy, marginBottom: 6, lineHeight: 1.2 }}>Quote to buy — renewal flow</h2>
      <p style={{ fontFamily: ff, fontSize: 14, color: T.muted, marginBottom: 28, lineHeight: 1.5 }}>Living journey map · 9 interviews + funnel analytics + NPS + CSAT · Last updated May 2026</p>

      {/* Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 28 }}>
        {JM_METRICS.map((m, i) => (
          <div key={i} style={{ background: T.white, border: `1px solid ${T.border}`, borderRadius: 10, padding: "12px 14px" }}>
            <div style={{ fontFamily: ff, fontSize: 11, color: T.muted, marginBottom: 4 }}>{m.label}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontFamily: ff, fontSize: 20, fontWeight: 700, color: T.navy }}>{m.value}</span>
              <TrendIcon trend={m.trend} />
            </div>
          </div>
        ))}
      </div>

      {/* Emotion curve header */}
      <div style={{ background: T.white, border: `1px solid ${T.border}`, borderRadius: 12, padding: "16px 20px", marginBottom: 24 }}>
        <div style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: T.muted, marginBottom: 10 }}>Emotion curve</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {JM_STAGES.map(s => (
            <div key={s.id}>
              <div style={{ fontFamily: ff, fontSize: 12, fontWeight: 600, color: s.dropOff ? "#ef4444" : T.navy, marginBottom: 6 }}>{s.emotion.label}{s.dropOff && <span style={{ fontFamily: ff, fontSize: 10, fontWeight: 700, background: "#fee2e2", color: "#ef4444", borderRadius: 4, padding: "1px 5px", marginLeft: 5 }}>↓ Drop-off {s.dropOff}</span>}</div>
              <EmotionBar pct={s.emotion.pct} color={s.emotion.color} />
            </div>
          ))}
        </div>
      </div>

      {/* Stage table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}>
          <thead>
            <tr>
              {JM_STAGES.map(s => (
                <th key={s.id} style={{ fontFamily: ff, fontSize: 13, fontWeight: 700, color: s.dropOff ? "#ef4444" : T.navy, background: s.dropOff ? "#fff5f5" : T.navyBg, border: `1px solid ${T.border}`, padding: "12px 14px", textAlign: "left", verticalAlign: "top" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: T.teal, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>Stage {s.id}</div>
                  {s.label}
                  {s.dropOff && <div style={{ fontSize: 11, fontWeight: 700, color: "#ef4444", marginTop: 4 }}>DROP-OFF {s.dropOff}</div>}
                </th>
              ))}
            </tr>
            <tr>
              {JM_STAGES.map(s => (
                <td key={s.id} style={{ fontFamily: ff, fontSize: 12, fontWeight: 600, color: T.muted, background: T.white, border: `1px solid ${T.border}`, padding: "8px 14px", textTransform: "uppercase", letterSpacing: ".04em" }}>{s.channel}</td>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Actions */}
            <tr>
              <td colSpan={5} style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, color: T.teal, background: T.infoBg, border: `1px solid ${T.border}`, padding: "6px 14px", textTransform: "uppercase", letterSpacing: ".06em" }}>Actions</td>
            </tr>
            <tr>
              {JM_STAGES.map(s => (
                <td key={s.id} style={{ fontFamily: ff, fontSize: 13, color: T.text, background: T.white, border: `1px solid ${T.border}`, padding: "12px 14px", verticalAlign: "top" }}>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {s.actions.map((a, i) => (
                      <li key={i} style={{ marginBottom: 8, lineHeight: 1.45 }}>
                        <div style={{ fontWeight: 500 }}>{a.text}</div>
                        {a.note && <div style={{ fontSize: 11, color: T.muted, marginTop: 2, fontStyle: "italic" }}>{a.note}</div>}
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
            {/* Thinking */}
            <tr>
              <td colSpan={5} style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, color: "#7c3aed", background: "#f5f3ff", border: `1px solid ${T.border}`, padding: "6px 14px", textTransform: "uppercase", letterSpacing: ".06em" }}>Thinking</td>
            </tr>
            <tr>
              {JM_STAGES.map(s => (
                <td key={s.id} style={{ fontFamily: ff, fontSize: 13, color: T.text, background: "#fefcff", border: `1px solid ${T.border}`, padding: "12px 14px", verticalAlign: "top" }}>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {s.thinking.map((t, i) => (
                      <li key={i} style={{ marginBottom: 8, lineHeight: 1.45 }}>
                        <div style={{ fontStyle: "italic", color: T.text }}>{t.text}</div>
                        <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{t.pax}</div>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Service Blueprint Example View ────────────────────────────────────────────

const SB_STAGES = [
  {
    id: 1, label: "Receive renewal notice",
    frontstage: ["Opens email on mobile", "Scans for price change", "Clicks CTA to My RAA"],
    backstage: ["Campaign system sends automated email 30 days before expiry", "Policy system provides premium amount", "No year-on-year comparison calculated"],
    support: ["Email platform: Salesforce Marketing Cloud", "Policy database", "No API connection between old and new premium"],
    pain: { text: "Email system has current premium but no comparison logic. Year-on-year calc would require a new data join.", level: "amber" },
  },
  {
    id: 2, label: "Review current policy",
    frontstage: ["Logs into My RAA", "Navigates to policy summary", "Checks vehicle and address details"],
    backstage: ["Authentication via SSO", "Policy API serves summary data", "No change-detection logic exists"],
    support: ["Identity platform", "Policy microservice", "Content managed in CMS — no diff capability"],
    pain: { text: "Policy page renders current state only. No mechanism to highlight what changed from last year — the system doesn't store previous-year snapshots for comparison.", level: "amber" },
  },
  {
    id: 3, label: "Update personal details",
    frontstage: ["Clicks update details", "Presented with empty form", "Attempts to fill from memory", "Abandons"],
    backstage: ["Form component renders without pre-fill", "Policy data exists in backend but not passed to form", "No save-draft capability", "Session timeout: 15 min"],
    support: ["Web platform — no pre-fill API integration", "Policy system data available but not exposed", "No draft storage service exists"],
    pain: { text: "Biggest backstage failure. The data exists in the policy system but the web platform doesn't call the pre-fill API because it was never built. This single missing integration causes 34% drop-off.", level: "red" },
  },
  {
    id: 4, label: "Review quote + compare",
    frontstage: ["Reviews premium amount", "Looks for coverage breakdown", "Opens competitor tabs", "Searches for loyalty discount"],
    backstage: ["Quote engine calculates premium", "Loyalty discount applied but not surfaced in UI", "No comparison feature exists"],
    support: ["Quote calculation engine", "Loyalty rules engine — discount exists, UI doesn't show it", "No competitor comparison capability"],
    pain: { text: "Loyalty discount is calculated and applied but the UI layer doesn't surface it. The member doesn't know they're getting a discount. A display issue, not a logic issue.", level: "amber" },
  },
  {
    id: 5, label: "Confirm + pay",
    frontstage: ["Selects saved payment method", "No review step shown", "Confirms renewal", "Receives confirmation email"],
    backstage: ["Payment gateway processes transaction", "Policy system updates renewal date", "Confirmation email triggered automatically", "No review step in the flow architecture"],
    support: ["Payment gateway: Stripe", "Policy update service", "Email automation", "Stepper component has no review variant"],
    pain: { text: "No review step because the stepper component doesn't have a review variant. This is a design system gap — the component needs a new variant, not a custom build.", level: "amber" },
  },
];

function ServiceBlueprintExampleView({ onBack }) {
  return (
    <div>
      <button onClick={onBack} style={{ fontFamily: ff, fontSize: 13, fontWeight: 600, color: "#1e40af", background: "none", border: `1px solid ${T.border}`, borderRadius: 8, padding: "7px 14px", cursor: "pointer", marginBottom: 24, display: "flex", alignItems: "center", gap: 6 }}>← Back</button>
      <div style={{ marginBottom: 4 }}><span style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "#1e40af" }}>Dual-track · Service blueprint example</span></div>
      <h2 style={{ fontFamily: ff, fontSize: 28, fontWeight: 700, color: T.navy, marginBottom: 6, lineHeight: 1.2 }}>Service blueprint — QTB renewal flow</h2>
      <p style={{ fontFamily: ff, fontSize: 14, color: T.muted, marginBottom: 20, lineHeight: 1.5 }}>Backstage systems and processes supporting the member journey · May 2026</p>

      <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderLeft: "3px solid #1e40af", borderRadius: "0 8px 8px 0", padding: "12px 16px", marginBottom: 28, fontFamily: ff, fontSize: 14, color: "#1e3a8a", lineHeight: 1.6 }}>
        The journey map (frontstage member experience) is documented separately. This blueprint focuses on the backstage: the systems, processes, and people that support each stage.
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 1000 }}>
          {/* Stage headers */}
          <thead>
            <tr>
              <th style={{ fontFamily: ff, fontSize: 12, fontWeight: 700, color: T.muted, background: T.navyBg, border: `1px solid ${T.border}`, padding: "10px 14px", textAlign: "left", width: 120 }}>Layer</th>
              {SB_STAGES.map(s => (
                <th key={s.id} style={{ fontFamily: ff, fontSize: 13, fontWeight: 700, color: T.navy, background: T.navyBg, border: `1px solid ${T.border}`, padding: "10px 14px", textAlign: "left" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: T.teal, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 3 }}>Stage {s.id}</div>
                  {s.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Frontstage */}
            <tr>
              <td style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, color: T.teal, background: T.infoBg, border: `1px solid ${T.border}`, padding: "8px 14px", verticalAlign: "middle", textTransform: "uppercase", letterSpacing: ".05em" }}>Frontstage<br/><span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0, fontSize: 10, color: T.muted }}>Customer actions</span></td>
              {SB_STAGES.map(s => (
                <td key={s.id} style={{ fontFamily: ff, fontSize: 13, background: T.infoBg + "88", border: `1px solid ${T.border}`, padding: "12px 14px", verticalAlign: "top" }}>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {s.frontstage.map((f, i) => <li key={i} style={{ marginBottom: 5, paddingLeft: 12, position: "relative", color: T.text, lineHeight: 1.45 }}><span style={{ position: "absolute", left: 0, top: 7, width: 5, height: 5, borderRadius: "50%", background: T.teal }} />{f}</li>)}
                  </ul>
                </td>
              ))}
            </tr>
            {/* Line of visibility */}
            <tr>
              <td colSpan={6} style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, color: T.navy, background: T.navy, border: "none", padding: "6px 14px", textAlign: "center", letterSpacing: ".1em", textTransform: "uppercase", color: "#5ce0b8" }}>— — — LINE OF VISIBILITY — — —</td>
            </tr>
            {/* Backstage */}
            <tr>
              <td style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, color: "#92400e", background: "#fffbf0", border: `1px solid ${T.border}`, padding: "8px 14px", verticalAlign: "middle", textTransform: "uppercase", letterSpacing: ".05em" }}>Backstage<br/><span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0, fontSize: 10, color: T.muted }}>Staff + system actions</span></td>
              {SB_STAGES.map(s => (
                <td key={s.id} style={{ fontFamily: ff, fontSize: 13, background: "#fffbf0", border: `1px solid ${T.border}`, padding: "12px 14px", verticalAlign: "top" }}>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {s.backstage.map((b, i) => <li key={i} style={{ marginBottom: 5, paddingLeft: 12, position: "relative", color: T.text, lineHeight: 1.45 }}><span style={{ position: "absolute", left: 0, top: 7, width: 5, height: 5, borderRadius: "50%", background: "#d97706" }} />{b}</li>)}
                  </ul>
                </td>
              ))}
            </tr>
            {/* Support processes */}
            <tr>
              <td style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, color: "#1e40af", background: "#eff6ff", border: `1px solid ${T.border}`, padding: "8px 14px", verticalAlign: "middle", textTransform: "uppercase", letterSpacing: ".05em" }}>Support<br/><span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0, fontSize: 10, color: T.muted }}>Systems + processes</span></td>
              {SB_STAGES.map(s => (
                <td key={s.id} style={{ fontFamily: ff, fontSize: 13, background: "#eff6ff", border: `1px solid ${T.border}`, padding: "12px 14px", verticalAlign: "top" }}>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {s.support.map((sp, i) => <li key={i} style={{ marginBottom: 5, paddingLeft: 12, position: "relative", color: T.text, lineHeight: 1.45 }}><span style={{ position: "absolute", left: 0, top: 7, width: 5, height: 5, borderRadius: "50%", background: "#1e40af" }} />{sp}</li>)}
                  </ul>
                </td>
              ))}
            </tr>
            {/* Line of internal interaction */}
            <tr>
              <td colSpan={6} style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, background: "#374151", border: "none", padding: "6px 14px", textAlign: "center", letterSpacing: ".1em", textTransform: "uppercase", color: "#d1d5db" }}>— — — LINE OF INTERNAL INTERACTION — — —</td>
            </tr>
            {/* Pain points */}
            <tr>
              <td style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, color: "#991b1b", background: "#fff5f5", border: `1px solid ${T.border}`, padding: "8px 14px", verticalAlign: "middle", textTransform: "uppercase", letterSpacing: ".05em" }}>Backstage<br/>pain points</td>
              {SB_STAGES.map(s => (
                <td key={s.id} style={{ fontFamily: ff, fontSize: 13, background: s.pain.level === "red" ? "#fff5f5" : "#fef9ec", border: `1px solid ${s.pain.level === "red" ? "#fca5a5" : "#e8c547"}`, padding: "12px 14px", verticalAlign: "top" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
                    <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>{s.pain.level === "red" ? "🔴" : "🟠"}</span>
                    <span style={{ color: s.pain.level === "red" ? "#7f1d1d" : "#92400e", lineHeight: 1.55 }}>{s.pain.text}</span>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginTop: 28 }}>
        {[
          { label: "Key finding", text: "The biggest service failure is at stage 3: member data exists in the policy system but the web platform never calls the pre-fill API. A single backend integration would eliminate 34% drop-off.", color: "#ef4444", bg: "#fff5f5" },
          { label: "Relationship to journey map", text: "The journey map shows what. This blueprint shows why: which systems, processes, and missing integrations cause those experiences.", color: "#1e40af", bg: "#eff6ff" },
          { label: "Action", text: "Pre-fill API integration is now a delivery item in the Motor squad backlog. Stepper review variant is a design system update.", color: T.teal, bg: T.infoBg },
        ].map((c, i) => (
          <div key={i} style={{ background: c.bg, border: `1px solid ${c.color}33`, borderLeft: `3px solid ${c.color}`, borderRadius: "0 10px 10px 0", padding: "16px 18px" }}>
            <div style={{ fontFamily: ff, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", color: c.color, marginBottom: 8 }}>{c.label}</div>
            <p style={{ fontFamily: ff, fontSize: 14, color: T.text, lineHeight: 1.6, margin: 0 }}>{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
