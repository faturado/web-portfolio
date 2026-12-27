import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { contactInfo, socialLinks } from "@/app/personal-info/links";
import { personalInfo } from "@/app/personal-info/personal-info";
import styles from "./Contact.module.css";

const profiles = [
  {
    label: "GitHub",
    detail: `@${new URL(socialLinks.github.url).pathname.split("/")[1]}`,
    url: socialLinks.github.url,
    Icon: Github,
  },
  {
    label: "LinkedIn",
    detail: personalInfo.name,
    url: socialLinks.linkedin.url,
    Icon: Linkedin,
  },
];

export default function Contact() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className={styles.section}>
      <div className={styles.layout} data-section-reveal>
        <h2 id="contact-title" className={styles.title}>Contact</h2>
        <p className={styles.intro}>Have a website project in mind? Tell me what you’re building.</p>

        <div className={styles.grid}>
          <a href={socialLinks.email.url} className={styles.email}>
            <span className={styles.icon}><Mail size={24} aria-hidden="true" /></span>
            <span className={styles.emailText}>
              <span className={styles.emailLabel}>Email me</span>
              <span className={styles.address}>{contactInfo.email}</span>
            </span>
            <ArrowRight className={styles.arrow} size={22} aria-hidden="true" />
          </a>

          <ul className={styles.profiles}>
            {profiles.map(({ label, detail, url, Icon }) => (
              <li key={label}>
                <a href={url} className={styles.profile} target="_blank" rel="noopener noreferrer">
                  <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
                  <span className={styles.profileText}>
                    <span className={styles.profileLabel}>{label}</span>
                    <span className={styles.detail}>{detail}</span>
                  </span>
                  <ArrowUpRight className={styles.arrow} size={20} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
