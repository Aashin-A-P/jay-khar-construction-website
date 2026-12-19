export function About() {
  return (
    <>
      <section id={"about"}>
        <svg
          className={"skyline"}
          viewBox={"0 0 1440 220"}
          preserveAspectRatio={"xMidYMax slice"}
          fill={"none"}
          stroke={"#3A4681"}
          strokeOpacity={".22"}
          strokeWidth={"1.2"}
        >
          <path d={"M0 219h1440"} />
          <path d={"M40 219V150h60v69M55 165h30M55 185h30M55 205h30"} />
          <path
            d={
              "M120 219V90h80v129M120 90l40-30 40 30M135 110h50M135 130h50M135 150h50M135 170h50M135 190h50"
            }
          />
          <path d={"M230 219V140l50-35 50 35v79M260 219v-40h40v40"} />
          <path
            d={
              "M360 219V60h70v159M395 60V30M375 80h30M375 100h30M375 120h30M375 140h30M375 160h30M375 180h30"
            }
          />
          <path
            d={
              "M460 219V120h120v99M470 140h100M470 160h100M470 180h100M470 200h100"
            }
          />
          <path
            d={
              "M610 219V40h60v179M640 40V10M620 60h40M620 80h40M620 100h40M620 120h40M620 140h40M620 160h40M620 180h40"
            }
          />
          <path d={"M700 219V130l60-40 60 40v89M745 219v-45h30v45"} />
          <path
            d={
              "M850 219V80h90v139M860 100h70M860 120h70M860 140h70M860 160h70M860 180h70M860 200h70"
            }
          />
          <path
            d={
              "M970 219V20h14v199M977 20h140M1110 20v40M1100 60h20v20h-20zM960 30h30"
            }
          />
          <path
            d={
              "M1000 219V110h80v109M1010 130h60M1010 150h60M1010 170h60M1010 190h60"
            }
          />
          <path d={"M1110 219V150l45-30 45 30v69"} />
          <path
            d={
              "M1230 219V70h70v149M1240 90h50M1240 110h50M1240 130h50M1240 150h50M1240 170h50M1240 190h50"
            }
          />
          <path d={"M1330 219V130h80v89M1340 150h60M1340 170h60M1340 190h60"} />
        </svg>
        <div className={"container"}>
          <div className={"about-intro"}>
            <span className={"eyebrow reveal"}>About Us</span>
            <h2 className={"reveal d1"}>Jay-Khar Construction Pvt. Ltd</h2>
            <div className={"tags reveal d2"}>
              #BuildersWithProfessionalTouch  #DesignToHandover  #BuiltToLast
            </div>
            <div className={"big-num reveal d2"} aria-label={"36"}>
              36
            </div>
            <div className={"big-label reveal d3"}>Years of Experience</div>
            <div className={"accent-bar reveal d3"}></div>
            <p className={"lead reveal d3"}>
              For 36 years, Jay-Khar Construction Pvt. Ltd. has been designing
              and building homes, commercial spaces, institutions and churches
              across Kanniyakumari. Architecture, interior design, structural
              engineering and construction all sit under one roof, so every
              client works with one accountable team from concept to completion,
              with careful planning, quality materials and clear communication
              at every stage.
            </p>
            <a href={"#services"} className={"btn btn-primary reveal d4"}>
              Explore Our Services{" "}
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"2"}
              >
                <path d={"M5 12h14M13 6l6 6-6 6"} />
              </svg>
            </a>
          </div>

          <div className={"stats reveal"}>
            <div className={"stat"}>
              <b data-count={"36"}>0</b>
              <span>Years of Experience</span>
            </div>
            <div className={"stat"}>
              <b data-count={"500"}>0</b>
              <span>Projects Completed</span>
            </div>
            <div className={"stat"}>
              <b data-count={"200"}>0</b>
              <span>Happy Clients</span>
            </div>
            <div className={"stat"}>
              <b data-count={"50"}>0</b>
              <span>Team Members</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Values() {
  return (
    <>
      <section id={"values"}>
        <div className={"container"}>
          <div className={"sec-head center"}>
            <span className={"eyebrow reveal"}>What Drives Us</span>
            <h2 className={"reveal d1"}>
              Our goal, vision &amp; <span className={"hl"}>mission</span>
            </h2>
          </div>
          <div className={"gvm"}>
            <div className={"gvm-card reveal"}>
              <span className={"gvm-k"}>Our Goal</span>
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
              >
                <circle cx={"12"} cy={"12"} r={"9"} />
                <circle cx={"12"} cy={"12"} r={"5"} />
                <circle cx={"12"} cy={"12"} r={"1.5"} />
              </svg>
              <p>
                To transform our clients&apos; dreams into thoughtfully designed,
                quality-built spaces through professional expertise, efficient
                management and a commitment to excellence.
              </p>
            </div>
            <div className={"gvm-card feat reveal d1"}>
              <span className={"gvm-k"}>Our Vision</span>
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
              >
                <path d={"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"} />
                <circle cx={"12"} cy={"12"} r={"3"} />
              </svg>
              <p>
                To be the most trusted builder in South Tamil Nadu and Kerala,
                recognised for quality, integrity and excellence in
                construction.
              </p>
            </div>
            <div className={"gvm-card reveal d2"}>
              <span className={"gvm-k"}>Our Mission</span>
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
              >
                <path d={"M4 22V4M4 4h13l-2 4 2 4H4"} />
              </svg>
              <p>
                To deliver well-designed, durable buildings on time and within
                budget through innovative design, quality construction,
                professional project management and complete transparency.
              </p>
            </div>
          </div>
          <div className={"sec-head center"} style={{ margin: "110px 0 50px" }}>
            <span className={"eyebrow reveal"}>Our Core Values</span>
            <h2 className={"reveal d1"}>
              Ten values we <span className={"hl"}>build on</span>
            </h2>
          </div>
          <div className={"val-grid"}>
            <div className={"val reveal d0"}>
              <div className={"val-top"}>
                <span className={"val-ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  >
                    <path
                      d={"M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"}
                    />
                    <path d={"M9 12l2 2 4-4"} />
                  </svg>
                </span>
                <span className={"val-n"}>01</span>
              </div>
              <h3>Honesty &amp; Integrity</h3>
              <p>
                Building lasting relationships through transparency, ethical
                practices and trust.
              </p>
            </div>
            <div className={"val reveal d1"}>
              <div className={"val-top"}>
                <span className={"val-ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  >
                    <circle cx={"12"} cy={"9"} r={"6"} />
                    <path d={"M8.5 14L7 22l5-3 5 3-1.5-8"} />
                  </svg>
                </span>
                <span className={"val-n"}>02</span>
              </div>
              <h3>Quality &amp; Excellence</h3>
              <p>
                Maintaining high standards in design, materials, workmanship and
                construction at every stage.
              </p>
            </div>
            <div className={"val reveal d2"}>
              <div className={"val-top"}>
                <span className={"val-ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  >
                    <path
                      d={
                        "M3 18h18M5 18v-3a7 7 0 0114 0v3M12 8V5M9 9l-1-3M15 9l1-3"
                      }
                    />
                  </svg>
                </span>
                <span className={"val-n"}>03</span>
              </div>
              <h3>Safety &amp; Responsibility</h3>
              <p>
                Prioritising the safety of our workforce, clients and everyone
                involved in our projects.
              </p>
            </div>
            <div className={"val reveal d3"}>
              <div className={"val-top"}>
                <span className={"val-ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  >
                    <path
                      d={
                        "M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"
                      }
                    />
                  </svg>
                </span>
                <span className={"val-n"}>04</span>
              </div>
              <h3>Innovation &amp; Creativity</h3>
              <p>
                Embracing innovative ideas and practical design solutions to
                create distinctive and functional spaces.
              </p>
            </div>
            <div className={"val reveal d4"}>
              <div className={"val-top"}>
                <span className={"val-ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  >
                    <path
                      d={
                        "M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 000-7.8z"
                      }
                    />
                  </svg>
                </span>
                <span className={"val-n"}>05</span>
              </div>
              <h3>Client Satisfaction</h3>
              <p>
                Understanding our clients’ aspirations and placing their needs
                at the heart of every project.
              </p>
            </div>
            <div className={"val reveal d0"}>
              <div className={"val-top"}>
                <span className={"val-ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  >
                    <path
                      d={"M6 4h12M6 9h12M14 4c3 0 4 2.5 4 5s-2 5-6 5H7l8 7"}
                    />
                  </svg>
                </span>
                <span className={"val-n"}>06</span>
              </div>
              <h3>Affordability &amp; Value</h3>
              <p>
                Delivering the best value through efficient planning,
                responsible budgeting and cost-conscious construction.
              </p>
            </div>
            <div className={"val reveal d1"}>
              <div className={"val-top"}>
                <span className={"val-ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} />
                    <path d={"M12 7v5l3 3"} />
                  </svg>
                </span>
                <span className={"val-n"}>07</span>
              </div>
              <h3>Commitment &amp; Reliability</h3>
              <p>
                Honouring our promises through timely execution, effective
                coordination and dependable service.
              </p>
            </div>
            <div className={"val reveal d2"}>
              <div className={"val-top"}>
                <span className={"val-ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  >
                    <circle cx={"9"} cy={"8"} r={"3"} />
                    <circle cx={"17"} cy={"9"} r={"2.5"} />
                    <path
                      d={
                        "M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c2.8-.6 6 1 6 5.5"
                      }
                    />
                  </svg>
                </span>
                <span className={"val-n"}>08</span>
              </div>
              <h3>Professionalism &amp; Teamwork</h3>
              <p>
                Bringing together experienced engineers, architects, supervisors
                and skilled professionals to achieve excellence in every
                project.
              </p>
            </div>
            <div className={"val reveal d3"}>
              <div className={"val-top"}>
                <span className={"val-ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  >
                    <path
                      d={
                        "M14.7 6.3a4 4 0 00-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5z"
                      }
                    />
                  </svg>
                </span>
                <span className={"val-n"}>09</span>
              </div>
              <h3>Pride in Craftsmanship</h3>
              <p>
                Taking pride in every detail, ensuring that every structure
                reflects our dedication to quality and lasting value.
              </p>
            </div>
            <div className={"val reveal d4"}>
              <div className={"val-top"}>
                <span className={"val-ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  >
                    <path d={"M3 17l6-6 4 4 8-8M15 7h6v6"} />
                  </svg>
                </span>
                <span className={"val-n"}>10</span>
              </div>
              <h3>Experience &amp; Continuous Improvement</h3>
              <p>
                Building on 36 years of industry experience while continuously
                evolving with modern technologies and construction practices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function WhyUs() {
  return (
    <>
      <section id={"why"}>
        <div className={"container"}>
          <div className={"why-grid"}>
            <div>
              <span className={"eyebrow reveal"}>Why Choose Us</span>
              <h2 className={"reveal d1"}>
                The <span className={"hl"}>professional touch</span> in every
                detail
              </h2>
              <p className={"lead reveal d2"}>
                We combine design thinking with on-site experience, so what is
                drawn is what gets built — properly, safely and on schedule.
              </p>
              <a
                href={"#contact"}
                className={"btn btn-primary reveal d3"}
                style={{ marginTop: "30px" }}
              >
                Book a Site Visit{" "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                >
                  <path d={"M5 12h14M13 6l6 6-6 6"} />
                </svg>
              </a>
            </div>
            <div className={"why-list"}>
              <div className={"why reveal"}>
                <div className={"ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path
                      d={"M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"}
                    />
                    <path d={"M9 12l2 2 4-4"} />
                  </svg>
                </div>
                <h3>Quality Assured</h3>
                <p>Tested materials and stage-wise quality inspections.</p>
              </div>
              <div className={"why reveal d1"}>
                <div className={"ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} />
                    <path d={"M12 7v5l3 3"} />
                  </svg>
                </div>
                <h3>On-Time Delivery</h3>
                <p>Planned schedules with regular progress updates.</p>
              </div>
              <div className={"why reveal d2"}>
                <div className={"ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M4 4h16v16H4z"} />
                    <path d={"M8 9h8M8 13h8M8 17h4"} />
                  </svg>
                </div>
                <h3>Transparent Pricing</h3>
                <p>Detailed estimates with no hidden costs.</p>
              </div>
              <div className={"why reveal d3"}>
                <div className={"ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <circle cx={"9"} cy={"8"} r={"3"} />
                    <circle cx={"17"} cy={"9"} r={"2.5"} />
                    <path
                      d={
                        "M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 20c0-2.5 1-4.5 4-4.5 1.5 0 2 .5 2 .5"
                      }
                    />
                  </svg>
                </div>
                <h3>Single-Point Team</h3>
                <p>Architects, engineers and builders working together.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
