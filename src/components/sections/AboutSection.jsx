import Container from "../common/Containers";
import SectionHeading from "../common/SectionHeading";

function AboutSection() {
  return (
    <section className="yc-section yc-section--white" id="about">
      <Container>
        <div className="row gy-4 align-items-start">
          <div className="col-lg-5">
            <SectionHeading
              eyebrow="About YOICOLE.TECH"
              title="Independent by design. Practical by approach."
            />
          </div>

          <div className="col-lg-6 offset-lg-1">
            <div className="yc-about-copy">
              <p className="yc-about-lead">
                Good software starts with understanding what needs
                to work better.
              </p>

              <p>
                YOICOLE.TECH is an independent software development
                brand focused on building, improving and connecting
                digital solutions for businesses.
              </p>

              <p>
                The approach is straightforward: understand the
                requirement, define a realistic scope and develop
                something useful, maintainable and appropriate
                for the problem.
              </p>

              <p>
                Technology is a means to an outcome, not the starting
                point of every conversation.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default AboutSection;