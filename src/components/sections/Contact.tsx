import { ContactForm } from "@/components/forms/ContactForm";
import { contactFieldLimits } from "@/config/form-limits";

export function Contact() {
  return (
    <>
      <section id={"contact"}>
        <div className={"container"}>
          <div className={"sec-head center"}>
            <span className={"eyebrow reveal"}>Contact Us</span>
            <h2 className={"reveal d1"}>
              Let&apos;s build <span className={"hl"}>something great</span>
            </h2>
            <p className={"lead reveal d2"}>
              Tell us about your project and our team will get back to you
              shortly.
            </p>
          </div>
          <div className={"contact-grid"}>
            <div className={"c-card reveal"}>
              <h3>Jay-Khar Construction Pvt. Ltd</h3>
              <p>Builders with Professional Touch</p>
              <div className={"c-item"}>
                <span className={"ic"}>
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
                </span>
                <div>
                  <small>Office</small>Josh Square, 5/116, Railway Station Road,
                  <br />
                  Marthandam, Kanniyakumari – 629 165
                </div>
              </div>
              <div className={"c-item"}>
                <span className={"ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <path
                      d={
                        "M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z"
                      }
                    />
                  </svg>
                </span>
                <div>
                  <small>Phone</small>
                  <a href={"tel:+919443370985"}>+91 94433 70985</a>
                  <br />
                  <a href={"tel:+917094808402"}>+91 70948 08402</a>
                </div>
              </div>
              <div className={"c-item"}>
                <span className={"ic"}>
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} />
                    <path d={"M12 7v5l3 3"} />
                  </svg>
                </span>
                <div>
                  <small>Office Hours</small>Mon – Sat · 9:30 AM – 6:30 PM
                </div>
              </div>
              <div className={"c-item"} style={{ marginBottom: "22px" }}>
                <div>
                  <small>Follow Us</small>
                  <div className={"social"} style={{ marginTop: "8px" }}>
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
              </div>
              <div className={"map"}>
                <a
                  className={"map-fallback"}
                  href={
                    "https://www.google.com/maps/place/Jay-khar+Construction+Private+Limited/@8.3027408,77.2191873,17z/data=!3m1!4b1!4m6!3m5!1s0x3b04557bc5517fc3:0x285433fcbdd78835!8m2!3d8.3027355!4d77.2217622!16s%2Fg%2F11h0ykmdnj"
                  }
                  target={"_blank"}
                  rel={"noopener"}
                  aria-label={"Open location in Google Maps"}
                >
                  <svg
                    viewBox={"0 0 480 240"}
                    preserveAspectRatio={"xMidYMid slice"}
                  >
                    <rect width={"480"} height={"240"} fill={"#E9ECF5"} />
                    <g fill={"#DDE2EF"}>
                      <rect
                        x={"20"}
                        y={"20"}
                        width={"110"}
                        height={"70"}
                        rx={"6"}
                      />
                      <rect
                        x={"150"}
                        y={"20"}
                        width={"90"}
                        height={"70"}
                        rx={"6"}
                      />
                      <rect
                        x={"300"}
                        y={"15"}
                        width={"160"}
                        height={"80"}
                        rx={"6"}
                      />
                      <rect
                        x={"20"}
                        y={"150"}
                        width={"140"}
                        height={"75"}
                        rx={"6"}
                      />
                      <rect
                        x={"290"}
                        y={"150"}
                        width={"70"}
                        height={"75"}
                        rx={"6"}
                      />
                      <rect
                        x={"380"}
                        y={"150"}
                        width={"85"}
                        height={"75"}
                        rx={"6"}
                      />
                    </g>
                    <rect
                      x={"185"}
                      y={"150"}
                      width={"80"}
                      height={"75"}
                      rx={"6"}
                      fill={"#D6EBD3"}
                    />
                    <path
                      d={"M-10 120 C 120 112, 260 128, 490 116"}
                      stroke={"#fff"}
                      strokeWidth={"22"}
                      fill={"none"}
                    />
                    <path
                      d={"M-10 120 C 120 112, 260 128, 490 116"}
                      stroke={"#F7D98B"}
                      strokeWidth={"2"}
                      strokeDasharray={"10 8"}
                      fill={"none"}
                    />
                    <path
                      d={"M270 -10 L 275 250"}
                      stroke={"#fff"}
                      strokeWidth={"14"}
                    />
                    <path
                      d={"M140 -10 L 135 250"}
                      stroke={"#fff"}
                      strokeWidth={"9"}
                    />
                    <path
                      d={"M-10 205 L 490 198"}
                      stroke={"#fff"}
                      strokeWidth={"8"}
                    />
                    <path
                      d={"M-10 60 Q 200 40 490 70"}
                      stroke={"#8C93A8"}
                      strokeWidth={"3"}
                      fill={"none"}
                    />
                    <path
                      d={"M-10 60 Q 200 40 490 70"}
                      stroke={"#E9ECF5"}
                      strokeWidth={"1.5"}
                      strokeDasharray={"6 6"}
                      fill={"none"}
                    />
                    <text
                      x={"330"}
                      y={"112"}
                      fontFamily={"Inter,Arial"}
                      fontSize={"9"}
                      fill={"#6B7290"}
                    >
                      Railway Station Rd
                    </text>
                    <text
                      x={"20"}
                      y={"50"}
                      fontFamily={"Inter,Arial"}
                      fontSize={"8"}
                      fill={"#8C93A8"}
                    >
                      Railway line
                    </text>
                    <text
                      x={"190"}
                      y={"190"}
                      fontFamily={"Inter,Arial"}
                      fontSize={"8"}
                      fill={"#5E8A59"}
                    >
                      Park
                    </text>
                  </svg>
                  <span className={"pin"}>
                    <i></i>
                    <svg viewBox={"0 0 24 24"} fill={"#E2703A"}>
                      <path
                        d={
                          "M12 1.5A7.5 7.5 0 004.5 9c0 5.6 7.5 13.5 7.5 13.5S19.5 14.6 19.5 9A7.5 7.5 0 0012 1.5z"
                        }
                      />
                      <circle cx={"12"} cy={"9"} r={"3"} fill={"#fff"} />
                    </svg>
                  </span>
                  <span className={"map-label"}>
                    <b>Jay-Khar Construction Pvt. Ltd</b>Josh Square, Railway
                    Station Rd, Marthandam
                  </span>
                </a>
                <iframe
                  id={"gmap"}
                  hidden
                  title={"Jay-Khar Construction on Google Maps"}
                  data-src={
                    "https://maps.google.com/maps?q=Jay-khar%20Construction%20Private%20Limited%408.3027355,77.2217622&z=17&output=embed"
                  }
                  allowFullScreen
                  referrerPolicy={"no-referrer-when-downgrade"}
                ></iframe>
              </div>
              <a
                className={"map-link"}
                href={
                  "https://www.google.com/maps/place/Jay-khar+Construction+Private+Limited/@8.3027408,77.2191873,17z/data=!3m1!4b1!4m6!3m5!1s0x3b04557bc5517fc3:0x285433fcbdd78835!8m2!3d8.3027355!4d77.2217622!16s%2Fg%2F11h0ykmdnj"
                }
                target={"_blank"}
                rel={"noopener"}
              >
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
                Open in Google Maps &amp; get directions
              </a>
            </div>
            <ContactForm>
              <h3>Request a Quote</h3>
              <div className={"row"}>
                <div className={"field"}>
                  <label htmlFor={"n"}>Full Name</label>
                  <input
                    id={"n"}
                    name="name"
                    maxLength={contactFieldLimits.name}
                    required
                    placeholder={"Your name"}
                  />
                </div>
                <div className={"field"}>
                  <label htmlFor={"p"}>Phone</label>
                  <input
                    id={"p"}
                    name="phone"
                    type={"tel"}
                    maxLength={contactFieldLimits.phone}
                    required
                    placeholder={"+91"}
                  />
                </div>
              </div>
              <div className={"row"}>
                <div className={"field"}>
                  <label htmlFor={"s"}>Service</label>
                  <select id={"s"} name="project_type">
                    <option>Architecture</option>
                    <option>Interior Design</option>
                    <option>Structural Design</option>
                    <option>Construction (Builder)</option>
                    <option>Contract Work</option>
                    <option>Project Management</option>
                    <option>Career Enquiry</option>
                  </select>
                </div>
                <div className={"field"}>
                  <label htmlFor={"l"}>Project Location</label>
                  <input id="l" name="location" maxLength={contactFieldLimits.location} placeholder="Town / area" />
                </div>
              </div>
              <div className={"field"}>
                <label htmlFor={"m"}>Message</label>
                <textarea
                  id={"m"}
                  name="message"
                  maxLength={contactFieldLimits.message}
                  placeholder={"Plot size, building type, budget, timeline…"}
                ></textarea>
              </div>
              <div className="quote-actions">
                <button className="btn btn-primary" type="submit">
                  Send on WhatsApp
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
                <button
                  type="submit"
                  className="btn btn-outline"
                  id="emailEnquiry"
                >
                  Send by email
                </button>
              </div>
            </ContactForm>
          </div>
        </div>
      </section>
    </>
  );
}
