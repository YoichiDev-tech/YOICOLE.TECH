import InfoPage from "../components/common/InfoPage";

function RegulationInformation() {
  return (
    <InfoPage
      eyebrow="BUSINESS INFORMATION"
      title="Regulation information"
      intro="Information about the services and how to contact YOICOLE.TECH."
    >
      <section className="yc-info-card">
        <h2>Service description</h2>
        <p>
          YOICOLE.TECH is an independent software development brand offering
          business websites, web applications, custom software, workflow
          improvements and software integrations. Project scope and commercial
          terms are agreed in writing before work begins.
        </p>
        <h2>Contact</h2>
        <p>
          Email <a href="mailto:hello@yoicole.tech">hello@yoicole.tech</a> for
          service and business enquiries. The dedicated{" "}
          <a href="/contact">contact page</a> explains how to start a project
          conversation.
        </p>
      </section>
    </InfoPage>
  );
}

export default RegulationInformation;
