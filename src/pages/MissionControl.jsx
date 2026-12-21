import CaseStudyLayout, { Section, Figure, FigureGrid, Reveal } from "../components/CaseStudyLayout.jsx";
import DesktopFrame from "../components/DesktopFrame.jsx";
import { projects } from "../data/projects.js";

import workspace from "../assets/dmp/workspace.png";
import panes from "../assets/dmp/panes.png";
import fd from "../assets/dmp/fd.png";
import fdBreakdown from "../assets/dmp/fd-breakdown.png";
import material from "../assets/dmp/material.png";
import supplierCommit from "../assets/dmp/supplier-commit.png";
import fdDark from "../assets/dmp/fd_dark.png";
import signin from "../assets/dmp/signin.png";
import asn from "../assets/dmp/asn.png";
import asnLine from "../assets/dmp/asn-line.png";
import asnTimeline from "../assets/dmp/asn-timeline.png";
import ask from "../assets/dmp/ask.png";
import tour from "../assets/dmp/tour.png";

const project = projects.find((p) => p.slug === "mission-control");

const agents = [
  ["Forecast Drift", "Live", "Compares each weekly forecast pull with the locked yearly plan. Flags materials whose next-year total moved more than 15% or 30%, and why."],
  ["Supplier Commit", "Pilot", "Checks every morning that suppliers confirmed our purchase orders, and that stock lasts until the goods arrive."],
  ["ASN Risk", "Pilot", "Follows every order line still on its way. Works out the chance it lands late, and whether that stops a plant."],
];

const terms = [
  ["Material", "An ingredient or a piece of packaging, like an oil or a bottle cap. Plants turn materials into finished products."],
  ["Purchase order (PO)", "Our order to a supplier. Each line is one material, one amount and one date."],
  ["Shipment notice (ASN)", "The supplier's message that the goods have left, with what is on the truck."],
  ["Goods receipt (GR)", "The moment the plant books the delivery into SAP. Until then the stock doesn't count."],
  ["Safety stock", "The cushion a plant keeps so a small delay doesn't stop production."],
  ["Yearly plan (MRF)", "The locked forecast for next year. Weekly pulls are measured against it."],
];

const flows = [
  ["asn", "Will it arrive in time?", "ASN Risk, from the morning list to a decision on one late PO line."],
  ["weekly", "Weekly forecast review", "Forecast Drift: which forecast changes matter this week, and why."],
  ["supplier", "Morning supplier check", "Supplier Commit: did suppliers confirm what we ordered?"],
  ["material", "One material, three agents", "Follow one material from its forecast to the plant's dock."],
  ["pattern", "Pattern or one-off?", "A carrier's record: is today's problem a habit?"],
];

const tourUrl = (id) => `${projects.find((p) => p.slug === "mission-control").liveUrl}?tour=${id}`;

function Flows() {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      {flows.map(([id, title, desc]) => (
        <a
          key={id}
          href={tourUrl(id)}
          target="_blank"
          rel="noreferrer"
          className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-paper-mute)]"
        >
          <p className="text-base font-semibold text-[var(--color-paper)]">{title}</p>
          <p className="mt-1 text-sm text-[var(--color-paper-mute)]">{desc}</p>
          <p className="mt-3 text-sm font-medium text-[var(--color-paper)] group-hover:underline">Try this flow ↗</p>
        </a>
      ))}
    </div>
  );
}

const rules = [
  ["A person decides", "Agents flag, explain and suggest. Nothing is sent and nothing is written back to SAP."],
  ["Evidence next to every claim", "Each cause shows its facts and the date of its data."],
  ["Confidence from code", "How sure a cause is comes from checks on the data, never from the AI."],
  ["Honest about data", "Every figure is tagged: from the export, worked out, simulated, or not available yet."],
];

