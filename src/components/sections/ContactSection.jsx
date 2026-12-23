import Container from "../common/Containers";
import Button from "../common/Button";

function ContactSection() {
  return (
    <section className="yc-section yc-contact" id="contact">
      <Container>
        <div className="yc-contact-content">
          <span className="yc-eyebrow">Start a conversation</span>

          <h2>
            Have a problem that
            <span> software could solve?</span>
          </h2>

          <p>
            Tell us what you're trying to improve, what's getting
            in the way and what a better outcome would look like.
            We can start by understanding the requirement.
          </p>

          <Button href="mailto:hello@yoicole.tech" variant="light">
            Discuss a project <span aria-hidden="true">↗</span>
          </Button>

          <span className="yc-contact-note">
            No commitment required to start a conversation.
          </span>
        </div>
      </Container>
    </section>
  );
}

export default ContactSection;