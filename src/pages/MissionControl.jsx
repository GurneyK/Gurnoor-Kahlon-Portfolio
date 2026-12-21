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

const project = projects.find((p) => p.slug === "mission-control");

const agents = [
  ["Forecast Drift", "Live", "Compares each weekly forecast pull with the locked yearly plan. Flags materials whose next-year total moved more than 15% or 30%, and why."],
  ["Supplier Commit", "Pilot", "Checks every morning that suppliers confirmed our purchase orders, and that stock lasts until the goods arrive."],
  ["ASN Risk", "Next", "Will watch shipments, pickups and receipts for late or short deliveries."],
];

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
        <Figure src={signin} caption="Sign-in, showing the agents and how they connect." />
      </FigureGrid>

      <Section eyebrow="Try it" title="Live and clickable">
        <p>
          This is the same front end, running on fictional data. Any access
          code signs you in. Try Forecast Drift, open a material, or step
          through the supplier replay.
        </p>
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
