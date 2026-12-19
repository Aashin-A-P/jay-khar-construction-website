import Image from "next/image";
import { portfolio, projectCategories, projectImage } from "@/config/portfolio";

export function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="proj-top">
          <div className="sec-head">
            <span className="eyebrow reveal">Our Projects</span>
            <h2 className="reveal d1">
              Work we&apos;re <span className="hl">proud of</span>
            </h2>
          </div>
          <div className="filters reveal d2" id="filters">
            <button className="on" data-f="all" aria-pressed="true">All</button>
            {Object.entries(projectCategories).map(([id, label]) => (
              <button key={id} data-f={id} aria-pressed="false">{label}</button>
            ))}
          </div>
        </div>

        <div className="proj-grid" id="projGrid">
          {portfolio.map(project => {
            const categories = project.interiorFrom ? [project.category, "interior"] : [project.category];
            const images = Array.from({ length: project.imageCount }, (_, index) => projectImage(project.slug, index + 1));
            const folder = "/portfolio/" + project.slug;
            const cover = folder + "/cover.webp";

            return (
              <article
                key={project.slug}
                className="proj reveal"
                data-cat={categories.join(" ")}
                data-photos={images.join(",")}
                data-interior-from={project.interiorFrom}
              >
                <div className="ph">
                  <Image
                    src={cover}
                    data-cover={cover}
                    data-interior-cover={project.interiorFrom === 2 ? folder + "/interior.webp" : undefined}
                    alt=""
                    width={760}
                    height={760}
                    loading="lazy"
                    unoptimized
                  />
                </div>
                <div className="info">
                  <span className="tag">{projectCategories[project.category]}</span>
                  <h3>{project.title}</h3>
                  <span className="loc">{project.imageCount} {project.imageCount === 1 ? "image" : "images"}</span>
                </div>
                <button className="proj-open" type="button" aria-label={"View " + project.title}>
                  <span className="zoom" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                    </svg>
                  </span>
                </button>
              </article>
            );
          })}
        </div>
        <div className="center-btn reveal">
          <a href="#contact" className="btn btn-outline">
            Start Your Project
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export function ProjectViewer() {
  return (
    <>
      <div
        className={"lb"}
        id={"lb"}
        role={"dialog"}
        aria-modal={"true"}
        aria-label={"Project photos"}
      >
        <div className={"lb-top"}>
          <div className={"lb-title"}>
            <span className={"tag"} id={"lbTag"}></span>
            <h3 id={"lbTitle"}></h3>
            <small id={"lbLoc"}></small>
          </div>
          <div className={"lb-act"}>
            <span className={"lb-count"} id={"lbCount"}></span>
            <button className={"lb-btn"} id={"lbClose"} aria-label={"Close"}>
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"2"}
              >
                <path d={"M6 6l12 12M18 6L6 18"} />
              </svg>
            </button>
          </div>
        </div>
        <div className={"lb-stage"}>
          <button
            className={"lb-btn lb-prev"}
            id={"lbPrev"}
            aria-label={"Previous photo"}
          >
            <svg
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
            >
              <path d={"M15 6l-6 6 6 6"} />
            </svg>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element -- The viewer sets the image URL on demand. */}
          <img className={"lb-img"} id={"lbImg"} alt={""} />
          <div className={"lb-ph"} id={"lbPh"}>
            Image unavailable
          </div>
          <button
            className={"lb-btn lb-next"}
            id={"lbNext"}
            aria-label={"Next photo"}
          >
            <svg
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
            >
              <path d={"M9 6l6 6-6 6"} />
            </svg>
          </button>
        </div>
        <div className={"lb-thumbs"} id={"lbThumbs"}></div>
      </div>
    </>
  );
}
