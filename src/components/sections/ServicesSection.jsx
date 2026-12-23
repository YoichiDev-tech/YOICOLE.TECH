
const services = [
  {
    number: "01",
    label: "WEBSITES",
    title: "Websites & landing pages",
    description:
      "Purposeful websites and landing pages designed to communicate your business clearly and give visitors a straightforward experience.",
    features: ["Business websites", "Landing pages", "Responsive design"],
  },
  {
    number: "02",
    label: "WEB APPLICATIONS",
    title: "Web applications",
    description:
      "Interactive web experiences built around specific business needs, workflows and the way people use your services.",
    features: ["Interactive interfaces", "Custom functionality", "User experience"],
  },
  {
    number: "03",
    label: "SOFTWARE SOLUTIONS",
    title: "Custom software solutions",
    description:
      "Software projects focused on practical problems, with solutions shaped around your requirements rather than unnecessary complexity.",
    features: ["Business-focused tools", "Process improvements", "Scalable foundations"],
  },
];

function ServiceSection() {
  return (
    <section
      id="services"
      className="yc-section yc-section--white yc-services"
    >
      <div className="yc-container">
        <div className="yc-services-heading">
          <span className="yc-eyebrow">WHAT WE DO</span>

          <h2 className="yc-section-title">
            Software that serves a purpose.
          </h2>

          <p className="yc-section-description">
            From the first page visitors see to the tools behind your
            operations, we focus on building solutions around real
            business requirements.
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

export default ServiceSection;
