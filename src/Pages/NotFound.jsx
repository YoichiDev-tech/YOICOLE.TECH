import InfoPage from "../components/common/InfoPage";
import Button from "../components/common/Button";

function NotFound() {
  return (
    <InfoPage
      eyebrow="404"
      title="Page not found"
      intro="The page you were looking for doesn’t exist or may have moved."
    >
      <div className="yc-hero-actions">
        <Button href="/">Back to the home page</Button>
        <Button href="/contact" variant="secondary">
          Contact us
        </Button>
      </div>
    </InfoPage>
  );
}

export default NotFound;
