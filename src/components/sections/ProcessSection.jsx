import Container from "../common/Containers";
import SectionHeading from "../common/SectionHeading";
import processSteps from "../../data/processSteps";

function ProcessSection() {
  return (
    <section className="yc-section yc-section--dark" id="process">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title="A clear process. No unnecessary complexity."
          description="Every engagement starts with the requirement. The technology and scope follow from understanding what actually needs to change."
          light
        />

        <div className="row g-4 mt-4">
          {processSteps.map((step) => (
            <div className="col-sm-6 col-lg-3" key={step.number}>
              <article className="yc-process-step">
                <span className="yc-process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            </div>
          ))}
        </div>

        <div className="yc-process-note">
          <span className="yc-panel-indicator" />
          Scope and delivery are agreed before development begins.
        </div>
      </Container>
    </section>
  );
}

export default ProcessSection;