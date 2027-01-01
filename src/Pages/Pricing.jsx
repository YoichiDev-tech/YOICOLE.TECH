import InfoPage from "../components/common/InfoPage";
import pricingData from "../data/pricingData";

function Pricing() {
  return (
    <InfoPage
      eyebrow="PRICING"
      title="A clear scope, a considered estimate."
      intro={pricingData.intro}
    >
      <div className="yc-info-columns">
        <section className="yc-info-card">
          <h2>What shapes an estimate</h2>
          <ul>
            {pricingData.factors.map((factor) => <li key={factor}>{factor}</li>)}
          </ul>
        </section>
        <section className="yc-info-card">
          <h2>What a proposal covers</h2>
          <ul>
            {pricingData.estimateIncludes.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </div>
      <section className="yc-info-card yc-discovery-card" id="discovery">
        <h2>{pricingData.discovery.title}</h2>
        <p>{pricingData.discovery.description}</p>
        <p>{pricingData.discovery.terms}</p>
      </section>
      <p className="yc-info-cta">
        Have a project in mind? <a href="/contact">Tell us what you need</a> and we can discuss the next step.
      </p>
    </InfoPage>
  );
}

export default Pricing;
