import Home from "./Pages/Home";
import FAQ from "./Pages/FAQ";
import Pricing from "./Pages/Pricing";
import Developers from "./Pages/Developers";
import TermsOfUse from "./Pages/TermsOfUse";
import Privacy from "./Pages/Privacy";
import RegulationInformation from "./Pages/RegulationInformation";
import Contact from "./Pages/Contact";
import NotFound from "./Pages/NotFound";

function App() {
  const pages = {
    "/": Home,
    "/faq": FAQ,
    "/pricing": Pricing,
    "/developers": Developers,
    "/terms-of-use": TermsOfUse,
    "/privacy": Privacy,
    "/regulation-information": RegulationInformation,
    "/contact": Contact,
  };
  const Page = pages[window.location.pathname.replace(/\/$/, "") || "/"] ?? NotFound;

  return <Page />;
}

export default App;
