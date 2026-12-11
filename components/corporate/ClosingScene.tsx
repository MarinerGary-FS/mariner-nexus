import Link from "next/link";
import type { ReactNode } from "react";
import { MarkClip, type MarkClipName } from "@/components/motion/MarkClip";

/*
 * One closing scene for every page (DEC-073): the mark at full presence beside the words,
 * then one primary action and quiet secondary links. Pages differ only in tone and copy.
 */

type ClosingSceneProps = {
  kicker: string;
  title: ReactNode;
  lead: ReactNode;
  /** The filled primary action. Pass a custom element (e.g. TrackedStartLink) or an href and label. */
  primary: ReactNode | { href: string; label: string };
  links?: { href: string; label: string }[];
  note?: string;
  tone?: "dark" | "silver" | "light";
  context: string;
  id?: string;
};

const isLinkSpec = (v: unknown): v is { href: string; label: string } =>
  typeof v === "object" && v !== null && "href" in v && "label" in v;

export const CLOSING_PRIMARY = "mn-closing__primary";

export function ClosingScene({ kicker, title, lead, primary, links = [], note, tone = "dark", context, id }: ClosingSceneProps) {
  const clip: MarkClipName = tone === "dark" ? "close-dark" : "close-light";
  const toneClass = tone === "dark" ? "mn-environment-dark" : tone === "silver" ? "mn-environment-silver" : "";
  return (
    <section aria-labelledby={id} className={`mn-closing ${toneClass}`.trim()} data-navigation-context={context}>
      <div className="mn-container mn-closing__inner">
        <MarkClip className="mn-mark-close mn-closing__mark" clip={clip} mode="scrub" />
        <div className="mn-closing__copy">
          <p className="mn-kicker">{kicker}</p>
          <h2 id={id}>{title}</h2>
          <p className="mn-closing__lead">{lead}</p>
          <div className="mn-closing__actions">
            {isLinkSpec(primary) ? <Link className={CLOSING_PRIMARY} href={primary.href}>{primary.label} <span aria-hidden="true">→</span></Link> : primary}
            {links.length > 0 && <div className="mn-closing__links">{links.map((l) => <Link className="mn-section-link" href={l.href} key={l.href}>{l.label}</Link>)}</div>}
          </div>
          {note && <small className="mn-closing__note">{note}</small>}
        </div>
      </div>
    </section>
  );
}
