import { useEffect, useRef, useState } from "react";
import "./Hero.css";

const nameLines = ["MUHAMMAD", "WAFI", "AKRIZKY."];

function AnimatedName({ text, startIndex = 0 }) {
  return (
    <span className="hero-name-line">
      {Array.from(text).map((character, index) => (
        <span
          key={`${character}-${index}`}
          className="hero-letter"
          style={{
            "--letter-index": startIndex + index,
          }}
        >
          {character === " " ? "\u00A0" : character}
        </span>
      ))}
    </span>
  );
}

function Hero() {
  const heroRef = useRef(null);
  const [hasPhoto, setHasPhoto] = useState(true);
  const [clock, setClock] = useState("--.--.--");

  // Memperbarui jam digital setiap detik.
  useEffect(() => {
    const updateClock = () => {
      const parts = new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).formatToParts(new Date());

      const time = parts
        .filter((part) => ["hour", "minute", "second"].includes(part.type))
        .map((part) => part.value)
        .join(".");

      setClock(time);
    };

    updateClock();

    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  // Interaksi ketebalan huruf berdasarkan jarak mouse.
  const handlePointerMove = (event) => {
    // Efek hanya berjalan menggunakan mouse.
    if (event.pointerType !== "mouse") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const container = heroRef.current;
    if (!container) return;

    const letters = container.querySelectorAll(".hero-letter");

    letters.forEach((letter) => {
      // Hentikan animasi CSS agar tidak menimpa perubahan dari JavaScript.
      letter.style.animation = "none";

      const rect = letter.getBoundingClientRect();

      // Cari titik tengah setiap huruf.
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Hitung jarak mouse ke titik tengah huruf.
      const distance = Math.hypot(
        event.clientX - centerX,
        event.clientY - centerY,
      );

      // Radius pengaruh dihitung berdasarkan ukuran huruf.
      const fontSize = parseFloat(window.getComputedStyle(letter).fontSize);
      const radius = fontSize * 1.5;

      // Semakin dekat mouse, semakin tinggi nilai proximity.
      const proximity = Math.max(0, 1 - distance / radius);

      // Ketebalan bergerak dari 420 sampai 900.
      const weight = 420 + 480 * proximity;

      letter.style.fontVariationSettings = `"wdth" 62, "wght" ${weight}`;
    });
  };

  const handlePointerLeave = () => {
    const container = heroRef.current;
    if (!container) return;

    container.querySelectorAll(".hero-letter").forEach((letter) => {
      // Kembalikan ke ketebalan normal.
      letter.style.fontVariationSettings = '"wdth" 62, "wght" 420';
    });
  };

  return (
    <section id="home" className="portfolio-section hero-section">
      <div className="hero-inner">
        {/* Informasi kecil di bagian atas */}
        <div className="hero-topline">
          <span className="mono mute">PORTFOLIO / 2026</span>
          <span className="mono mute">FULL STACK DEVELOPER</span>
        </div>

        {/* Nama besar dan foto profil */}
        <div className="hero-visual">
          <h1
            ref={heroRef}
            className="hero-name"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            {nameLines.map((line, lineIndex) => (
              <AnimatedName
                key={line}
                text={line}
                startIndex={lineIndex * 10}
              />
            ))}
          </h1>

          <div className="hero-photo-wrap">
            <div className="hero-photo-accent" />

            {hasPhoto ? (
              <img
                src="/my1.jpeg"
                alt="Foto profil"
                className="hero-photo"
                onError={() => setHasPhoto(false)}
              />
            ) : (
              <div className="hero-photo-placeholder">
                <span className="cond">YOUR PHOTO</span>
                <span className="mono">4:5 / PROFILE</span>
              </div>
            )}
          </div>
        </div>

        {/* Informasi profil */}
        <div className="hero-information">
          <div className="hero-description">
            <h2 className="cond hero-role">
              FULL STACK
              <br />
              DEVELOPER
            </h2>

            <p>
              Saya membangun aplikasi web dengan fokus pada pengalaman pengguna,
              struktur kode, dan solusi teknologi yang bermanfaat.
            </p>
          </div>

          <div className="hero-location">
            <span className="mono mute">LOCATION</span>
            <p>Jakarta, Indonesia</p>

            <div className="hero-status">
              <span className="hero-status-dot" />
              <span className="mono">OPEN TO COLLABORATION</span>
            </div>
          </div>

          <div className="hero-clock">
            <span className="mono mute">LOCAL TIME / WIB</span>
            <p className="hero-clock-time">{clock}</p>
            <span className="mono mute">ASIA / JAKARTA</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
