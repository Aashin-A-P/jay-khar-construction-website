export function Faq() {
  return (
    <>
      <section id={"faq"}>
        <div className={"container"}>
          <div className={"sec-head center"}>
            <span className={"eyebrow reveal"}>FAQ</span>
            <h2 className={"reveal d1"}>Frequently asked questions</h2>
          </div>
          <div className={"faq-wrap"}>
            <div className={"qa reveal"}>
              <button>
                Do you handle both design and construction?<i></i>
              </button>
              <div className={"a"}>
                <p>
                  Yes. We provide architecture, interior design, structural
                  design and construction, so you can work with a single team
                  for the entire project.
                </p>
              </div>
            </div>
            <div className={"qa reveal"}>
              <button>
                Which areas do you work in?<i></i>
              </button>
              <div className={"a"}>
                <p>
                  We are based in Marthandam and take up projects across
                  Kanniyakumari district and nearby regions. Contact us to check
                  for your location.
                </p>
              </div>
            </div>
            <div className={"qa reveal"}>
              <button>
                How is the construction cost estimated?<i></i>
              </button>
              <div className={"a"}>
                <p>
                  After finalising the design, we prepare a detailed bill of
                  quantities (BOQ) and estimate, so you know exactly what is
                  included before work begins.
                </p>
              </div>
            </div>
            <div className={"qa reveal"}>
              <button>
                Do you help with building plan approvals?<i></i>
              </button>
              <div className={"a"}>
                <p>
                  Yes. We prepare the approval drawings and documents required
                  for submission to the local authority.
                </p>
              </div>
            </div>
            <div className={"qa reveal"}>
              <button>
                Can you take up renovation or extension work?<i></i>
              </button>
              <div className={"a"}>
                <p>
                  Yes. We handle renovations, extensions and interior upgrades
                  for both homes and commercial spaces.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
