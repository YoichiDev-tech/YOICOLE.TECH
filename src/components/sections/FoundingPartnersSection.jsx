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
              We’re offering a free, small-scope pilot for a few small
              businesses in Nigeria or the UK: a piece of software aimed at
              one real problem in your business. In return, we ask for
              honest feedback during and after the pilot.
            </p>
            <p className="founding-partners__note">
              The pilot’s scope is agreed in writing before work starts.
              Featuring your logo or a testimonial is optional and only
              happens with your separate permission.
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
