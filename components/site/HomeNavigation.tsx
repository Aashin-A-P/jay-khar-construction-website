export function HomeNavigation() {
  return (
    <>
      <div className={"intro"} id={"intro"} aria-hidden={"true"}>
        <div className={"intro-box"}>
          <svg className={"jk-logo"} id={"introLogo"} data-jk={""}></svg>
          <div className={"intro-name"}>
            <b>Jay-Khar Construction Pvt. Ltd</b>
            <small>Builders with Professional Touch</small>
          </div>
        </div>
        <button className={"intro-skip"} id={"introSkip"}>
          Skip
        </button>
      </div>
      <div className={"progress"} id={"progress"}></div>
      <header id={"header"}>
        <div className={"container nav"}>
          <a
            href={"#home"}
            className={"brand"}
            aria-label={"Jay-Khar Construction home"}
          >
            <svg
              className={"jk-logo jk-anim"}
              data-jk={""}
              role={"img"}
              aria-label={"Jay-Khar logo"}
            ></svg>
            <div className={"brand-text"}>
              <b>Jay-Khar</b>
              <small>Construction Pvt. Ltd</small>
            </div>
          </a>
          <ul className={"menu"} id={"menu"}>
            <li>
              <a href={"#home"}>Home</a>
            </li>
            <li>
              <a href={"#about"}>About Us</a>
            </li>
            <li>
              <a href={"#services"}>Services</a>
            </li>
            <li>
              <a href={"#projects"}>Projects</a>
            </li>
            <li>
              <a href={"#careers"}>Careers</a>
            </li>
            <li>
              <a href={"#contact"}>Contact</a>
            </li>
          </ul>
          <div className={"nav-right"}>
            <a href={"#contact"} className={"btn btn-primary nav-cta"}>
              Get a Quote
            </a>
          </div>
          <button className={"burger"} id={"burger"} aria-label={"Open menu"}>
            <svg
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
            >
              <path d={"M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </header>
      <nav className={"dots"} id={"dots"} aria-label={"Section navigation"}>
        <a href={"#home"}>
          <span>Home</span>
        </a>
        <a href={"#about"}>
          <span>About Us</span>
        </a>
        <a href={"#values"}>
          <span>Vision &amp; Values</span>
        </a>
        <a href={"#services"}>
          <span>Services</span>
        </a>
        <a href={"#process"}>
          <span>Our Process</span>
        </a>
        <a href={"#projects"}>
          <span>Projects</span>
        </a>
        <a href={"#why"}>
          <span>Why Choose Us</span>
        </a>
        <a href={"#careers"}>
          <span>Careers</span>
        </a>
        <a href={"#faq"}>
          <span>FAQ</span>
        </a>
        <a href={"#contact"}>
          <span>Contact</span>
        </a>
      </nav>
      <nav
        className={"social-rail"}
        id={"socialRail"}
        aria-label="Quick contact"
      >
        <a
          href={"https://wa.me/919443370985"}
          target={"_blank"}
          rel={"noopener"}
          aria-label={"WhatsApp"}
          title={"WhatsApp"}
          data-social={"whatsapp"}
        >
          <svg viewBox={"0 0 24 24"} fill={"currentColor"}>
            <path
              d={
                "M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"
              }
            />
          </svg>
        </a>
        <a
          href="tel:+919443370985"
          aria-label="Call Jay-Khar Construction at +91 94433 70985"
          title="Call +91 94433 70985"
        >
          <svg viewBox="-1 -1 26 26" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.24 1.01l-2.21 2.2Z" />
          </svg>
        </a>
      </nav>
    </>
  );
}
