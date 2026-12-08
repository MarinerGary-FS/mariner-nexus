import { ViewTransition, type ReactNode } from "react";

/** Pairs a project's frame on Home or Work with the opening of its transformation record. */
export function ProjectMorph({ children, project }: { children: ReactNode; project: string }) {
  return <ViewTransition default="none" name={`project-${project}`} share="mn-project-morph">{children}</ViewTransition>;
}
