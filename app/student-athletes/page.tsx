import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/foundation/Container";
import { MarkClip } from "@/components/motion/MarkClip";
import { ProjectIdentityBoundary } from "@/components/work/ProjectIdentityBoundary";
import { SiteWalk } from "@/components/work/SiteWalk";
import { getPublishedProject } from "@/content/projects";
import { clientFontVariables } from "@/lib/client-fonts";
import { createMetadata } from "@/lib/seo";

/* DEC-059: student-athlete recruiting sites, approved by Leo 2026-12-08 from the doc
   "Student-athlete sites: proposed page". Jacob Mariner's live site is the only proof. */
export const metadata: Metadata = createMetadata({ title: "Student-athlete recruiting websites", description: "Recruiting-first websites for student athletes: film first, every fact tied to its source, and built to grow each season.", path: "/student-athletes", image: "/og/student-athletes", imageAlt: "Mariner Nexus student-athlete recruiting websites." });

const scattered = ["Highlight film", "Game posts", "Team announcements", "Rosters", "Track databases", "Event graphics", "Academics", "Coach emails"];
const gets = [
  { t: "Recruiting-first opening", d: "School, program, position, class year and contact in the first view." },
  { t: "Film in order", d: "The best cut leads. Camp and game film follow, each with its original source." },
  { t: "Facts with sources", d: "Stats, results and recognition labelled by who published them. Nothing inferred." },
  { t: "Academics, honestly", d: "GPA and context presented clearly, with self-reported items marked as such." },
  { t: "Adult-managed contact", d: "Recruiting, media and general inquiries go to a parent or guardian, not to the athlete directly." },
  { t: "Built to grow", d: "The structure takes new seasons, events and film without rebuilding the site." },
];
const steps = [
  { t: "Consultation", d: "Tell us about the athlete, the sport and the goals." },
  { t: "Gather", d: "We collect film, results, rosters and academics, and label each by its source." },
  { t: "Build", d: "A site designed around the athlete, phone first." },
];

export default function StudentAthletesPage() {
  const jacob = getPublishedProject("jacob-mariner");
  return <div className={`mn-corporate-page mn-environment-light mn-sa ${clientFontVariables}`}>
    <section aria-labelledby="sa-title" className="mn-sa-arrival" data-navigation-context="Experience"><Container>
      <p className="mn-kicker">For student athletes and their families</p>
      <h1 id="sa-title">One place where a recruiter sees the athlete, the film and the facts.</h1>
      <p className="mn-sa-lead">We build recruiting-first sites for student athletes: film first, every claim tied to its source, and room to grow every season.</p>
      <div className="mn-sa-actions"><Link className="mn-sa-cta" href="/start?for=student-athlete">Request a consultation <span aria-hidden="true">→</span></Link><a className="mn-sa-secondary" href="#sa-proof">See a live example <span aria-hidden="true">↓</span></a></div>
    </Container></section>

    <section aria-labelledby="sa-problem" className="mn-sa-problem"><Container><div className="mn-sa-split">
      <div><p className="mn-kicker">The problem</p><h2 id="sa-problem">An athlete’s story is scattered.</h2><p>Film lives on one account, results on another, roster details somewhere else, academics in an email. A coach with a few minutes has to piece it together, and older posts get mistaken for current ones.</p></div>
      <div className="mn-sa-scatter" aria-label="Where an athlete's information usually lives"><ul>{scattered.map((s) => <li key={s}>{s}</li>)}</ul><p className="mn-sa-into"><span aria-hidden="true">↓</span> One record, one link to send.</p></div>
    </div></Container></section>

    <section aria-labelledby="sa-gets" className="mn-sa-gets" data-navigation-context="Systems"><Container>
      <p className="mn-kicker">What the athlete gets</p><h2 id="sa-gets">Everything a coach needs, in the order they need it.</h2>
      <ol>{gets.map((g, i) => <li key={g.t}><span>{String(i + 1).padStart(2, "0")}</span><h3>{g.t}</h3><p>{g.d}</p></li>)}</ol>
    </Container></section>

    {jacob?.media.siteWalk ? <div className="mn-sa-proof" id="sa-proof"><ProjectIdentityBoundary experience={jacob.experienceProfile} identity={jacob.visualIdentity} project={jacob.slug} variant="record">
      <section aria-labelledby="sa-proof-title" className="mn-sa-proof__head"><Container><p className="mn-sa-proof__kicker">Live example · Jacob Mariner</p><h2 id="sa-proof-title">A Class of 2028 athlete’s film, results and recruiting paths in one place.</h2><Link href="/work/jacob-mariner">See the full record <span aria-hidden="true">→</span></Link></Container></section>
      <SiteWalk capture={jacob.media.siteWalk} capturedOn="8 December 2026" clientName={jacob.clientName} liveUrl={jacob.liveUrl} />
    </ProjectIdentityBoundary></div> : null}

    <section aria-labelledby="sa-how" className="mn-sa-how"><Container>
      <p className="mn-kicker">How it works</p><h2 id="sa-how">Three steps from scattered to ready.</h2>
      <ol>{steps.map((s, i) => <li key={s.t}><span>{String(i + 1).padStart(2, "0")}</span><h3>{s.t}</h3><p>{s.d}</p></li>)}</ol>
    </Container></section>

    <section aria-labelledby="sa-honest" className="mn-sa-honest"><Container><div className="mn-sa-split">
      <div><p className="mn-kicker">What we will not do</p><h2 id="sa-honest">No inflated numbers. No promises a website can’t keep.</h2></div>
      <div><p>We don’t invent statistics, round up results or present self-reported facts as verified. A great site helps a coach see the athlete clearly. It does not guarantee an offer, a roster spot or a scholarship.</p><p>Contact runs through a parent or guardian, and we leave out home addresses, schedules and other details that would locate the athlete.</p></div>
    </div></Container></section>

    <section aria-labelledby="sa-close" className="mn-corporate-close mn-environment-dark mn-sa-close" data-navigation-context="Begin"><Container>
      <MarkClip className="mn-mark-close" clip="close-dark" mode="scrub" />
      <h2 id="sa-close">Have a student athlete who deserves a page like this?</h2>
      <p>Tell us about the athlete and we’ll set up a consultation.</p>
      <Link className="mn-sa-cta" href="/start?for=student-athlete">Request a consultation <span aria-hidden="true">→</span></Link>
    </Container></section>
  </div>;
}
