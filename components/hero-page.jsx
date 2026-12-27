import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/app/personal-info/personal-info";
import { socialLinks } from "@/app/personal-info/links";
import ConstellationStars from "@/components/star/constellation-star";
import styles from "./hero-page.module.css";

const profiles = [
  { profile: socialLinks.github, label: "GitHub", Icon: Github },
  { profile: socialLinks.linkedin, label: "LinkedIn", Icon: Linkedin },
];

export default function Hero() {
  const nameParts = personalInfo.name.split(" ");
  const surname = nameParts.pop();
  const givenName = nameParts.join(" ");

  return (
    <section id="home" tabIndex={-1} className={styles.hero} aria-labelledby="intro-name">
      <ConstellationStars starCount={80} />

      <div className={styles.shell} data-section-reveal>
        <div className={styles.intro}>
          <p className={styles.role}>{personalInfo.title}</p>
          <h1 className={styles.name} id="intro-name">
            {givenName} <span>{surname}</span>
          </h1>
          <p className={styles.description}>I build web apps with React and Next.js.</p>

          <div className={styles.actions}>
            <a className={styles.email} href={socialLinks.email.url}>
              <Mail size={18} aria-hidden="true" />
              Email me
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            {profiles.map(({ profile, label, Icon }) => (
              <a
                className={styles.profile}
                key={profile.url}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={17} aria-hidden="true" />
                {label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className={styles.sectionLink}>
          <a href="#about">
            About Me <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
