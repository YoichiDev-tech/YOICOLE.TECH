import InfoPage from "../components/common/InfoPage";
import Button from "../components/common/Button";
import siteConfig, {
  foundingPartnerEmailBody,
  mailtoLink,
  whatsappLink,
} from "../data/siteConfig";

function Contact() {
  const whatsapp = whatsappLink("Hi, I'd like to discuss a project with YOICOLE.TECH.");

  return (
    <InfoPage
      eyebrow="CONTACT"
      title="Tell us what you need to solve."
      intro="Share what you’re trying to improve, what is getting in the way and what a better outcome would look like."
    >
      <section className="yc-info-card yc-contact-card">
        <h2>Start a project conversation</h2>
        <p>
          Include a short description of your business, the problem and any
          timing or technical details you already know. A rough idea is
          enough. We can take it from there.
        </p>
        <div className="yc-hero-actions">
          <Button href={mailtoLink("Project enquiry")}>
            Email {siteConfig.email} <span aria-hidden="true">↗</span>
          </Button>
          {whatsapp && (
            <Button href={whatsapp} variant="secondary">
              Message on WhatsApp <span aria-hidden="true">↗</span>
            </Button>
          )}
        </div>

        <h2>Applying to be a Founding Partner</h2>
        <p>
          The Founding Partner programme offers a free, small-scope pilot
          for a few small businesses in Nigeria or the UK. To apply, send
          your business name, your country, what your business does, the
          problem you’d like to solve and how you handle it today.
        </p>
        <Button
          href={mailtoLink("Founding Partner application", foundingPartnerEmailBody)}
          variant="secondary"
        >
          Apply by email <span aria-hidden="true">↗</span>
        </Button>
      </section>
    </InfoPage>
  );
}

export default Contact;
