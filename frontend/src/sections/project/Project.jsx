import { useRef, useState } from "react";
import "./Project.css";
import { projects } from "../data";


function Project() {
  const [openProject, setOpenProject] = useState(-1);
  const [previewProject, setPreviewProject] = useState(null);
  const previewRef = useRef(null);

  // Mengikuti posisi mouse untuk floating preview.
  const handlePreviewMove = (event) => {
    if (event.pointerType !== "mouse") return;

    if (!previewRef.current) return;

    previewRef.current.style.left = `${event.clientX}px`;
    previewRef.current.style.top = `${event.clientY}px`;
  };

  const showPreview = (project) => {
    setPreviewProject(project);
  };

  const hidePreview = () => {
    setPreviewProject(null);
  };

  return (
    <section id="project" className="project-section">
      {/* PROJECT HEADER */}
      <div className="project-header">
        <span className="mono mute">03 / SELECTED WORKS</span>
        <h2 className="cond title">
          PROJECT<span>.</span>
        </h2>
        <p className="project-intro">
          Beberapa karya dan aplikasi yang saya bangun sebagai bagian dari
          proses belajar dan eksplorasi pengembangan perangkat lunak.
        </p>
      </div>

      {/* PROJECT LIST */}
      <div className="project-list">
        {projects.map((project, index) => {
          const isOpen = openProject === index;

          return (
            <article
              key={project.id}
              className={`project-item ${isOpen ? "is-open" : ""}`}
              onPointerEnter={() => showPreview(project)}
              onPointerLeave={hidePreview}
              onPointerMove={handlePreviewMove}
            >
              <button
                type="button"
                className="project-trigger"
                onClick={() => setOpenProject(isOpen ? -1 : index)}
                aria-expanded={isOpen}
              >
                <span className="project-number mono">{project.id}</span>

                <span className="project-name cond">{project.name}</span>

                <span className="project-meta">
                  <span className="mono">{project.year}</span>
                  <span className="mono project-category">
                    {project.category}
                  </span>
                </span>

                <span className="project-icon">{isOpen ? "−" : "+"}</span>
              </button>

              {/* PROJECT DETAIL */}
              <div className={`project-content ${isOpen ? "expanded" : ""}`}>
                <div className="project-content-inner">
                  {/* COVER */}
                  <div className={`project-cover ${project.coverTheme}`}>
                    <span className="mono project-cover-index">
                      PROJECT / {project.id}
                    </span>

                    <span className="cond project-cover-title">
                      {project.name}
                    </span>

                    <span className="mono project-cover-label">
                      {project.coverLabel}
                    </span>
                  </div>

                  {/* DESCRIPTION */}
                  <div className="project-detail">
                    <span className="mono mute">{project.type}</span>

                    <h3 className="cond project-detail-title">
                      {project.name}
                    </h3>

                    <p>{project.description}</p>

                    <div className="project-contribution">
                      <h4 className="mono">MY CONTRIBUTION</h4>
                      <p>{project.contribution}</p>
                    </div>

                    <div className="project-features">
                      <h4 className="mono">KEY FEATURES</h4>
                      <ul>
                        {project.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="project-technologies">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    {/* PROJECT LINKS */}
                    {(project.github || project.demo) && (
                      <div className="project-actions">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-line project-button"
                          >
                            GITHUB ↗
                          </a>
                        )}

                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="btn project-button"
                          >
                            LIVE DEMO ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* FLOATING PREVIEW */}
      <div
        ref={previewRef}
        className={`project-floating-preview ${
          previewProject ? "visible" : ""
        }`}
        aria-hidden="true"
      >
        {previewProject && (
          <div className={`project-preview-art ${previewProject.coverTheme}`}>
            <span className="mono">PROJECT / {previewProject.id}</span>
            <span className="cond">{previewProject.name}</span>
            <span className="mono">{previewProject.category}</span>
          </div>
        )}
      </div>

      <div className="project-footer">
        <span className="mono mute">SELECTED WORKS / 2025—2026</span>
        <span className="mono mute">MORE PROJECTS COMING SOON ↗</span>
      </div>
    </section>
  );
}

export default Project;
