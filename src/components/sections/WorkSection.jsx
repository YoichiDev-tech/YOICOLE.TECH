import Container from "../common/Containers";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import exampleProblems from "../../data/exampleProblems";
import ServiceRequestDemo from "./ServiceRequestDemo";

function WorkSection() {
  return (
    <section className="yc-section yc-section--paper" id="examples">
      <Container>
        <SectionHeading
          eyebrow="EXAMPLES"
          title="Examples of operational problems worth solving."
          description="These are illustrative situations, not client case studies. They show the kinds of manual work, scattered information and hand-offs a right-sized tool may help improve."
        />

        <ServiceRequestDemo />

        <div className="yc-examples-grid">
          {exampleProblems.map((example) => (
            <article className="yc-example-card" key={example.label}>
              <span className="yc-example-label">{example.label}</span>
              <div className="yc-example-row">
                <span className="yc-example-tag">Today</span>
                <p>{example.before}</p>
              </div>
              <div className="yc-example-row yc-example-row--after">
                <span className="yc-example-tag">After</span>
                <p>{example.after}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="yc-work-summary">
          <div>
            <span className="yc-eyebrow">Something different?</span>
            <h3>Your problem doesn’t have to fit a template.</h3>
            <p>
              Tell us how things work today and what keeps going wrong. We
              will tell you honestly whether software is the right answer and
              what the smallest useful version would look like.
            </p>
          </div>
          <Button href="/contact" variant="secondary">
            Discuss your project <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default WorkSection;
