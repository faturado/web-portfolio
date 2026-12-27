import Image from "next/image";
import { ArrowDown } from "lucide-react";
import portrait from "@/public/images/profile1.png";
import { personalInfo } from "@/app/personal-info/personal-info";
import styles from "./About.module.css";

const tools = [
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "HTML",
  "CSS",
  "Git",
];

export default function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className={styles.section}>
      <div className={styles.layout} data-section-reveal>
        <div className={styles.copy}>
          <h2 id="about-title" className={styles.title}>About <span>Me</span></h2>
          <p className={styles.lead}>
            I’m a computer science graduate based in {personalInfo.location}.
          </p>
          <p className={styles.bio}>
            I enjoy building websites and apps that are easy to use, collaborating with
            other developers, and learning as I build. Away from the keyboard, I’m
            usually playing video games, especially horror and AAA titles.
          </p>

          <h3 className={styles.toolsTitle}>What I work with</h3>
          <ul className={styles.tools}>
            {tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
          <a href="#projects" className={styles.projectsLink}>
            View projects <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>

        <Image
          src={portrait}
          alt={`${personalInfo.name} in his graduation attire`}
          className={styles.portrait}
          sizes="(min-width: 60rem) 360px, (min-width: 46rem) 34vw, (min-width: 25rem) 360px, calc(100vw - 2.5rem)"
        />
      </div>
    </section>
  );
}
