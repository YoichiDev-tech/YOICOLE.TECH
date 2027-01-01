import Container from "../common/Containers";

function SiteFooter() {
  return (
    <footer className="yc-footer">
      <Container>
        <div className="yc-footer-main">
          <div>
            <a href="/#home" className="yc-brand yc-footer-brand">
              YOICOLE<span>.</span>TECH
            </a>

            <p>
              Remote software studio focused on Singapore-based SMBs and solo operators.
              <br />
              Practical solutions for real business problems.
            </p>
          </div>

          <div className="yc-footer-links">
            <span className="yc-footer-label">Explore</span>
            <a href="/#services">Services</a>
            <a href="/#examples">Examples</a>
            <a href="/#founding-partners">Founding Partners</a>
            <a href="/#process">Process</a>
            <a href="/contact">Contact</a>
            <a href="/pricing">Pricing</a>
            <a href="/faq">FAQ</a>
            <a href="/developers">Developers</a>
          </div>

          <div className="yc-footer-links">
            <span className="yc-footer-label">Information</span>
            <a href="/terms-of-use">Terms of use</a>
            <a href="/privacy">Privacy and cookies</a>
            <a href="/regulation-information">Business information</a>
          </div>
        </div>

        <div className="yc-footer-bottom">
          <span>
            &#169; {new Date().getFullYear()} YOICOLE.TECH
          </span>

          <span>Independent software development studio</span>
        </div>
      </Container>
    </footer>
  );
}

export default SiteFooter;
