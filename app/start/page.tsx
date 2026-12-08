import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/foundation/Container";
import { InquiryExperience } from "@/components/inquiry/InquiryExperience";
import { MarkClip } from "@/components/motion/MarkClip";
import { workIndexProjects } from "@/content/projects";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({ title: "Start a Project", description: "Tell Mariner Nexus what you are trying to create, change, or connect.", path: "/start" });

/*
 * ML-03E — Start (DEC-055). The homepage's last scene: the mark at rest, the inquiry held on its own surface,
 * an honest account of what happens after Submit, and the finished work as proof.
 * The inquiry form, its Google Workspace persistence and the email notification are unchanged.
 */
const nextSteps = [
  { title: "Your objective is recorded", body: "What you share is stored as a project record in our workspace, exactly as you wrote it." },
  { title: "We review it first", body: "We read it closely and think about what may need to exist around it before we reach out." },
  { title: "We continue the conversation", body: "We contact you directly to understand the objective further. No sales sequence, no newsletter enrollment." },
];

const proof = workIndexProjects.flatMap((entry) => entry.project && entry.media.desktop ? [{
  slug: entry.slug,
  name: entry.name,
  src: entry.media.desktop,
  alt: entry.project.media.desktop.alt,
  surface: entry.project.visualIdentity.surface,
  text: entry.project.visualIdentity.text,
}] : []);

export default function StartPage() {
  return <div className="mn-start-page mn-environment-light">
    <section className="mn-start-arrival">
      <Container>
        <div className="mn-start-arrival__copy">
          <div className="mn-signal-line" />
          <p className="mn-kicker">Start a Project</p>
          <h1>What are you trying to create?</h1>
          <p>You don’t need to arrive with the solution figured out. Clients do not need to speak technology. They need to communicate their vision.</p>
        </div>
      </Container>
      <MarkClip className="mn-start-arrival__mark" clip="arrival-light" mode="play" priority />
    </section>

    <section aria-label="Start a project inquiry" className="mn-inquiry-section mn-start-inquiry">
      <Container>
        <div className="mn-start-inquiry__grid">
          <aside className="mn-start-next">
            <p className="mn-kicker">A thoughtful beginning</p>
            <p className="mn-start-next__lead">Bring us the objective. We’ll help determine what needs to exist around it.</p>
            <h2 className="mn-start-next__title">What happens after you send it</h2>
            <ol>
              {nextSteps.map((step, index) => <li key={step.title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></li>)}
            </ol>
            <p className="mn-start-next__terms">No service selection. No budget gate. No marketing enrollment.</p>
            <a href="mailto:info@marinernexus.com">Prefer email? info@marinernexus.com</a>
          </aside>
          <div className="mn-start-form-surface"><InquiryExperience /></div>
        </div>
      </Container>
    </section>

    <section aria-labelledby="start-proof-title" className="mn-start-proof">
      <Container>
        <div className="mn-start-proof__head"><p className="mn-kicker">Started the same way</p><h2 id="start-proof-title">Every one of these began with an objective, not a specification.</h2></div>
        <ul>
          {proof.map((item) => <li key={item.slug} style={{ "--p-surface": item.surface, "--p-text": item.text } as CSSProperties}>
            <Link href={`/work/${item.slug}`}>
              <span className="mn-start-proof__shot"><Image alt={item.alt} fill loading="lazy" sizes="(max-width: 767px) 80vw, 18vw" src={item.src} /></span>
              <span className="mn-start-proof__name">{item.name} <span aria-hidden="true">→</span></span>
            </Link>
          </li>)}
        </ul>
      </Container>
    </section>
  </div>;
}
