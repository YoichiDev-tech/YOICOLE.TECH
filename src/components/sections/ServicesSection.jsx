import services from "../../data/services";

function ServicesSection() {
  return (
    <section
      id="services"
      className="yc-section yc-section--white yc-services"
    >
      <div className="yc-container">
        <div className="yc-services-heading">
          <span className="yc-eyebrow">WHAT WE DO</span>

          <h2 className="yc-section-title">Practical software for real operational problems.</h2>

          <p className="yc-section-description">
            Remote software development for Singapore-based SMBs and solo
            operators:
            improve manual workflows, make existing tools work together and
            build the internal software your work actually needs.
          </p>
        </div>

        <div className="yc-services-grid">
          {services.map((service) => (
            <article
              className="yc-service-card"
              key={service.number}
            >
              <div className="yc-service-top">
                <span>{service.number}</span>
                <span>{service.label}</span>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
