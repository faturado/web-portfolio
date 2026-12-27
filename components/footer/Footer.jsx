import { Github, Linkedin, Mail } from "lucide-react";
import { footerInfo, socialLinks } from "@/app/personal-info/links";

const contactLinks = [
  { ...socialLinks.email, text: "Email me", Icon: Mail },
  { ...socialLinks.github, text: "GitHub", Icon: Github },
  { ...socialLinks.linkedin, text: "LinkedIn", Icon: Linkedin },
];

export default function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="border-t border-white/10 bg-neutral-950/85 px-6 py-16 text-center text-white">
      <h2 id="contact-title" className="text-4xl font-bold md:text-5xl">
        Contact
        <span className="mx-auto mt-2 block h-2 w-16 bg-red-500" />
      </h2>
      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {contactLinks.map(({ url, text, Icon }) => (
          <li key={url}>
            <a href={url} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/25 bg-neutral-900 px-4 py-2 hover:border-red-400 hover:text-red-300">
              <Icon size={18} aria-hidden="true" />
              {text}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-12 text-sm text-gray-400">{footerInfo.copyright}</p>
    </footer>
  );
}
