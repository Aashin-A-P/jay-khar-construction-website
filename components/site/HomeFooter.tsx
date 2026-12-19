export function HomeFooter() {
  return (
    <>
      <footer>
        <div className={"container"}>
          <div className={"f-grid"}>
            <div className={"f-brand"}>
              <svg
                className={"jk-logo f-logo"}
                data-jk={""}
                data-static={""}
                role={"img"}
                aria-label={"Jay-Khar logo"}
              ></svg>
              <p>
                Jay-Khar Construction Pvt. Ltd — Architecture, Interior,
                Structural, Builder and Contractor services in Kanniyakumari for
                36 years.
              </p>
              <div className={"social"} style={{ marginTop: "20px" }}>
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
              </div>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li>
                  <a href={"#about"}>About Us</a>
                </li>
                <li>
                  <a href={"#values"}>Vision &amp; Values</a>
                </li>
                <li>
                  <a href={"#process"}>Our Process</a>
                </li>
                <li>
                  <a href={"#projects"}>Projects</a>
                </li>
                <li>
                  <a href={"#careers"}>Careers</a>
                </li>
                <li>
                  <a href={"#faq"}>FAQ</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Services</h4>
              <ul>
                <li>
                  <a href={"#services"}>Architecture</a>
                </li>
                <li>
                  <a href={"#services"}>Interior Design</a>
                </li>
                <li>
                  <a href={"#services"}>Structural Design</a>
                </li>
                <li>
                  <a href={"#services"}>Builder</a>
                </li>
                <li>
                  <a href={"#services"}>Contractor</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Get in Touch</h4>
              <ul>
                <li>
                  <a
                    href={
                      "https://www.google.com/maps/place/Jay-khar+Construction+Private+Limited/@8.3027408,77.2191873,17z/data=!3m1!4b1!4m6!3m5!1s0x3b04557bc5517fc3:0x285433fcbdd78835!8m2!3d8.3027355!4d77.2217622!16s%2Fg%2F11h0ykmdnj"
                    }
                    target={"_blank"}
                    rel={"noopener"}
                  >
                    Josh Square, 5/116, Railway Station Road, Marthandam – 629
                    165
                  </a>
                </li>
                <li>
                  <a href={"tel:+919443370985"}>+91 94433 70985</a>
                </li>
                <li>
                  <a href={"tel:+917094808402"}>+91 70948 08402</a>
                </li>
              </ul>
            </div>
          </div>
          <div className={"f-bottom"}>
            <span>
              © <span id={"yr"}></span> Jay-Khar Construction Pvt. Ltd. All
              rights reserved.
            </span>
            <span>
              Builders with Professional Touch · Sample photos: Unsplash
            </span>
          </div>
        </div>
      </footer>
      <a
        href={"#home"}
        className={"totop"}
        id={"totop"}
        aria-label={"Back to top"}
      >
        <svg
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"2"}
        >
          <path d={"M12 19V5M6 11l6-6 6 6"} />
        </svg>
      </a>
    </>
  );
}
