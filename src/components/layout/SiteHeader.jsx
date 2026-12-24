import { useEffect, useState } from "react";
import Container from "../common/Containers";
import Button from "../common/Button";

const navigation = [
  { label: "Services", href: "/#services" },
  { label: "Examples", href: "/#examples" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
];

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() =>
    localStorage.getItem("yc-theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    localStorage.setItem("yc-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="yc-header">
      <Container>
        <nav className="yc-navbar" aria-label="Main navigation">
          <a
            href="/#home"
            className="yc-brand"
            onClick={closeMenu}
            aria-label="YOICOLE.TECH home"
          >
            YOICOLE<span>.</span>TECH
          </a>

          <button
            className="yc-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="yc-navigation"
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span />
            <span />
          </button>

          <div
            id="yc-navigation"
            className={`yc-navigation ${menuOpen ? "is-open" : ""}`}
          >
            <div className="yc-navigation-links">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <Button href="/contact" className="yc-nav-cta">
              Discuss a project <span aria-hidden="true">↗</span>
            </Button>
            <button
              className="yc-theme-toggle"
              type="button"
              aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
              aria-pressed={darkMode}
              onClick={() => setDarkMode((current) => !current)}
            >
              <span aria-hidden="true">{darkMode ? "☼" : "☾"}</span>
            </button>
          </div>
        </nav>
      </Container>
    </header>
  );
}

export default SiteHeader;
