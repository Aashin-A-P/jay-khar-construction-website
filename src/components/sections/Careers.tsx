import { CareerApplication } from "@/components/forms/CareerApplication";

export function Careers() {
  return (
    <>
      <section id={"careers"}>
        <div className={"container"}>
          <div className={"career-grid"}>
            <div>
              <span className={"eyebrow reveal"}>Careers</span>
              <h2 className={"reveal d1"}>
                Build your career <span className={"hl"}>with us</span>
              </h2>
              <p className={"lead reveal d2"}>
                We are always looking for talented, committed people who take
                pride in building things right.
              </p>
              <ul className={"perks reveal d3"}>
                <li>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M20 6L9 17l-5-5"} />
                  </svg>
                  Hands-on exposure from design to site execution
                </li>
                <li>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M20 6L9 17l-5-5"} />
                  </svg>
                  Mentorship from experienced architects &amp; engineers
                </li>
                <li>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M20 6L9 17l-5-5"} />
                  </svg>
                  Training in modern tools — BIM, 3D and project management
                </li>
                <li>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M20 6L9 17l-5-5"} />
                  </svg>
                  Growth-focused, respectful work culture
                </li>
              </ul>
              <CareerApplication>
                <a
                  href="https://wa.me/919443370985?text=Hello%20Jay-Khar%2C%20I%20would%20like%20to%20apply%20for%20a%20position."
                  target="_blank"
                  rel="noopener"
                  className="btn btn-primary"
                >
                  Send Your Resume
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </CareerApplication>
            </div>

            <div className={"jobs"}>
              <a
                className={"job reveal"}
                href={"#contact"}
                data-role={"Site Engineer"}
              >
                <div>
                  <h3>Site Engineer (Civil)</h3>
                  <div className={"meta"}>
                    <span>Full-time</span>
                    <span>Marthandam</span>
                    <span>2+ yrs</span>
                  </div>
                </div>
                <span className={"apply"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M5 12h14M13 6l6 6-6 6"} />
                  </svg>
                </span>
              </a>
              <a
                className={"job reveal d1"}
                href={"#contact"}
                data-role={"Architect"}
              >
                <div>
                  <h3>Architect</h3>
                  <div className={"meta"}>
                    <span>Full-time</span>
                    <span>Marthandam</span>
                    <span>1+ yrs</span>
                  </div>
                </div>
                <span className={"apply"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M5 12h14M13 6l6 6-6 6"} />
                  </svg>
                </span>
              </a>
              <a
                className={"job reveal d2"}
                href={"#contact"}
                data-role={"Interior Designer"}
              >
                <div>
                  <h3>Interior Designer</h3>
                  <div className={"meta"}>
                    <span>Full-time</span>
                    <span>Marthandam</span>
                    <span>1+ yrs</span>
                  </div>
                </div>
                <span className={"apply"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M5 12h14M13 6l6 6-6 6"} />
                  </svg>
                </span>
              </a>
              <a
                className={"job reveal d3"}
                href={"#contact"}
                data-role={"Quantity Surveyor"}
              >
                <div>
                  <h3>Quantity Surveyor</h3>
                  <div className={"meta"}>
                    <span>Full-time</span>
                    <span>Marthandam</span>
                    <span>2+ yrs</span>
                  </div>
                </div>
                <span className={"apply"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M5 12h14M13 6l6 6-6 6"} />
                  </svg>
                </span>
              </a>
              <a
                className={"job reveal d4"}
                href={"#contact"}
                data-role={"Internship"}
              >
                <div>
                  <h3>Internship — Architecture / Civil</h3>
                  <div className={"meta"}>
                    <span>Internship</span>
                    <span>Marthandam</span>
                    <span>Students</span>
                  </div>
                </div>
                <span className={"apply"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M5 12h14M13 6l6 6-6 6"} />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
