import Container from "../common/Containers";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";

function WorkSection() {
  return (
    <section className="yc-section yc-section--paper" id="work">
      <Container>
        <SectionHeading
          eyebrow="PROJECTS"
          title="A project should show what the software actually does."
          description="Project fit is assessed against the business problem, existing systems and the outcome you need."
        />

        <div className="yc-work-summary">
          <div>
            <span className="yc-eyebrow">How projects are assessed</span>
            <h3>Start with the problem and the people affected.</h3>
            <p>
              Before proposing a solution, we clarify the current process,
              constraints and desired outcome. That gives the project a useful
              scope and makes technical decisions easier to explain.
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
