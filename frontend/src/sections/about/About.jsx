import { useState } from "react";
import "./About.css";
import { experiences, skillGroups, principles, randomFacts } from "../data";


function About() {
  const [openExperience, setOpenExperience] = useState(0);
  const [activeSkill, setActiveSkill] = useState("FRONTEND");
  const [factIndex, setFactIndex] = useState(0);

  const showNextFact = () => {
    setFactIndex((current) => (current + 1) % randomFacts.length);
  };

  return (
    <section id="about" className="about-section">
      <div className="about-intro">
        <div className="about-heading">
          <span className="mono mute">02 / ABOUT</span>
          <h2 className="cond sub-title">
            ABOUT
            <br />
            ME.
          </h2>
        </div>

        <div className="about-lead">
          <p className="lead">
            Saya seorang pengembang web yang tertarik membangun produk digital
            dengan menggabungkan teknologi, logika, dan pengalaman pengguna.
          </p>
        </div>

        <div className="about-description">
          <p>
            Saat ini saya menempuh pendidikan Sistem Informasi di Universitas
            Pamulang. Saya memiliki latar belakang Rekayasa Perangkat Lunak dan
            terus mengembangkan kemampuan dalam membangun aplikasi web.
          </p>
          <p>
            Saya senang mengeksplorasi proses pengembangan aplikasi secara
            menyeluruh, mulai dari merancang antarmuka, membangun API, mengelola
            database, hingga mengintegrasikan layanan pihak ketiga.
          </p>
        </div>

        <div className="about-fact">
          <span className="mono mute">A LITTLE MORE ABOUT ME</span>
          <p className="about-fact-text">{randomFacts[factIndex]}</p>
          <button
            type="button"
            className="about-fact-button"
            onClick={showNextFact}
          >
            FAKTA LAIN ↗
          </button>
        </div>
      </div>

      {/* EXPERIENCE */}
      <div className="about-experience">
        <div className="about-section-heading">
          <span className="mono mute">01 — EXPERIENCE</span>
          <h3 className="cond sub-title">EXPERIENCE.</h3>
        </div>

        <div className="experience-list">
          {experiences.map((experience, index) => {
            const isOpen = openExperience === index;

            return (
              <article
                key={experience.company}
                className={`experience-item ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="experience-trigger"
                  onClick={() => setOpenExperience(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className="experience-period mono">
                    {experience.period}
                  </span>

                  <span className="experience-title">
                    <span className="cond">{experience.role}</span>
                    <span className="experience-company">
                      {experience.company}
                    </span>
                  </span>

                  <span className="experience-icon">{isOpen ? "−" : "+"}</span>
                </button>

                <div
                  className={`experience-content ${isOpen ? "expanded" : ""}`}
                >
                  <div className="experience-content-inner">
                    <p>{experience.description}</p>

                    <ul>
                      {experience.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>

                    <div className="about-chips">
                      {experience.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* SKILLS */}
      <div className="about-skills band-ink">
        <div className="skills-heading">
          <span className="mono mute">02 — CAPABILITIES</span>
          <h3 className="cond sub-title">MY STACK.</h3>
        </div>

        <div className="skills-tabs" role="tablist" aria-label="Kategori skill">
          {Object.keys(skillGroups).map((group) => (
            <button
              key={group}
              type="button"
              role="tab"
              aria-selected={activeSkill === group}
              className={`skills-tab ${activeSkill === group ? "active" : ""}`}
              onClick={() => setActiveSkill(group)}
            >
              {group}
            </button>
          ))}
        </div>

        <div className="skills-list" role="tabpanel">
          {skillGroups[activeSkill].map((skill) => (
            <div className="skill-item" key={skill.name}>
              <div className="skill-info">
                <span>{skill.name}</span>
                <span className="mono mute">{skill.label}</span>
              </div>

              <div
                className="skill-level"
                aria-label={`Indikator level ${skill.level} dari 5`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <span
                    key={index}
                    className={index < skill.level ? "filled" : ""}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="skills-note mono mute">
          SKILL LEVELS REPRESENT PERSONAL PROJECT EXPERIENCE.
        </p>
      </div>

      {/* PRINCIPLES */}
      <div className="about-principles">
        <div className="about-section-heading">
          <span className="mono mute">03 — APPROACH</span>
          <h3 className="cond sub-title">HOW I THINK.</h3>
        </div>

        <div className="principles-grid">
          {principles.map((principle) => (
            <article className="principle-item" key={principle.number}>
              <span className="mono mute">{principle.number}</span>
              <h4 className="cond">{principle.title}</h4>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </div>

      {/* EDUCATION */}
      <div className="about-education">
        <div className="about-section-heading">
          <span className="mono mute">04 — EDUCATION</span>
          <h3 className="cond sub-title">EDUCATION.</h3>
        </div>

        <div className="education-list">
          <article className="education-item">
            <span className="mono mute">2024 — PRESENT</span>
            <div>
              <h4>UNIVERSITAS PAMULANG</h4>
              <p>S1 Sistem Informasi</p>
            </div>
            <span className="mono mute">01</span>
          </article>

          <article className="education-item">
            <span className="mono mute">2021 — 2024</span>
            <div>
              <h4>SMK MEDIA INFORMATIKA</h4>
              <p>Rekayasa Perangkat Lunak</p>
            </div>
            <span className="mono mute">02</span>
          </article>
        </div>
      </div>
    </section>
  );
}

export default About;