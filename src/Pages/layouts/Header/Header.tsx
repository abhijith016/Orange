import { useEffect, useState } from "react";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    closeMenu();
  };

  return (
    <>
      <header className="main-header">
        <div className="header-container">

          <a
            href="#home"
            className="brand-logo"
            onClick={(e) => handleScroll(e, "home")}
          >
            ORANGE PR
          </a>

          <nav className="desktop-nav">

            <a
              href="#home"
              onClick={(e) => handleScroll(e, "home")}
            >
              HOME
            </a>

            <a
              href="#services"
              onClick={(e) => handleScroll(e, "services")}
            >
              PR SERVICES
            </a>

            <a
              href="#about"
              onClick={(e) => handleScroll(e, "about")}
            >
              ABOUT US
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScroll(e, "contact")}
            >
              CONTACT
            </a>

            <button className="header-menu-btn">
              <FiArrowUpRight />
            </button>

          </nav>

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <FiMenu />
          </button>

        </div>
      </header>

      <div
        className={`mobile-menu-overlay ${
          menuOpen ? "overlay-active" : ""
        }`}
        onClick={closeMenu}
      />

      <aside
        className={`mobile-menu ${
          menuOpen ? "mobile-menu-open" : ""
        }`}
      >

        <div className="mobile-menu-header">
          <span>MENU</span>

          <button
            onClick={closeMenu}
            className="mobile-close-btn"
          >
            <FiX />
          </button>
        </div>

        <nav className="mobile-nav">

          <a
            href="#home"
            onClick={(e) => handleScroll(e, "home")}
          >
            <span>01</span>
            HOME
          </a>

          <a
            href="#services"
            onClick={(e) => handleScroll(e, "services")}
          >
            <span>02</span>
            PR SERVICES
          </a>

          <a
            href="#about"
            onClick={(e) => handleScroll(e, "about")}
          >
            <span>03</span>
            ABOUT US
          </a>

          <a
            href="#contact"
            onClick={(e) => handleScroll(e, "contact")}
          >
            <span>04</span>
            CONTACT
          </a>

        </nav>

        <div className="mobile-menu-footer">
          <span>ORANGE PR</span>
          <p>CREATIVE. BOLD. DIFFERENT.</p>
        </div>

      </aside>
    </>
  );
};

export default Header;