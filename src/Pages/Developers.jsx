import InfoPage from "../components/common/InfoPage";

function Developers() {
  return (
    <InfoPage
      eyebrow="COLLABORATION"
      title="Working with developers"
      intro="A practical, transparent approach to collaborating with Singapore-based businesses, their in-house teams and technical specialists."
    >
      <div className="yc-info-card">
        <h2>Technical collaboration</h2>
        <p>
          The project scope sets out the code, tools, environments and
          responsibilities involved. Existing systems are reviewed before work
          is proposed, and technical decisions are shared with the people who
          will maintain the result.
        </p>
        <p>
          Repository access, deployment responsibilities, documentation,
          handover and any ongoing support are agreed for each engagement.
          Third-party services and their costs are identified separately.
        </p>
      </div>
      <p className="yc-info-cta">
        To discuss a technical collaboration, <a href="/contact">get in touch</a>.
      </p>
    </InfoPage>
  );
}

export default Developers;
