export function Projects() {
  return (
    <>
      <section id={"projects"}>
        <div className={"container"}>
          <div className={"proj-top"}>
            <div className={"sec-head"}>
              <span className={"eyebrow reveal"}>Our Projects</span>
              <h2 className={"reveal d1"}>
                Work we&apos;re <span className={"hl"}>proud of</span>
              </h2>
            </div>
            <div className={"filters reveal d2"} id={"filters"}>
              <button className={"on"} data-f={"all"}>
                All
              </button>
              <button data-f={"residential"}>Residential</button>
              <button data-f={"commercial"}>Commercial</button>
              <button data-f={"institutional"}>Institutional</button>
              <button data-f={"church"}>Church</button>
              <button data-f={"interior"}>Interior</button>
            </div>
          </div>

          <div className={"proj-grid"} id={"projGrid"}>
            <article
              className={"proj reveal"}
              data-cat={"residential"}
              data-photos={
                "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=80, https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80, https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=2000&q=80"
              }
            >
              <div
                className={"ph"}
                style={{
                  background:
                    "url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80') center/cover,linear-gradient(160deg,#5A67A8,#1E2547)",
                }}
              >
                <em>Sample photo</em>
                <svg
                  viewBox={"0 0 300 200"}
                  fill={"none"}
                  stroke={"rgba(255,255,255,.35)"}
                >
                  <path
                    d={
                      "M20 200V110l90-60 90 60v90M130 200v-50h40v50M40 130h40v30H40zM200 200V120h80v80"
                    }
                  />
                </svg>
              </div>
              <span className={"zoom"}>
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                >
                  <path d={"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
                </svg>
              </span>
              <div className={"info"}>
                <span className={"tag"}>Residential</span>
                <h3>Courtyard Residence</h3>
                <span className={"loc"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path
                      d={"M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"}
                    />
                    <circle cx={"12"} cy={"10"} r={"2.5"} />
                  </svg>
                  Marthandam
                </span>
              </div>
            </article>
            <article className={"proj reveal d1"} data-cat={"commercial"}>
              <div
                className={"ph"}
                style={{
                  background:
                    "url('https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80') center/cover,linear-gradient(160deg,#3A4681,#0D1226)",
                }}
              >
                <em>Sample photo</em>
                <svg
                  viewBox={"0 0 300 200"}
                  fill={"none"}
                  stroke={"rgba(255,255,255,.35)"}
                >
                  <path
                    d={
                      "M40 200V40h120v160M160 200V90h100v110M60 60h80M60 90h80M60 120h80M60 150h80M180 110h60M180 140h60M180 170h60"
                    }
                  />
                </svg>
              </div>
              <span className={"zoom"}>
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                >
                  <path d={"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
                </svg>
              </span>
              <div className={"info"}>
                <span className={"tag"}>Commercial</span>
                <h3>Commercial Complex</h3>
                <span className={"loc"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path
                      d={"M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"}
                    />
                    <circle cx={"12"} cy={"10"} r={"2.5"} />
                  </svg>
                  Nagercoil
                </span>
              </div>
            </article>
            <article className={"proj reveal d2"} data-cat={"interior"}>
              <div
                className={"ph"}
                style={{
                  background:
                    "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80') center/cover,linear-gradient(160deg,#7A86C4,#2F3A6E)",
                }}
              >
                <em>Sample photo</em>
                <svg
                  viewBox={"0 0 300 200"}
                  fill={"none"}
                  stroke={"rgba(255,255,255,.35)"}
                >
                  <path
                    d={
                      "M0 160h300M40 160v-40h90v40M50 120v-20h70v20M180 160V60h70v100M190 80h50M190 110h50M215 60v100M140 40v30M125 70h30"
                    }
                  />
                </svg>
              </div>
              <span className={"zoom"}>
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                >
                  <path d={"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
                </svg>
              </span>
              <div className={"info"}>
                <span className={"tag"}>Interior</span>
                <h3>Living &amp; Dining Interior</h3>
                <span className={"loc"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path
                      d={"M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"}
                    />
                    <circle cx={"12"} cy={"10"} r={"2.5"} />
                  </svg>
                  Kuzhithurai
                </span>
              </div>
            </article>
            <article className={"proj reveal"} data-cat={"residential"}>
              <div
                className={"ph"}
                style={{
                  background:
                    "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80') center/cover,linear-gradient(160deg,#2F3A6E,#141A33)",
                }}
              >
                <em>Sample photo</em>
                <svg
                  viewBox={"0 0 300 200"}
                  fill={"none"}
                  stroke={"rgba(255,255,255,.35)"}
                >
                  <path
                    d={
                      "M10 200V120l70-50 70 50M40 200v-70h80v70M150 200V100l70-50 70 50v100M180 130h30v30h-30zM240 130h30v30h-30z"
                    }
                  />
                </svg>
              </div>
              <span className={"zoom"}>
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                >
                  <path d={"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
                </svg>
              </span>
              <div className={"info"}>
                <span className={"tag"}>Residential</span>
                <h3>Contemporary Villa</h3>
                <span className={"loc"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path
                      d={"M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"}
                    />
                    <circle cx={"12"} cy={"10"} r={"2.5"} />
                  </svg>
                  Kanniyakumari
                </span>
              </div>
            </article>
            <article className={"proj reveal d1"} data-cat={"commercial"}>
              <div
                className={"ph"}
                style={{
                  background:
                    "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80') center/cover,linear-gradient(160deg,#4B58A0,#1B1F2E)",
                }}
              >
                <em>Sample photo</em>
                <svg
                  viewBox={"0 0 300 200"}
                  fill={"none"}
                  stroke={"rgba(255,255,255,.35)"}
                >
                  <path
                    d={
                      "M20 200V80h260v120M20 80l130-50 130 50M60 110h40v40H60zM130 110h40v40h-40zM200 110h40v40h-40zM120 200v-30h60v30"
                    }
                  />
                </svg>
              </div>
              <span className={"zoom"}>
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                >
                  <path d={"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
                </svg>
              </span>
              <div className={"info"}>
                <span className={"tag"}>Commercial</span>
                <h3>Showroom &amp; Office Block</h3>
                <span className={"loc"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path
                      d={"M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"}
                    />
                    <circle cx={"12"} cy={"10"} r={"2.5"} />
                  </svg>
                  Marthandam
                </span>
              </div>
            </article>
            <article className={"proj reveal d2"} data-cat={"interior"}>
              <div
                className={"ph"}
                style={{
                  background:
                    "url('https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80') center/cover,linear-gradient(160deg,#6370B4,#1E2547)",
                }}
              >
                <em>Sample photo</em>
                <svg
                  viewBox={"0 0 300 200"}
                  fill={"none"}
                  stroke={"rgba(255,255,255,.35)"}
                >
                  <path
                    d={
                      "M0 170h300M30 170V90h110v80M30 120h110M85 90v80M180 170v-50h90v50M190 120V95h70v25M225 30v40M205 70h40"
                    }
                  />
                </svg>
              </div>
              <span className={"zoom"}>
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                >
                  <path d={"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
                </svg>
              </span>
              <div className={"info"}>
                <span className={"tag"}>Interior</span>
                <h3>Modular Kitchen</h3>
                <span className={"loc"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path
                      d={"M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"}
                    />
                    <circle cx={"12"} cy={"10"} r={"2.5"} />
                  </svg>
                  Thuckalay
                </span>
              </div>
            </article>
            <article className={"proj reveal"} data-cat={"institutional"}>
              <div
                className={"ph"}
                style={{
                  background:
                    "url('https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?auto=format&fit=crop&w=900&q=80') center/cover,linear-gradient(160deg,#4B58A0,#141A33)",
                }}
              >
                <em>Sample photo</em>
                <svg
                  viewBox={"0 0 300 200"}
                  fill={"none"}
                  stroke={"rgba(255,255,255,.35)"}
                >
                  <path
                    d={
                      "M20 200V90h260v110M20 90l130-55 130 55M130 200v-45h40v45M40 110h30v25H40zM90 110h30v25H90zM180 110h30v25h-30zM230 110h30v25h-30zM40 150h30v25H40zM230 150h30v25h-30zM150 35V10M150 10h20v12h-20"
                    }
                  />
                </svg>
              </div>
              <span className={"zoom"}>
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                >
                  <path d={"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
                </svg>
              </span>
              <div className={"info"}>
                <span className={"tag"}>Institutional</span>
                <h3>School Building</h3>
                <span className={"loc"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path
                      d={"M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"}
                    />
                    <circle cx={"12"} cy={"10"} r={"2.5"} />
                  </svg>
                  Kanniyakumari
                </span>
              </div>
            </article>
            <article className={"proj reveal d1"} data-cat={"church"}>
              <div
                className={"ph"}
                style={{
                  background:
                    "url('https://images.unsplash.com/photo-1599818539518-c5d59a0e2a08?auto=format&fit=crop&w=900&q=80') center/cover,linear-gradient(160deg,#5A67A8,#0D1226)",
                }}
              >
                <em>Sample photo</em>
                <svg
                  viewBox={"0 0 300 200"}
                  fill={"none"}
                  stroke={"rgba(255,255,255,.35)"}
                >
                  <path
                    d={
                      "M150 8v26M140 18h20M150 34l-30 40v126h60V74zM120 110l-80 30v60h80M180 110l80 30v60h-80M140 200v-40a10 10 0 0120 0v40M150 90a8 8 0 110 .1M60 160h20M220 160h20"
                    }
                  />
                </svg>
              </div>
              <span className={"zoom"}>
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                >
                  <path d={"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
                </svg>
              </span>
              <div className={"info"}>
                <span className={"tag"}>Church</span>
                <h3>Church</h3>
                <span className={"loc"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path
                      d={"M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"}
                    />
                    <circle cx={"12"} cy={"10"} r={"2.5"} />
                  </svg>
                  Marthandam
                </span>
              </div>
            </article>
            <article className={"proj reveal d2"} data-cat={"institutional"}>
              <div
                className={"ph"}
                style={{
                  background:
                    "url('https://images.unsplash.com/photo-1613896527026-f195d5c818ed?auto=format&fit=crop&w=900&q=80') center/cover,linear-gradient(160deg,#3A4681,#1B1F2E)",
                }}
              >
                <em>Sample photo</em>
                <svg
                  viewBox={"0 0 300 200"}
                  fill={"none"}
                  stroke={"rgba(255,255,255,.35)"}
                >
                  <path
                    d={
                      "M20 200V60h180v140M200 200V110h80v90M40 80h140M40 105h140M40 130h140M40 155h140M40 180h140M215 130h50M215 155h50M215 180h50M110 60V35h20v25"
                    }
                  />
                </svg>
              </div>
              <span className={"zoom"}>
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                >
                  <path d={"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"} />
                </svg>
              </span>
              <div className={"info"}>
                <span className={"tag"}>Institutional</span>
                <h3>College Academic Block</h3>
                <span className={"loc"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path
                      d={"M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"}
                    />
                    <circle cx={"12"} cy={"10"} r={"2.5"} />
                  </svg>
                  Nagercoil
                </span>
              </div>
            </article>
          </div>
          <div className={"center-btn reveal"}>
            <a href={"#contact"} className={"btn btn-outline"}>
              Start Your Project{" "}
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
        </div>
      </section>
    </>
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
            Photo coming soon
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
