import {
  foundingPartnerEmailBody,
  mailtoLink,
  whatsappLink,
} from "../../data/siteConfig";

const SPOTS_REMAINING = 3; // change this number when a spot is taken

function FoundingPartnersSection() {
  const isAvailable = SPOTS_REMAINING > 0;
  const whatsapp = whatsappLink(
    "Hi, I'd like to apply for a YOICOLE.TECH Founding Partner pilot."
  );

  return (
    <section
      id="founding-partners"
      className="yc-section yc-section--paper founding-partners"
    >
      <div className="yc-container">
        <div className="founding-partners__content">
          <div className="founding-partners__copy">
            <span className="yc-eyebrow">
              {isAvailable
                ? `${SPOTS_REMAINING} ${SPOTS_REMAINING === 1 ? "spot" : "spots"} left`
                : "Programme full"}
            </span>
            <h2>Founding Partners: a free pilot project</h2>
            <p className="founding-partners__text">
              We are inviting applications from Singapore-based SMBs and solo
              operators for one of three free, tightly scoped pilot projects.
              Each pilot tackles one real operational problem. Selected
              participants provide short written feedback at agreed
              checkpoints during and after the work.
            </p>
            <p className="founding-partners__note">
              We agree the scope in writing before development starts. A free
              pilot covers only that scope; it is not an unlimited development
              commitment. Applying does not guarantee acceptance. The pilots
              are an opportunity to establish Singapore-relevant proof of
              work. Any case study or use of your name, logo or testimonial is
              optional and requires separate permission.
            </p>
            <p className="founding-partners__note">
              Need a review before deciding what to build? See the separate{" "}
              <a href="/pricing#discovery">paid, low-cost discovery review</a>.
            </p>
          </div>

          {isAvailable ? (
            <div className="founding-partners__actions">
              <a
                href={mailtoLink(
                  "Founding Partner application",
                  foundingPartnerEmailBody
                )}
                className="founding-partners__cta"
              >
                Apply by email
              </a>
              {whatsapp && (
                <a
                  href={whatsapp}
                  className="founding-partners__secondary"
                  target="_blank"
                  rel="noreferrer"
                >
                  Or message on WhatsApp
                </a>
              )}
            </div>
          ) : (
            <p className="founding-partners__closed">
              All Founding Partner spots are currently taken.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default FoundingPartnersSection;
