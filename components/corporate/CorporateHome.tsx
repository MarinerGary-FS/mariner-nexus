import { Container } from "@/components/foundation/Container";
import { Grid } from "@/components/foundation/Grid";
import { MarkClip } from "@/components/motion/MarkClip";
import { SystemsFilm } from "@/components/systems/SystemsFilm";
import { NexusExperience } from "@/components/nexus/NexusExperience";
import { TrackedStartLink } from "@/components/inquiry/TrackedStartLink";
import { WhatAreYouBuilding } from "@/components/home/WhatAreYouBuilding";
import { DisciplineTrack } from "@/components/home/DisciplineTrack";
import { HorizontalRail, Panel } from "@/components/home/HorizontalRail";

export default function CorporateHome() {
  return (
    <div className="mn-corporate-home mn-environment-light">
      <HorizontalRail
        labels={["Start", "Your project", "Disciplines", "Beneath", "Systems", "Nexus", "Begin"]}
        movements={["The surface", "The surface", "Beneath the surface", "Beneath the surface", "Beneath the surface", "The architecture", "Back to the surface"]}
      >
      <Panel>
      <section className="mn-home-arrival" data-navigation-context="Corporate">
        <Container>
          <Grid>
            <div className="mn-home-arrival-title">
              <div className="mn-signal-line" />
              <p className="mn-kicker">Mariner Nexus</p>
              <h1>We build intelligent digital systems.</h1>
            </div>
            <div className="mn-home-arrival-intro">
              <p>We design connected digital environments where experience, operation, information, and intelligence work as one architecture.</p>
              <div className="mn-home-actions">
                <a href="#explore">Explore Mariner Nexus</a>
                <TrackedStartLink source="hero">Start a Project</TrackedStartLink>
              </div>
            </div>
          </Grid>
        </Container>
        <MarkClip className="mn-home-arrival-mark" clip="arrival-light" mode="play" priority />
      </section>

      </Panel>

      <Panel><WhatAreYouBuilding /></Panel>

      <Panel hold><DisciplineTrack inline /></Panel>

      <Panel>
      <section className="mn-home-systems" data-navigation-context="Systems">
        <div className="mn-systems-descent">
          <Container>
            <Grid>
              <div className="mn-systems-descent-heading">
                <p className="mn-kicker">Experience → Systems → Intelligence</p>
                <h2>What becomes possible after the interface?</h2>
              </div>
              <p>A polished interaction creates attention. A connected operation determines what that attention can become.</p>
            </Grid>
          </Container>
        </div>
      </section>
      </Panel>

      <Panel hold>
      <section className="mn-home-systems" data-navigation-context="Systems">
        <div className="mn-systems-depth mn-environment-dark">
          <SystemsFilm />
        </div>
      </section>
      </Panel>

      <Panel auto>
      <section className="mn-home-nexus mn-environment-dark" data-navigation-context="Nexus">
        <Container>
          <Grid>
            <div className="mn-nexus-heading">
              <p className="mn-kicker">The Nexus</p>
              <h2>Different objectives require different digital architectures.</h2>
            </div>
            <div className="mn-nexus-intro">
              <p>What are you trying to create?</p>
              <p>Choose an objective. The same core disciplines will reorganize around a different human and organizational need.</p>
            </div>
          </Grid>
          <NexusExperience />
        </Container>
      </section>

      </Panel>

      <Panel>
      <section className="mn-home-release-conversion" data-navigation-context="Corporate">
        <Container>
          <MarkClip className="mn-mark-close" clip="close-light" mode="scrub" />
          <Grid>
            <p className="mn-kicker">Possibility</p>
            <div className="mn-release-question">
              <h2>What could yours become?</h2>
            </div>
            <div className="mn-release-decision">
              <p>Bring us the objective. We’ll help determine what needs to exist around it.</p>
              <TrackedStartLink source="final_conversion">Start a Project <span aria-hidden="true">→</span></TrackedStartLink>
              <small>You do not need to have the solution figured out.</small>
            </div>
          </Grid>
        </Container>
      </section>
      </Panel>
      </HorizontalRail>
    </div>
  );
}
