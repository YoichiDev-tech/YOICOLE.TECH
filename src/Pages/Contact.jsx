import InfoPage from "../components/common/InfoPage";
import Button from "../components/common/Button";

function Contact() {
  return (
    <InfoPage
      eyebrow="CONTACT"
      title="Tell us what you need to solve."
      intro="Share what you’re trying to improve, what is getting in the way and what a better outcome would look like."
    >
      <section className="yc-info-card yc-contact-card">
        <h2>Start by email</h2>
        <p>
          Email is the best way to start a project conversation. Include a short
          description of the problem and any relevant timing or technical
          context. We can take it from there.
        </p>
        <Button href="mailto:hello@yoicole.tech?subject=Project%20enquiry">
          Email hello@yoicole.tech <span aria-hidden="true">↗</span>
        </Button>
      </section>
    </InfoPage>
  );
}

export default Contact;
