import InfoPage from "../components/common/InfoPage";

function Privacy() {
  return (
    <InfoPage
      eyebrow="PRIVACY"
      title="Privacy and cookies"
      intro="How this website handles browser storage and enquiries."
    >
      <section className="yc-info-card">
        <h2>Information handled by this website</h2>
        <p>
          This website does not have accounts or an online contact form. It
          does not use analytics or advertising trackers.
        </p>

        <h2>Cookies and local storage</h2>
        <p>
          This website does not set cookies. It saves your light or dark theme
          choice in your browser’s local storage under the key{" "}
          <code>yc-theme</code>, so the same theme can be restored on a later
          visit. This preference stays in your browser and is not sent to
          YOICOLE.TECH. You can remove it by clearing this website’s stored
          browser data or changing your browser settings.
        </p>

        <h2>When you contact the studio</h2>
        <p>
          Email links open your email application; the website does not send the
          message. If you choose to email, the studio receives the details you
          include to respond, assess your enquiry and discuss a possible
          business relationship. Your email provider handles the message under
          its own terms. If a WhatsApp link is enabled, WhatsApp handles that
          communication under its own terms and privacy information. Please do
          not send sensitive information that is not needed for your enquiry.
        </p>

        <h2>Use, sharing and retention</h2>
        <p>
          Enquiry information is used to respond and, where relevant, manage a
          proposed or active project. It is not sold. It may be shared with a
          service provider where needed to handle the communication or operate
          the business, or where disclosure is required by law. Information is
          kept only for as long as needed for the enquiry or business
          relationship and applicable legal obligations, then deleted or
          de-identified where appropriate.
        </p>

        <h2>Privacy requests</h2>
        <p>
          You can ask about personal information you have sent, request access
          or correction, or raise a privacy concern by emailing{" "}
          <a href="mailto:hello@yoicole.tech">hello@yoicole.tech</a>. Requests
          are handled in accordance with applicable privacy requirements.
        </p>
      </section>
    </InfoPage>
  );
}

export default Privacy;
