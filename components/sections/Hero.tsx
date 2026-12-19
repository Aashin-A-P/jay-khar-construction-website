export function Hero() {
  return (
    <>
      <section id={"home"} className={"full hero"} data-dark={""}>
        <div className={"slides"} id={"slides"}>
          <div
            className={"slide on"}
            data-title={"Courtyard Residence"}
            data-loc={"Residential · Marthandam"}
          >
            <div
              className={"img"}
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1920&q=80'),linear-gradient(120deg,#141A33,#3A4681 70%,#5A67A8)",
              }}
            ></div>
          </div>
          <div
            className={"slide"}
            data-title={"Commercial Complex"}
            data-loc={"Commercial · Nagercoil"}
          >
            <div
              className={"img"}
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80'),linear-gradient(120deg,#0D1226,#2F3A6E 60%,#4B58A0)",
              }}
            ></div>
          </div>
          <div
            className={"slide"}
            data-title={"Contemporary Villa"}
            data-loc={"Residential · Kanniyakumari"}
          >
            <div
              className={"img"}
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80'),linear-gradient(120deg,#141A33,#4B58A0 65%,#7A86C4)",
              }}
            ></div>
          </div>
          <div
            className={"slide"}
            data-title={"Living & Dining Interior"}
            data-loc={"Interior · Kuzhithurai"}
          >
            <div
              className={"img"}
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1920&q=80'),linear-gradient(120deg,#1B1F2E,#3A4681 55%,#6370B4)",
              }}
            ></div>
          </div>
          <div
            className={"slide"}
            data-title={"Church"}
            data-loc={"Church · Marthandam"}
          >
            <div
              className={"img"}
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1495582630316-0b481a069ce3?auto=format&fit=crop&w=1920&q=80'),linear-gradient(120deg,#0D1226,#3A4681 60%,#5A67A8)",
              }}
            ></div>
          </div>
        </div>
        <div className={"hero-shade"}></div>
        <div className={"hero-gridlines"}></div>
        <div className={"container"}>
          <div className={"hero-inner"}>
            <span className={"eyebrow reveal"}>
              36 Years · Marthandam, Kanniyakumari
            </span>
            <h1 className={"reveal d1"}>Builders with a Professional Touch</h1>
            <p className={"reveal d2"}>
              For 36 years, one trusted team for architecture, interiors,
              structural design and construction, from the first sketch to the
              final handover.
            </p>
            <div className={"hero-actions reveal d3"}>
              <a href={"#projects"} className={"btn btn-primary"}>
                View Our Projects{" "}
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                >
                  <path d={"M5 12h14M13 6l6 6-6 6"} />
                </svg>
              </a>
              <a href={"#contact"} className={"btn btn-ghost"}>
                Talk to Us
              </a>
            </div>
          </div>
        </div>
        <div className={"hero-foot"}>
          <div className={"container"}>
            <div className={"hero-tags reveal d4"}>
              <span>ARCHITECTURE</span>
              <span>INTERIOR</span>
              <span>STRUCTURAL</span>
              <span>BUILDER</span>
              <span>CONTRACTOR</span>
            </div>
            <div className={"slide-info reveal d4"}>
              <span className={"sample-tag"}>
                Sample photos · replace with your projects
              </span>
              <div className={"slide-cap"} id={"slideCap"}>
                Courtyard Residence<small>Residential · Marthandam</small>
              </div>
              <div className={"slide-ctrl"}>
                <button
                  className={"s-arrow"}
                  id={"sPrev"}
                  aria-label={"Previous project"}
                >
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M19 12H5M11 6l-6 6 6 6"} />
                  </svg>
                </button>
                <div className={"bars"} id={"bars"}></div>
                <span className={"slide-count"} id={"slideCount"}>
                  01 / 05
                </span>
                <button
                  className={"s-arrow"}
                  id={"sNext"}
                  aria-label={"Next project"}
                >
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path d={"M5 12h14M13 6l6 6-6 6"} />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
