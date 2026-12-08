import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/foundation/Container";
import { ExternalProjectLink } from "@/components/work/ExternalProjectLink";
import type { ProjectIntelligenceRecord, ProjectRecord } from "@/content/projects/types";

/*
 * DEC-057 — A transformation record told in four beats: Before, The idea, What we built, What changed.
 * Same facts as the record data; nothing new is claimed. The client's identity carries every beat.
 */

export function Beat({ number, name, id, children, tone = "base" }: { number: string; name: string; id: string; children: ReactNode; tone?: "base" | "strong" | "inverse" }) {
  return (
    <section aria-labelledby={`${id}-title`} className="mn-beat" data-beat={id} data-tone={tone}>
      <Container>
        <p className="mn-beat__marker"><span>{number}</span>{name}</p>
        {children}
      </Container>
    </section>
  );
}

function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} rel="noreferrer" target="_blank">{children} <span aria-hidden="true">↗</span><span className="mn-sr-only"> (opens the source in a new tab)</span></a>;
}

export function JacobBefore({ project, record }: { project: ProjectRecord; record: ProjectIntelligenceRecord }) {
  return (
    <Beat id="before" name="Before" number="01">
      <div className="mn-beat__grid">
        <div className="mn-beat__copy">
          <h2 id="before-title">{record.challengeHeading}</h2>
          <p>{project.situation}</p>
        </div>
        <div className="mn-beat-scatter">
          <p className="mn-beat__label">Where the information lived</p>
          <ul>{record.fragmentedSources.map((source) => <li key={source}>{source}</li>)}</ul>
        </div>
      </div>
    </Beat>
  );
}

function LedgerRow({ e }: { e: ProjectIntelligenceRecord["evidence"][number] }) {
  return (
    <li>
      <p className="mn-beat-ledger__class">{e.sourceClass}<time dateTime={e.sourceDate.dateTime}>{e.sourceDate.label}</time></p>
      <p className="mn-beat-ledger__claim"><strong>{e.label}</strong> {e.value}</p>
      <SourceLink href={e.sourceUrl}>{e.sourceLabel}</SourceLink>
    </li>
  );
}

export function JacobIdea({ project, record }: { project: ProjectRecord; record: ProjectIntelligenceRecord }) {
  return (
    <Beat id="idea" name="The idea" number="02" tone="strong">
      <div className="mn-beat__grid">
        <div className="mn-beat__copy">
          <h2 id="idea-title">{project.presentation.strategyHeading}</h2>
          <p>{project.objective}</p>
        </div>
        <div className="mn-beat-ladder">
          <p className="mn-beat__label">Every claim is classed by where it came from</p>
          <ol>{record.verificationClasses.map((c, i) => <li key={c}><span>{String(i + 1).padStart(2, "0")}</span>{c}</li>)}</ol>
        </div>
      </div>
      <ol className="mn-beat-moves">{project.strategy.map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, "0")}</span><p>{s}</p></li>)}</ol>
    </Beat>
  );
}

export function JacobBuilt({ project, record, walk }: { project: ProjectRecord; record: ProjectIntelligenceRecord; walk: ReactNode }) {
  const operating = record.architectureLayers.filter((l) => l.state === "operating");
  const future = record.architectureLayers.find((l) => l.state === "future");
  return (
    <>
      <Beat id="built" name="What we built" number="03">
        <div className="mn-beat__copy mn-beat__copy--wide">
          <h2 id="built-title">{project.presentation.experienceHeading}</h2>
          <p>{project.presentation.experienceIntro}</p>
        </div>
      </Beat>
      {walk}
      <section aria-label="Inside the live site" className="mn-beat mn-beat--continued" data-tone="base">
        <Container>
          <div className="mn-beat-proofs">
            {[{ m: record.media.film, c: "Film leads, and each cut keeps its original source." }, { m: record.media.provenance, c: "The current run says what was published and what was not inferred." }, { m: record.media.performance, c: "Recognition keeps its team-published label." }].map(({ m, c }) => (
              <figure key={m.src}><Image alt={m.alt} height={m.height} loading="lazy" sizes="(max-width: 767px) 92vw, 30vw" src={m.src} width={m.width} /><figcaption>{c}</figcaption></figure>
            ))}
          </div>
          <div className="mn-beat__grid mn-beat__grid--ledger">
            <div className="mn-beat__copy">
              <h3>{record.provenanceHeading}</h3>
              <p>{record.provenanceIntro}</p>
            </div>
            <div>
              <ol className="mn-beat-ledger">{record.evidence.slice(0, 4).map((e) => <LedgerRow e={e} key={e.label} />)}</ol>
              {record.evidence.length > 4 ? <details className="mn-beat-future mn-beat-more"><summary><span>{record.evidence.length - 4} more sources</span><span aria-hidden="true">+</span></summary><ol className="mn-beat-ledger">{record.evidence.slice(4).map((e) => <LedgerRow e={e} key={e.label} />)}</ol></details> : null}
            </div>
          </div>
          <div className="mn-beat-layers">
            <p className="mn-beat__label">Operating now</p>
            <ol>{operating.map((l, i) => <li key={l.name}><span>{String(i + 1).padStart(2, "0")}</span><strong>{l.name}</strong><p>{l.summary}</p></li>)}</ol>
            {future ? (
              <details className="mn-beat-future">
                <summary><span>Future architecture · not operating now</span><span aria-hidden="true">+</span></summary>
                <p>{future.summary} Nothing below is presented as working today.</p>
                <ul>{record.futureState.map((f) => <li key={f}>{f}</li>)}</ul>
              </details>
            ) : null}
          </div>
        </Container>
      </section>
    </>
  );
}