function Cards({ items, cols = "sm:grid-cols-2" }) {
  return (
    <div className={`mt-6 grid gap-3 ${cols}`}>
      {items.map(([title, tag, desc]) => (
        <div
          key={title}
          className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
        >
          <p className="text-base font-semibold text-[var(--color-paper)]">
            {title}
            {desc && (
              <span className="ml-2 text-xs font-medium uppercase tracking-wide text-[var(--color-paper-mute)]">{tag}</span>
            )}
          </p>
          <p className="mt-1 text-sm text-[var(--color-paper-mute)]">{desc || tag}</p>
        </div>
      ))}
    </div>
  );
}

export default function MissionControl() {
  return (
    <CaseStudyLayout project={project}>
      <Section eyebrow="Overview" title="The problem">
        <p>
          A material planner looks after about a thousand materials: the
          ingredients and packaging that go into finished products. Three AI
          agents now watch different parts of that supply chain. Each one
          finds real risks. But a planner can't open three tools every
          morning and join the dots in their head. Mission Control is the one
          place where those signals meet, ranked, explained and tied to the
          material they affect.
        </p>
        <Cards items={agents} cols="sm:grid-cols-3" />
      </Section>

      <Section eyebrow="Plain language" title="Six words you'll see">
        <p>
          Supply chain tools are full of acronyms. These six cover almost
          everything on the screens below.
        </p>
        <Cards items={terms} cols="sm:grid-cols-2 lg:grid-cols-3" />
      </Section>

      <Section eyebrow="Ground rules" title="What the product will and won't do">
        <p>
          The business set clear limits for the first release, and I designed
          every screen around them. They turned out to be the most useful
          design constraints on the project.
        </p>
        <Cards items={rules} />
      </Section>

      <Section eyebrow="Key Decision" title="Risk first, not a queue of everything">
        <p>
          My first prototype was an inbox: work through the list, decide on
          each item. The business pushed back. About 2,700 materials move
          past the threshold every week, and they wanted a strategic view of
          where the risk sits, not a to-do list. So the page now opens on the
          materials that feed the most finished goods, grouped into risk
          buckets you can click to filter, with breakdowns by plant,
          category, brand and family.
        </p>
      </Section>

      <Figure
        src={fd}
        size="wide"
        caption="Forecast Drift: five risk buckets, this week at a glance, and the breakdown by plant. Every filter lives in the URL, so a view can be shared."
      />

      <Section eyebrow="Key Decision" title="Show the working, not just the answer">
        <p>
          After the first demo, the forecasting team asked for definitions
          built into the tool. A number nobody can check doesn't get used.
          So every number has three levels of explanation: hover it to see the
          formula, open the info card for what it is and where the data
          comes from, or open "How to read this page" for the full glossary.
          On a material, the likely causes sit next to their evidence and a
          confidence level that comes from tests in code.
        </p>
      </Section>

      <FigureGrid>
        <Figure src={material} caption="A material: the change against plan, key insights worked out in code, and notes that carry over week to week." />
        <Figure src={fdBreakdown} caption="Code changes and early signals, so a code swap isn't read as one material dropping and another appearing." />
      </FigureGrid>

      <Section eyebrow="Key Decision" title="One workspace, in the planner's order">
        <p>
          The home page became the planner's day. Today's numbers on top,
          then the orders to work, then their materials with every agent's
          signal on one row. Pick a material and three panes open below: the
          story of the order, the risk across the plant network, and the
          decision. When agents compete, the order is set by a rule: settle a
          date change first, because it restarts the supplier's
          confirmation, then chase the supplier.
        </p>
      </Section>

      <Figure
        src={workspace}
        size="wide"
        caption="The Workspace: today in six numbers, orders to work, and the planner's materials across agents."
      />
      <Figure
        src={panes}
        size="wide"
        caption="The selected material in three panes: material story, network risk, and the decision with its suggested option first."
      />

      <Section eyebrow="Key Decision" title="Test the agent against a replay">
        <p>
          Supplier Commit was still a pilot, so its screens had to work
          before live confirmations arrived. I built a replay of fourteen
          mornings, so the team could step day by day and check every case
          against an answer key before trusting it.
        </p>
      </Section>

      <Figure
        src={supplierCommit}
        size="wide"
        caption="This morning's supplier check: cases by severity, a day-by-day replay, and every figure tagged by where it came from."
      />

      <Section eyebrow="Key Decision" title="Will it arrive in time? Two questions, two scores">
        <p>
          ASN Risk follows every PO line that is still on its way. The team's
          first screens showed one risk score, and planners kept asking the
          same thing: late for whom? A truck two days late is fine if the
          plant has two weeks of stock. So I split it into two questions.
          GR lateness asks whether the receipt will land after the PO date
          plus a tolerance. Production impact asks whether stock drops below
          safety stock before it lands. Both are worked out in code from the
          carrier's latest arrival date and the plant's stock, never by the
          AI, and the list opens on the lines that would stop a plant.
        </p>
      </Section>

      <Figure
        src={asn}
        size="wide"
        caption="ASN Risk: the two scores as clickable buckets, tolerance settings the planner controls, and the PO lines sorted by production impact."
      />

      <Section eyebrow="Key Decision" title="Put the dates on one line">
        <p>
          A late delivery is a story told in dates: when the supplier
          confirmed, when the truck should have come, when it will arrive,
          and when the plant runs out. On a PO line those dates share one
          timeline. Below them sit the chance the receipt is posted by each
          day, and the plant's stock with and without this delivery. You can
          see the gap at a glance, then pick an option, copy a draft to the
          right person, and record the decision.
        </p>
      </Section>

      <FigureGrid>
        <Figure src={asnLine} caption="A PO line: the verdict in one sentence, then delivery, impact and quantity, and how far the shipment has got." />
        <Figure src={asnTimeline} caption="The date timeline: every event on one scale, the receipt forecast, and projected stock against safety stock." />
      </FigureGrid>

      <Section eyebrow="Key Decision" title="Help where people get stuck">
        <p>
          New planners and visiting managers kept asking the same questions:
          what does this number mean, where do I find that supplier, what
          should I do first. So there is an Ask button in the bottom right of
          every screen. It knows which page and material you're on, answers
          in plain words, and takes you straight to the right place. It only
          reads. Nothing is sent or changed, and every number it quotes comes
          from the same checks as the page.
        </p>
      </Section>

      <FigureGrid>
        <Figure src={ask} caption="Ask, on a PO line: it knows the material and plant, explains the flag, and suggests the next question." />
        <Figure src={tour} caption="A guided flow walks the real screens one step at a time, and picks up where you left off." />
      </FigureGrid>

      <Section eyebrow="Process" title="Designing alongside a moving target">
        <p>
          The direction changed three times in the first month: from a
          review queue, to a hub, to a strategic risk tool. I worked from
          weekly reviews with the forecasting, planning and UX leads, and
          kept my questions to the few we couldn't answer ourselves, each
          with a proposed default. Every change went through a regression
          check of 237 screen states, at laptop and desktop widths and in
          dark mode, before anyone saw it.
        </p>
      </Section>

      <FigureGrid>
        <Figure src={fdDark} caption="Dark mode, with every text pair checked for WCAG AA contrast." />
        <Figure src={signin} caption="Sign-in, with the agents, how they connect, and a guided flow for anyone new." />
      </FigureGrid>

      <Section eyebrow="Try it" title="Live and clickable">
        <p>
          This is the same front end, running on fictional data. Any access
          code signs you in. New to supply chain? Pick a guided flow below.
          Each one takes about a minute and opens the live app with a short
          walkthrough of the real screens.
        </p>
        <Flows />
      </Section>

      <Reveal className="mt-10">
        <DesktopFrame src={project.liveUrl} title="Mission Control, live" label="gurneyk.github.io/DMP-Showcase" />
      </Reveal>

      <Section eyebrow="Outcome" title="Where this landed">
        <p>
          The screens set the layout and flows for the engineering team's
          production build, which kept its own data and logic. Everything
          shown here is a portfolio copy: plants, suppliers, brands,
          materials and figures are all fictional or randomised. The rules,
          structure and interaction design are the real product's.
        </p>
      </Section>
    </CaseStudyLayout>
  );
}
