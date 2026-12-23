import InfoPage from "../components/common/InfoPage";

function TermsOfUse() {
  return (
    <InfoPage
      eyebrow="LEGAL"
      title="Terms of use"
      intro="These terms apply to your use of the YOICOLE.TECH website."
    >
      <section className="yc-info-card">
        <h2>Website information</h2>
        <p>
          This website describes the software development services offered by
          YOICOLE.TECH. Its content is general information and does not create
          a project agreement, guarantee a particular outcome or replace a
          written proposal.
        </p>
        <h2>Project agreements</h2>
        <p>
          Before project work begins, the parties agree in writing on the
          scope, deliverables, fees, payment schedule, timing, responsibilities
          and any applicable support. Changes to agreed scope may affect cost
          and delivery dates and are confirmed before the additional work is
          undertaken.
        </p>
        <h2>Acceptable use</h2>
        <p>
          You may use this website for lawful purposes. You must not attempt to
          disrupt its operation, gain unauthorised access to systems or use its
          content in a way that infringes another person’s rights.
        </p>
        <h2>Content and external services</h2>
        <p>
          Website content belongs to YOICOLE.TECH or its respective rights
          holders. Links to other websites are provided for convenience; their
          content and privacy practices are controlled by their operators.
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
