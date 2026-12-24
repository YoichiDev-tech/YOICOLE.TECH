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
          description="Every engagement starts with the problem. The technology and scope follow from understanding what actually needs to change."
          light
        />

        <div className="yc-process-grid">
          {processSteps.map((step) => (
            <article className="yc-process-step" key={step.number}>
              <span className="yc-process-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="yc-process-note">
          <span className="yc-panel-indicator" />
          Scope, price and timing are agreed in writing before development begins.
        </div>
      </Container>
    </section>
  );
}

export default ProcessSection;
