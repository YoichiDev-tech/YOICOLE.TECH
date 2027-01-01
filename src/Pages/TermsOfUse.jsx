import InfoPage from "../components/common/InfoPage";

function TermsOfUse() {
  return (
    <InfoPage
      eyebrow="LEGAL"
      title="Terms of use"
      intro="These terms apply when you access or use the YOICOLE.TECH website."
    >
      <section className="yc-info-card">
        <h2>Website information</h2>
        <p>
          This website provides general information about YOICOLE.TECH and its
          software development services. Examples and demonstrations are
          illustrative and do not represent client work, a live product or a
          promise that a particular result can be achieved. Website content is
          not a proposal and does not create a service agreement.
        </p>

        <h2>Project agreements</h2>
        <p>
          Work begins only after the parties agree in writing on the contracting
          parties, scope, deliverables, fees, payment schedule, timing,
          responsibilities, acceptance and any support. The written project
          agreement governs that work if it conflicts with general information
          on this website. Changes to agreed scope are confirmed in writing
          before additional work begins.
        </p>

        <h2>Acceptable use</h2>
        <p>
          You may use this website for lawful purposes. Do not attempt to
          disrupt the website, gain unauthorised access to a system, introduce
          malicious code or use website content in a way that infringes another
          person’s rights.
        </p>

        <h2>Content and links</h2>
        <p>
          Website content is owned by YOICOLE.TECH or its respective rights
          holders. You may view and use it for personal, non-commercial
          reference. Do not copy, republish or commercially exploit it without
          permission, except where applicable law allows. External websites are
          operated by others and have their own content and privacy practices.
        </p>

        <h2>Availability and responsibility</h2>
        <p>
          The website is provided for general information and may change or be
          unavailable. To the extent allowed by applicable law, YOICOLE.TECH
          does not warrant that the website or its content will always be
          complete, current, uninterrupted or error-free. Nothing in these
          terms excludes a right or liability that cannot lawfully be excluded
          or limited.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href="mailto:hello@yoicole.tech">hello@yoicole.tech</a>.
        </p>
      </section>
    </InfoPage>
  );
}

export default TermsOfUse;
