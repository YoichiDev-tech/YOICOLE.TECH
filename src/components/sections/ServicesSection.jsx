import services, { alsoAvailable } from "../../data/services";

function ServicesSection() {
  return (
    <section
      id="services"
      className="yc-section yc-section--white yc-services"
    >
      <div className="yc-container">
        <div className="yc-services-heading">
          <span className="yc-eyebrow">WHAT WE DO</span>

          <h2 className="yc-section-title">
            One problem, solved properly.
          </h2>

          <p className="yc-section-description">
            Customer requests that arrive by phone, DM or WhatsApp get lost,
            forgotten or never paid for. We fix that, and give customers a
            clear way to reach you.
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

        <p className="yc-services-also">{alsoAvailable}</p>
      </div>
    </section>
  );
}

export default ServicesSection;
