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
              YOICOLE.TECH is an independent software studio working
              remotely with small and growing businesses in Nigeria and
              the United Kingdom.
            </p>

            <p>
              The approach is straightforward: understand how your business
              works today, agree a realistic scope and build something
              useful, maintainable and right-sized for the problem. You
              deal directly with the person building your software.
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
