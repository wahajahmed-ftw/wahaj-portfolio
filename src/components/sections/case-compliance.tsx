import { ComplianceIso } from "@/components/compliance-iso";
import { Reveal } from "@/components/reveal";
import { ScrollSteps } from "@/components/scroll-steps";

function Figure() {
  return (
    <div className="relative">
      <figure className="desk-blue rounded-edge border-2 border-ink bg-white p-4 sm:p-5">
        <ComplianceIso />
        <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[11px] text-pretty text-muted">
          fig. 3: what happens to a risky line before anyone outside gets to
          read it.
        </figcaption>
      </figure>
      <span className="stamp scene-stamp absolute -bottom-6 right-7 sm:-bottom-[18px] sm:right-6">
        a person decides
      </span>
    </div>
  );
}

export function CaseCompliance() {
  return (
    <section className="py-section">
      <div className="shell">
        <ScrollSteps
          sceneClass="scene-cmp"
          header={
            <Reveal>
              <p className="font-mono text-small text-blue">case file 03</p>
              <h2 className="mt-2 max-w-[17ch] text-title">
                Catching the line that shouldn&apos;t go out
              </h2>
              <p className="mt-4 font-mono text-small text-muted">
                Next.js, PostgreSQL, TypeScript, AI agents
              </p>
            </Reveal>
          }
          figure={<Figure />}
          steps={[
            {
              title: "One line can spoil the whole call.",
              body: (
                <p>
                  Clients read transcripts of interviews with industry experts.
                  Nearly all of it is fine to share. Then one sentence turns
                  out to be inside information, or says just enough to work out
                  who the expert is, and it has to be caught before the
                  transcript goes out.
                </p>
              ),
            },
            {
              title: "So the AI has to bring proof.",
              body: (
                <p>
                  A quick first pass reads every line and flags the risky ones.
                  A research agent then tries to show that each claim was
                  already public, using web search, SEC filings and the
                  company&apos;s own documents. It has to find a dated quote
                  from before the call. If it can&apos;t, the line stays
                  flagged.
                </p>
              ),
            },
            {
              title: "Then two more agents try to break it.",
              body: (
                <p>
                  They read the cleaned-up copy the way a client would. One
                  tries to name the expert&apos;s employer, and the other looks
                  for anything that still isn&apos;t public. What they find can
                  only make the review stricter. They have no way to clear a
                  line.
                </p>
              ),
            },
            {
              title: "A person has the last word.",
              body: (
                <p>
                  The reviewer goes through the suggestions and accepts,
                  changes or rejects each one. Nothing leaves until they
                  approve the copy. The AI does the reading and the digging, so
                  they can spend their time on the decisions.
                </p>
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}
