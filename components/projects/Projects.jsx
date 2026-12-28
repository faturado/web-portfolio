import Image from "next/image";
import { ArrowDown, ArrowUpRight, Maximize2 } from "lucide-react";
import { projects } from "@/app/personal-info/projects";
import ProjectGrid from "./ProjectGrid";
import styles from "./Projects.module.css";

const gallery = projects.map((project) => ({
  ...project,
  image: project.screenshot && `/images/projects/${project.screenshot}.jpg`,
}));

const screenshots = gallery.flatMap(({ screenshot, name, image }) =>
  image ? [{ id: screenshot, name, url: image }] : [],
);

export default function Projects() {
  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className={styles.section}>
      <div className={styles.layout} data-section-reveal>
        <h2 id="projects-title" className={styles.title}>Projects</h2>
        <div className={styles.introRow}>
          <p className={styles.intro}>Websites I’ve worked on, including projects with Veltio.</p>
          <a className={styles.visit} href="#experience">
            Experience <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>

        <ProjectGrid screenshots={screenshots}>
          {gallery.map(({ name, url, description, screenshot, preview, image }) => (
            <li key={name} id={screenshot && `project-${screenshot}`} className={styles.card} data-project-card>
              {image && (
                <a
                  href={image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.screenshot}
                  aria-label={`Enlarge the ${name} homepage screenshot`}
                  aria-haspopup="dialog"
                  data-project-screenshot={screenshot}
                >
                  <Image
                    src={image}
                    alt={`${name} homepage`}
                    fill
                    sizes="(min-width: 75rem) 550px, (min-width: 46rem) 48vw, calc(100vw - 2.5rem)"
                  />
                  <span className={styles.expand} aria-hidden="true">
                    <Maximize2 size={17} />
                  </span>
                </a>
              )}

              <div className={styles.details}>
                <h3>{name}</h3>
                {preview && <span className={styles.preview}>Public preview</span>}
                <p>{description}</p>
                {url && (
                  <a
                    className={styles.visit}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${preview ? "Open the public preview of" : "Visit"} ${name}`}
                  >
                    {preview ? "Open preview" : "Visit website"} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ProjectGrid>
      </div>
    </section>
  );
}
