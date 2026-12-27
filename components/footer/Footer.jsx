import { ArrowUp } from "lucide-react";
import { footerInfo } from "@/app/personal-info/links";
import { personalInfo } from "@/app/personal-info/personal-info";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.layout} data-section-reveal>
        <div className={styles.identity}>
          <span className={styles.mark} aria-hidden="true">{personalInfo.initial}</span>
          <div>
            <p className={styles.copyright}>© {footerInfo.year} {personalInfo.name}</p>
            <p className={styles.role}>{personalInfo.title}</p>
          </div>
        </div>

        <a className={styles.backToTop} href="#home">
          Back to top <ArrowUp size={18} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
