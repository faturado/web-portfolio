import { ArrowUp, LayoutTemplate, Mic, ShoppingBag } from "lucide-react";
import { projects } from "@/app/personal-info/projects";
import styles from "./Experience.module.css";

const areas = [
  {
    title: "Business websites",
    description: "Service pages and landing pages that help visitors find the right service, get a quote, or book an appointment.",
    Icon: LayoutTemplate,
    examples: ["veltio", "dr-julia"],
  },
  {
    title: "Online stores",
    description: "Storefronts with product categories and clear navigation so customers can find what they need.",
    Icon: ShoppingBag,
    examples: ["vacuum-specialists", "ichiban-parts"],
  },
  {
    title: "Publishing and podcasts",
    description: "Content-driven websites that bring episodes, newsletters, and related pages together.",
    Icon: Mic,
    examples: ["jack-sorrin"],
  },
];

export default function Experience() {
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="experience-title" className={styles.section}>
      <div className={styles.layout} data-section-reveal>
        <div className={styles.header}>
          <h2 id="experience-title" className={styles.title}>Experience</h2>
          <div className={styles.summary}>
            <h3>WordPress web development</h3>
            <p>
              I build WordPress websites for businesses and creators, including
              client projects with Veltio.
            </p>
          </div>
        </div>

        <ul className={styles.grid}>
          {areas.map(({ title, description, Icon, examples }) => (
            <li key={title} className={styles.card}>
              <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
              <h4>{title}</h4>
              <p>{description}</p>
              <ul className={styles.examples}>
                {examples.map((id) => projects.find((project) => project.screenshot === id))
                  .filter(Boolean)
                  .map(({ name, screenshot }) => (
                    <li key={screenshot}>
                      <a href={`#project-${screenshot}`}>
                        {name} <ArrowUp size={15} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
