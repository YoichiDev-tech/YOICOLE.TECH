import InfoPage from "../components/common/InfoPage";

function RegulationInformation() {
  return (
    <InfoPage
      eyebrow="BUSINESS INFORMATION"
      title="Business and service information"
      intro="Information about YOICOLE.TECH and its software services."
    >
      <section className="yc-info-card">
        <h2>Studio and services</h2>
        <p>
          YOICOLE.TECH is an independent remote software studio focused on
          practical solutions for Singapore small and medium-sized businesses
          and solo operators. Services include custom internal tools and web
          applications, workflow improvement, existing platform enhancements,
          integrations, and discovery or technical reviews. Each enquiry is
          assessed for fit and feasibility.
        </p>

        <h2>Project terms</h2>
        <p>
          This website provides service information and does not take orders.
          Project scope, deliverables, fees, payment schedule, timing and
          responsibilities are agreed in writing before work begins. Examples
          and demonstrations on this website are illustrative.
        </p>

        <h2>Business contact</h2>
        <p>
          For service, business or procurement enquiries, email{" "}
          <a href="mailto:hello@yoicole.tech">hello@yoicole.tech</a> or use the
          <a href="/contact"> contact page</a>.
        </p>
      </section>
    </InfoPage>
  );
}

export default RegulationInformation;
