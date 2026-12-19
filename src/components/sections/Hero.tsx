import { featuredProjects } from "@/config/portfolio";

export function Hero() {
  return (
    <>
      <section id={"home"} className={"full hero"} data-dark={""}>
        <div className="slides" id="slides" aria-hidden="true">
          {featuredProjects.map((project, index) => (
            <div
              key={project.title}
              className={index === 0 ? "slide on" : "slide"}
              data-title={project.title}
              data-category={project.category}
              data-image={project.image}
            >
              <div
                className="img"
                style={index === 0 ? { backgroundImage: 'url("' + project.image + '")' } : undefined}
              />
            </div>
          ))}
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
              <div className="slide-cap" id="slideCap">
                {featuredProjects[0].title}
                <small>{featuredProjects[0].category}</small>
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
                  01 / {String(featuredProjects.length).padStart(2, "0")}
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
