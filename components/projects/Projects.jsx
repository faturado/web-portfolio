import Image from "next/image";
import { projectsInfo } from "@/app/personal-info/projects";

export default function Projects() {
  const [project] = projectsInfo.projects;

  return (
    <section id="projects" aria-labelledby="projects-title" className="px-6 py-16 md:py-24">
      <h2 id="projects-title" className="mb-10 text-center text-4xl font-bold text-white md:text-6xl">
        {projectsInfo.title}
        <span className="mx-auto mt-2 block h-2 w-16 bg-red-500" />
      </h2>

      <article className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
        <div className="rounded-xl border border-white/15 bg-neutral-950/90 p-5 text-white sm:p-7">
          <h3 className="mb-3 text-3xl font-bold md:text-4xl">{project.name}</h3>
          <p className="text-lg leading-relaxed text-white/85">{project.description}</p>

          <h4 className="mb-2 mt-6 text-lg font-semibold">Farm job workflow</h4>
          <ol className="list-decimal space-y-2 pl-6 leading-relaxed text-white/85">
            {project.workflow.map((step) => <li key={step}>{step}</li>)}
          </ol>

          <h4 className="mb-3 mt-6 text-lg font-semibold">Technologies used</h4>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech} className="rounded-lg border border-white/25 px-3 py-1.5 text-sm">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <figure>
          <Image
            src={project.image}
            alt="Harvest Assistant sign-in page with email and password fields"
            sizes="(min-width: 1200px) 600px, (min-width: 1024px) 52vw, calc(100vw - 3rem)"
            className="h-auto w-full rounded-xl border border-white/20"
          />
          <figcaption className="mt-2 text-sm text-gray-300">Harvest Assistant sign-in screen</figcaption>
        </figure>
      </article>
    </section>
  );
}