export function JacobChanged({ project, record }: { project: ProjectRecord; record: ProjectIntelligenceRecord }) {
  return (
    <Beat id="changed" name="What changed" number="04" tone="inverse">
      <blockquote className="mn-beat-quote" data-long={project.transformation.length > 170} id="changed-title">{project.transformation}</blockquote>
      <div className="mn-beat-compare">
        <article><h3>Before: an athlete website</h3><ul>{record.traditionalWebsite.map((i) => <li key={i}>{i}</li>)}</ul></article>
        <article><h3>Now: a living athlete record</h3><ul>{record.intelligencePlatform.map((i) => <li key={i}>{i}</li>)}</ul></article>
      </div>
      <div className="mn-beat-close">
        <p>Our role: {project.presentation.roles.join(" · ")}.</p>
        <p>No fabricated metrics. The live site is the proof.</p>
        <ExternalProjectLink href={project.liveUrl}>{project.presentation.liveCta}</ExternalProjectLink>
      </div>
    </Beat>
  );
}

/* DEC-058: Leo's ask — invite families with a student athlete to a consultation. */
export function StudentAthleteOffer() {
  return (
    <section aria-labelledby="athlete-offer-title" className="mn-beat mn-athlete-offer" data-tone="strong">
      <Container>
        <div className="mn-beat__grid">
          <div className="mn-beat__copy">
            <p className="mn-beat__label">For families and athletes</p>
            <h2 id="athlete-offer-title">Have a student athlete who deserves a page like this?</h2>
          </div>
          <div className="mn-athlete-offer__body">
            <p>We build recruiting-first sites that lead with film, keep every claim tied to its source, and grow with each season. Tell us about the athlete and we’ll set up a consultation.</p>
            <div className="mn-athlete-offer__links"><Link className="mn-athlete-offer__cta" href="/start?for=student-athlete">Request a consultation <span aria-hidden="true">→</span></Link><Link className="mn-athlete-offer__more" href="/student-athletes">How it works for student athletes</Link></div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* DEC-057 for every other record: the same four beats from the record's own fields. */
export function RecordBefore({ project }: { project: ProjectRecord }) {
  return (
    <Beat id="before" name="Before" number="01">
      <div className="mn-beat__grid">
        <div className="mn-beat__copy">
          <h2 id="before-title">{project.presentation.situationHeading}</h2>
          <p>{project.situation}</p>
        </div>
        <div className="mn-beat-client">
          <p className="mn-beat__label">The client</p>
          <p>{project.client}</p>
        </div>
      </div>
    </Beat>
  );
}

export function RecordIdea({ project }: { project: ProjectRecord }) {
  return (
    <Beat id="idea" name="The idea" number="02" tone="strong">
      <div className="mn-beat__grid">
        <div className="mn-beat__copy">
          <h2 id="idea-title">{project.presentation.objectiveHeading}</h2>
          <p>{project.objective}</p>
        </div>
        <div className="mn-beat-ladder">
          <p className="mn-beat__label">{project.presentation.strategyHeading}</p>
          <ol>{project.strategy.map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, "0")}</span>{s}</li>)}</ol>
        </div>
      </div>
    </Beat>
  );
}

export function RecordBuilt({ project, walk }: { project: ProjectRecord; walk: ReactNode }) {
  return (
    <>
      <Beat id="built" name="What we built" number="03">
        <div className="mn-beat__copy mn-beat__copy--wide">
          <h2 id="built-title">{project.presentation.experienceHeading}</h2>
          <p>{project.presentation.experienceIntro}</p>
        </div>
        <ol className="mn-beat-journey" aria-label="The visitor's path">{project.presentation.journey.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, "0")}</span>{step}</li>)}</ol>
      </Beat>
      {walk}
      <section aria-label="Inside the work" className="mn-beat mn-beat--continued" data-tone="base">
        <Container>
          <div className="mn-beat-built">
            <figure className="mn-beat-built__shot"><Image alt={project.media.card.alt} height={project.media.card.height} loading="lazy" sizes="(max-width: 767px) 92vw, 44vw" src={project.media.card.src} width={project.media.card.width} /></figure>
            <div>
              <p className="mn-beat__label">The experience</p>
              <ul className="mn-beat-list">{project.experience.map((e) => <li key={e}>{e}</li>)}</ul>
            </div>
          </div>
          <div className="mn-beat__grid mn-beat__grid--ledger">
            <div className="mn-beat__copy">
              <h3>{project.presentation.systemsHeading}</h3>
              <p>{project.presentation.systemsIntro}</p>
            </div>
            <ol className="mn-beat-ledger mn-beat-ledger--plain">{project.systems.map((s, i) => <li key={s}><p className="mn-beat-ledger__class">{String(i + 1).padStart(2, "0")}</p><p className="mn-beat-ledger__claim">{s}</p></li>)}</ol>
          </div>
        </Container>
      </section>
    </>
  );
}

export function RecordChanged({ project }: { project: ProjectRecord }) {
  return (
    <Beat id="changed" name="What changed" number="04" tone="inverse">
      <blockquote className="mn-beat-quote" data-long={project.transformation.length > 170} id="changed-title">{project.transformation}</blockquote>
      <div className="mn-beat-close">
        <p>Our role: {project.presentation.roles.join(" · ")}.</p>
        <p>No fabricated metrics. The live site is the proof.</p>
        <ExternalProjectLink href={project.liveUrl}>{project.presentation.liveCta}</ExternalProjectLink>
      </div>
    </Beat>
  );
}
