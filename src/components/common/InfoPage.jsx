import { useEffect } from "react";
import SiteHeader from "../layout/SiteHeader";
import SiteFooter from "../layout/SiteFooter";
import Container from "./Containers";

function InfoPage({ eyebrow = "YOICOLE.TECH", title, intro, children }) {
  useEffect(() => {
    document.title = `${title} | YOICOLE.TECH`;
  }, [title]);

  return (
    <>
      <SiteHeader />
      <main className="yc-info-page yc-section yc-section--paper">
        <Container>
          <header className="yc-info-heading">
            <span className="yc-eyebrow">{eyebrow}</span>
            <h1 className="yc-section-title">{title}</h1>
            {intro && <p className="yc-section-description">{intro}</p>}
          </header>
          <div className="yc-info-content">{children}</div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}

export default InfoPage;
