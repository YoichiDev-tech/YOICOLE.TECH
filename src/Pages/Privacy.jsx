import InfoPage from "../components/common/InfoPage";

function Privacy() {
  return (
    <InfoPage
      eyebrow="PRIVACY"
      title="Privacy information"
      intro="What this website stores and what happens when you contact YOICOLE.TECH."
    >
      <section className="yc-info-card">
        <h2>Information handled by this website</h2>
        <p>
          This site has no account system or contact form. It stores your
          selected light or dark theme in your browser’s local storage under
          the key <code>yc-theme</code>. That preference stays in your browser
          and is used to restore your theme on your next visit.
        </p>
        <h2>When you email</h2>
        <p>
          The contact links open your email application. If you send a message,
          YOICOLE.TECH receives the information you choose to include so it can
          respond and discuss your enquiry. Your email provider also handles
          the message under its own privacy terms. Do not include sensitive
          information that is not needed for the enquiry.
        </p>
        <h2>Retention and sharing</h2>
        <p>
          Enquiry messages are kept for as long as needed to respond, manage a
          potential or active business relationship, and meet applicable legal
          obligations. They are not sold. Information may be disclosed where
          required by law or needed to establish, exercise or defend legal
          claims.
        </p>
        <h2>Your privacy requests</h2>
        <p>
          To ask about a message you sent or make a privacy request, email{" "}
          <a href="mailto:hello@yoicole.tech">hello@yoicole.tech</a>. Rights and
          response requirements depend on the law that applies to the
          processing.
        </p>
      </section>
    </InfoPage>
  );
}

export default Privacy;
