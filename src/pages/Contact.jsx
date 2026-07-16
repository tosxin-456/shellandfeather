import { useState } from "react";
import PageHero from "../components/PageHero";
import { COMPANY } from "../data";

export default function Contact() {
  const [note, setNote] = useState({ msg: "", cls: "" });

  const onSubmit = (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim();
    const message = f.message.value.trim();
    if (!name || !message) {
      setNote({ msg: "Please add your name and a short message.", cls: "err" });
      return;
    }
    const subject = f.subject.value;
    const body =
      `Name: ${name}\n` +
      `Phone: ${f.phone.value.trim() || "-"}\n` +
      `Email: ${f.email.value.trim() || "-"}\n` +
      `Interested in: ${subject}\n\n` +
      message;
    const href =
      `mailto:${COMPANY.email}?subject=` +
      encodeURIComponent(`Website enquiry — ${subject} (${name})`) +
      `&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setNote({
      msg: `Opening your email app… If nothing happens, email us at ${COMPANY.email}.`,
      cls: "ok",
    });
    f.reset();
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        crumb="Contact"
        image="/images/office.jpg"
        lead="Ready to order, partner or just ask a question? Reach us any way you like."
      />

      <section className="section section--tint">
        <div className="container">
          <div className="contact">
            <div className="contact__info">
              <div className="cinfo reveal">
                <h3>Call us</h3>
                <p>
                  {COMPANY.phones.map((p, i) => (
                    <span key={p.tel}>
                      <a href={`tel:${p.tel}`}>{p.display}</a>
                      {i < COMPANY.phones.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
              <div className="cinfo reveal">
                <h3>WhatsApp</h3>
                <p>
                  {COMPANY.whatsapp.map((w, i) => (
                    <span key={w.link}>
                      <a href={w.link} target="_blank" rel="noopener">{w.display}</a>
                      {i < COMPANY.whatsapp.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
              <div className="cinfo reveal">
                <h3>Email</h3>
                <p><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
              </div>
              <div className="cinfo reveal">
                <h3>Office</h3>
                <p>{COMPANY.office}</p>
              </div>
              <div className="cinfo reveal">
                <h3>Farm</h3>
                <p>{COMPANY.farm}</p>
              </div>
              <div className="cinfo reveal">
                <h3>Follow us</h3>
                <div className="socials">
                  {COMPANY.socials.map((s) => (
                    <a key={s.label} href={s.url} target="_blank" rel="noopener" title={`${s.label} — ${s.handle}`}>
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form className="contact__form reveal" onSubmit={onSubmit} noValidate>
              <h3>Send a message</h3>
              <div className="field">
                <label htmlFor="cf-name">Name</label>
                <input type="text" id="cf-name" name="name" required placeholder="Your full name" />
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="cf-phone">Phone</label>
                  <input type="tel" id="cf-phone" name="phone" placeholder="080..." />
                </div>
                <div className="field">
                  <label htmlFor="cf-email">Email</label>
                  <input type="email" id="cf-email" name="email" placeholder="you@email.com" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="cf-subject">I'm interested in</label>
                <select id="cf-subject" name="subject">
                  <option>Poultry feed (bulk)</option>
                  <option>Fresh eggs (bulk supply)</option>
                  <option>Nutrition consulting</option>
                  <option>Organic fertiliser</option>
                  <option>Partnership / other</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="cf-message">Message</label>
                <textarea id="cf-message" name="message" rows="4" required placeholder="Tell us what you need…" />
              </div>
              <button type="submit" className="btn btn--red">Send message</button>
              <p className={`form-note ${note.cls}`} role="status" aria-live="polite">{note.msg}</p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
