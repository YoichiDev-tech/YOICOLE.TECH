import InfoPage from "../components/common/InfoPage";
import Button from "../components/common/Button";
import siteConfig, {
  foundingPartnerEmailBody,
  mailtoLink,
  whatsappLink,
} from "../data/siteConfig";

function Contact() {
  const whatsapp = whatsappLink(
    "Hi, I'd like to discuss a software project for my Singapore business."
  );

  return (
    <InfoPage
      eyebrow="CONTACT"
      title="Tell us what needs to work better."
      intro="YOICOLE.TECH works remotely with Singapore-based SMBs and solo operators. Start with the operational problem; you do not need to arrive with a technical specification."
    >
      <section className="yc-info-card yc-contact-card">
        <h2>Start a project conversation</h2>
        <p>
          Share what your business does, how the process works today, where it
          breaks down, and which tools are involved. We will discuss whether a
          defined software project or a discovery review is the better next
          step.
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

        <h2>Founding Partner applications</h2>
        <p>
          Up to three Singapore-based SMBs or solo operators may be selected for a
          free, tightly scoped pilot addressing one operational problem. The
          scope is agreed in writing first. Participants provide short written
          feedback at agreed checkpoints. Any public case study, name, logo or
          testimonial is optional and requires separate permission. Applying
          does not guarantee acceptance.
        </p>
        <p>
          Include your business location, industry, team size, current process,
          tools and the outcome you want. The application email opens with a
          structured prompt.
        </p>
        <Button
          href={mailtoLink("Founding Partner application", foundingPartnerEmailBody)}
          variant="secondary"
        >
          Apply for the pilot <span aria-hidden="true">↗</span>
        </Button>

        <h2>Need to define the problem first?</h2>
        <p>
          A paid, low-cost discovery or technical review can clarify the
          workflow, systems, constraints and a practical next scope before any
          implementation commitment.
        </p>
        <p><a href="/pricing#discovery">See how the discovery review works</a>.</p>
      </section>
    </InfoPage>
  );
}

export default Contact;
