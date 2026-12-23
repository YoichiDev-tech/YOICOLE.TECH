
import Container from "../common/Containers";
import Button from "../common/Button";

function HeroSection() {
  return (
    <section className="yc-hero" id="home">
      <Container>
        {/* HERO CONTENT */}
        <div className="row">
          <div className="col-lg-8">
            <span className="yc-eyebrow">
              Independent software development
            </span>

            <h1 className="yc-hero-title">
              Software built around
              <span> the way your business works.</span>
            </h1>

            <p className="yc-hero-description">
              We build, improve and connect software solutions
              that help businesses solve practical problems,
              streamline processes and move forward.
            </p>

            <div className="yc-hero-actions">
              <Button href="/contact">
                Discuss a project <span aria-hidden="true">↗</span>
              </Button>

              <Button href="#services" variant="secondary">
                Explore services
              </Button>
            </div>
          </div>
        </div>

        {/* APPROACH PANEL */}
        <div className="row">
          <div className="col-12">
            <div className="yc-hero-panel-wrap">
              <div className="yc-hero-panel">
                <div className="yc-panel-top">
                  <span className="yc-panel-indicator" />
                  <span>OUR APPROACH</span>
                  <span className="yc-panel-index">YC / 001</span>
                </div>

                <div className="yc-panel-content">
                  <span className="yc-panel-label">
                    Start with the problem.
                  </span>

                  <div className="yc-panel-line">
                    <span>01</span>
                    <strong>Understand</strong>
                  </div>

                  <div className="yc-panel-line">
                    <span>02</span>
                    <strong>Define</strong>
                  </div>

                  <div className="yc-panel-line">
                    <span>03</span>
                    <strong>Develop</strong>
                  </div>

                  <div className="yc-panel-line">
                    <span>04</span>
                    <strong>Improve</strong>
                  </div>
                </div>

                <div className="yc-panel-bottom">
                  <span>PROBLEM FIRST</span>
                  <span>NOT TECHNOLOGY FIRST</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* HERO FOOTER */}
        <div className="yc-hero-bottom">
          <span>SOFTWARE WITH A PURPOSE</span>

          <a href="#services">
            Explore what we do <span aria-hidden="true">↓</span>
          </a>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
