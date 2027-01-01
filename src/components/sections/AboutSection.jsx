import Container from "../common/Containers";
import SectionHeading from "../common/SectionHeading";
import siteConfig from "../../data/siteConfig";

function AboutSection() {
  const { founder } = siteConfig;

  return (
    <section className="yc-section yc-section--white" id="about">
      <Container>
        <div className="yc-about-grid">
          <div>
            <SectionHeading
              eyebrow="About YOICOLE.TECH"
              title="Independent by design. Practical by approach."
            />

            {founder.name && (
              <div className="yc-founder">
                {founder.photo && (
                  <img
                    className="yc-founder-photo"
                    src={founder.photo}
                    alt={founder.name}
                    width="72"
                    height="72"
                  />
                )}
                <div>
                  <strong>{founder.name}</strong>
                  <span>{founder.role}</span>
                  {founder.bio && <p>{founder.bio}</p>}
                </div>
              </div>
            )}
          </div>

          <div className="yc-about-copy">
            <p className="yc-about-lead">
              Good software starts with understanding what needs
              to work better.
            </p>

            <p>
              YOICOLE.TECH is an independent remote software studio focused on
              Singapore-based SMBs, typically with around 10 to 150 people,
              and solo operators based in Singapore. Relevant business
              contexts include logistics, professional services, F&amp;B and
              retail, education and training,
              construction and trades, clinics, and light manufacturing.
            </p>

            <p>
              Work is remote and direct. We document the scope, communicate
              progress and hand over software designed to be maintainable. The
              goal is to solve an operational problem without asking you to
              hire and retain an in-house development team for every need.
            </p>

            <p>
              Technology is a means to an outcome, not the starting
              point of every conversation.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default AboutSection;
