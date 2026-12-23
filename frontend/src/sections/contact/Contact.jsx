import { useRef, useState } from "react";
import { Copy, ArrowUpRight } from "lucide-react";
import "./Contact.css";

const CONTACT_EMAIL = "your-email@example.com";

function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = CONTACT_EMAIL;
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      document.execCommand("copy");
      temporaryInput.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    // Honeypot: jika terisi, anggap sebagai spam.
    if (formData.get("website")) return;

    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const message = formData.get("message").trim();

    const newErrors = {};

    if (!name) newErrors.name = "Nama wajib diisi.";
    if (!email) {
      newErrors.email = "Email wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Format email tidak valid.";
    }
    if (!message) newErrors.message = "Pesan wajib diisi.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setStatus("Periksa kembali kolom yang masih salah.");

      if (newErrors.name) nameRef.current?.focus();
      else if (newErrors.email) emailRef.current?.focus();
      else messageRef.current?.focus();

      return;
    }

    const subject = encodeURIComponent(`Portfolio Contact - ${name}`);
    const body = encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`,
    );

    setStatus("Membuka aplikasi email...");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section band-accent">
      <div className="contact-container">
        <div className="contact-heading">
          <span className="mono">04 / CONTACT</span>
          <h2 className="cond title">LET'S TALK.</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <p className="contact-lead">
              Punya proyek, ide, atau sekadar ingin menyapa? Saya terbuka untuk
              diskusi dan kesempatan baru.
            </p>

            <div className="contact-email">
              <span className="mono">EMAIL ME AT</span>

              <div className="contact-email-row">
                <a href={`mailto:${CONTACT_EMAIL}`} className="cond">
                  {CONTACT_EMAIL}
                </a>

                <button
                  type="button"
                  className="contact-copy"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                >
                  <Copy size={18} />
                </button>
              </div>

              <span className="mono contact-copy-status" aria-live="polite">
                {copied ? "EMAIL COPIED!" : ""}
              </span>
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/Fiii30"
                target="_blank"
                rel="noreferrer"
              >
                GITHUB
                <ArrowUpRight size={16} />
              </a>

              <a
                href="www.linkedin.com/in/muhammad-wafi-akrizky"
                target="_blank"
                rel="noreferrer"
              >
                LINKEDIN
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-field">
              <label htmlFor="contact-name" className="mono">
                YOUR NAME
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                placeholder="Nama kamu"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                onChange={() => setErrors((prev) => ({ ...prev, name: "" }))}
              />
              {errors.name && (
                <span id="name-error" className="contact-error">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email" className="mono">
                YOUR EMAIL
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                placeholder="email@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                onChange={() => setErrors((prev) => ({ ...prev, email: "" }))}
              />
              {errors.email && (
                <span id="email-error" className="contact-error">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message" className="mono">
                YOUR MESSAGE
              </label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows="4"
                placeholder="Ceritakan sesuatu..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                onChange={() => setErrors((prev) => ({ ...prev, message: "" }))}
              />
              {errors.message && (
                <span id="message-error" className="contact-error">
                  {errors.message}
                </span>
              )}
            </div>

            {/* Honeypot untuk membantu menyaring bot spam */}
            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex="-1"
                autoComplete="off"
              />
            </div>

            <p className="contact-status mono" role="status">
              {status}
            </p>

            <button type="submit" className="btn contact-submit">
              SEND MESSAGE <ArrowUpRight size={18} />
            </button>
          </form>
        </div>

        <div className="contact-footer mono">
          <span>© {new Date().getFullYear()} — MUH WAFI</span>
          <span>BUILT WITH PURPOSE.</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
