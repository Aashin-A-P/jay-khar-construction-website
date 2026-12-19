export function Services() {
  return (
    <>
      <section id={"services"}>
        <div className={"container"}>
          <div className={"sec-head center"}>
            <span className={"eyebrow reveal"}>Our Services</span>
            <h2 className={"reveal d1"}>
              Everything your project needs,{" "}
              <span className={"hl"}>under one roof</span>
            </h2>
            <p className={"lead reveal d2"}>
              Integrated services that take your building from idea to
              keys-in-hand without juggling multiple vendors.
            </p>
          </div>
          <div className={"svc-grid"}>
            <div className={"svc reveal d0"}>
              <a
                href={"#contact"}
                className={"go"}
                aria-label={"Enquire about Architecture"}
              >
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2.4"}
                >
                  <path d={"M7 17L17 7M8 7h9v9"} />
                </svg>
              </a>
              <h3>Architecture</h3>
              <p>
                Functional, climate-responsive design tailored to your site,
                budget and lifestyle.
              </p>
              <div className={"chips"}>
                <span>Concept &amp; planning</span>
                <span>3D visualisation</span>
                <span>Approval drawings</span>
              </div>
              <div className={"art"} data-scene={"architecture"}></div>
            </div>
            <div className={"svc reveal d1"}>
              <a
                href={"#contact"}
                className={"go"}
                aria-label={"Enquire about Interior Design"}
              >
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2.4"}
                >
                  <path d={"M7 17L17 7M8 7h9v9"} />
                </svg>
              </a>
              <h3>Interior Design</h3>
              <p>
                Interiors that balance looks, comfort and practical everyday
                use.
              </p>
              <div className={"chips"}>
                <span>Space planning</span>
                <span>Modular kitchens</span>
                <span>Lighting &amp; finishes</span>
              </div>
              <div className={"art"} data-scene={"interior"}></div>
            </div>
            <div className={"svc reveal d2"}>
              <a
                href={"#contact"}
                className={"go"}
                aria-label={"Enquire about Structural Design"}
              >
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2.4"}
                >
                  <path d={"M7 17L17 7M8 7h9v9"} />
                </svg>
              </a>
              <h3>Structural Design</h3>
              <p>
                Safe, efficient and code-compliant structures engineered for
                long life.
              </p>
              <div className={"chips"}>
                <span>Structural analysis</span>
                <span>RCC &amp; steel design</span>
                <span>Detailing &amp; BOQ</span>
              </div>
              <div className={"art"} data-scene={"structural"}></div>
            </div>
            <div className={"svc reveal d0"}>
              <a
                href={"#contact"}
                className={"go"}
                aria-label={"Enquire about Builder"}
              >
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2.4"}
                >
                  <path d={"M7 17L17 7M8 7h9v9"} />
                </svg>
              </a>
              <h3>Builder</h3>
              <p>
                End-to-end construction of homes, commercial, institutional and
                church buildings, with quality control at every stage.
              </p>
              <div className={"chips"}>
                <span>Residential</span>
                <span>Commercial</span>
                <span>Institutional</span>
                <span>Churches</span>
              </div>
              <div className={"art"} data-scene={"builder"}></div>
            </div>
            <div className={"svc reveal d1"}>
              <a
                href={"#contact"}
                className={"go"}
                aria-label={"Enquire about Contractor"}
              >
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2.4"}
                >
                  <path d={"M7 17L17 7M8 7h9v9"} />
                </svg>
              </a>
              <h3>Contractor</h3>
              <p>
                Reliable civil contracting with skilled workers, planned
                schedules and clear costing.
              </p>
              <div className={"chips"}>
                <span>Civil &amp; finishing</span>
                <span>Renovation &amp; extension</span>
                <span>Labour &amp; material</span>
              </div>
              <div className={"art"} data-scene={"contractor"}></div>
            </div>
            <div className={"svc reveal d2"}>
              <a
                href={"#contact"}
                className={"go"}
                aria-label={"Enquire about Project Management"}
              >
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2.4"}
                >
                  <path d={"M7 17L17 7M8 7h9v9"} />
                </svg>
              </a>
              <h3>Project Management</h3>
              <p>
                Planning, cost tracking and site supervision that keep your
                project on time and on budget.
              </p>
              <div className={"chips"}>
                <span>Scheduling</span>
                <span>Cost estimation</span>
                <span>Quality audits</span>
              </div>
              <div className={"art"} data-scene={"pm"}></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Process() {
  return (
    <>
      <section id={"process"} data-dark={""}>
        <div className={"container"}>
          <div className={"sec-head center"}>
            <span className={"eyebrow reveal"}>How We Work</span>
            <h2 className={"reveal d1"}>
              A clear process from idea to handover
            </h2>
            <p className={"lead reveal d2"}>
              Five well-defined stages keep you informed and in control
              throughout your project.
            </p>
          </div>
          <div className={"steps"}>
            <div className={"step reveal"}>
              <div className={"dot"}>01</div>
              <h3>Consultation</h3>
              <p>Understanding your needs, site and budget.</p>
            </div>
            <div className={"step reveal d1"}>
              <div className={"dot"}>02</div>
              <h3>Design</h3>
              <p>Plans, 3D views and structural design.</p>
            </div>
            <div className={"step reveal d2"}>
              <div className={"dot"}>03</div>
              <h3>Estimation</h3>
              <p>Transparent BOQ and project schedule.</p>
            </div>
            <div className={"step reveal d3"}>
              <div className={"dot"}>04</div>
              <h3>Construction</h3>
              <p>Supervised execution with quality checks.</p>
            </div>
            <div className={"step reveal d4"}>
              <div className={"dot"}>05</div>
              <h3>Handover</h3>
              <p>Final inspection and keys to you.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
