import Image from "next/image";
import { apps, job, links, otherProjects, skills } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <header className="wrap flex flex-wrap items-center justify-between gap-x-8 pt-4">
        <p className="font-semibold">Ansh Tiwari</p>
        <nav aria-label="Main" className="flex flex-wrap gap-x-6">
          <a className="tap" href="#work">Work</a>
          <a className="tap" href="#projects">Projects</a>
          <a className="tap" href="#background">Background</a>
          <a className="tap" href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="wrap grid items-end gap-x-16 gap-y-10 pt-14 pb-16 md:grid-cols-[minmax(0,1fr)_18rem] md:pt-24 md:pb-20 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div>
            <h1 className="text-[clamp(2.125rem,4.9vw,3.75rem)] leading-[1.08]">
              <span className="block">I’m Ansh Tiwari.</span>
              <span className="block">I build Android and iOS apps.</span>
            </h1>
            <p className="mt-6 max-w-[56ch] text-lg">
              Right now I’m working on the Rivian app as an intern at{" "}
              {job.company} in Vancouver. I’m also in my fourth year of
              Computer Science at Simon Fraser University.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a className="button" href={links.resume}>Résumé (PDF)</a>
              <a className="tap" href={links.github}>GitHub</a>
              <a className="tap" href={links.linkedin}>LinkedIn</a>
            </div>
          </div>
          <Image
            src="/images/profile.jpeg"
            alt="Close-up of a yellow duck figure in black sunglasses, sitting on a keyboard"
            width={960}
            height={960}
            priority
            sizes="(min-width: 1024px) 22rem, (min-width: 768px) 18rem, 14rem"
            className="w-56 md:w-full"
          />
        </section>

        <section id="work" className="bg-signal text-[#17150f]">
          <div className="wrap grid gap-x-16 gap-y-8 py-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-20">
            <div>
              <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.12]">
                {job.title}
              </h2>
              <p className="mt-4 font-semibold">{job.company}</p>
              <p>{job.place}</p>
              <p>{job.dates}</p>
            </div>
            <div>
              <p className="text-xl leading-normal md:text-[1.375rem]">{job.lead}</p>
              <dl className="mt-8">
                {job.work.map((item) => (
                  <div
                    key={item.name}
                    className="grid gap-x-6 border-t border-[#17150f]/35 py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
                  >
                    <dt className="font-semibold">{item.name}</dt>
                    <dd>{item.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="projects" className="wrap pt-16 md:pt-24">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.12]">
            Apps I’ve made
          </h2>
          <ul className="mt-8 md:mt-10">
            {apps.map((app) => (
              <li
                key={app.name}
                className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-5 border-t border-rule py-8 md:grid-cols-[7rem_minmax(0,1fr)_15rem] md:gap-x-10 md:py-10"
              >
                <Image
                  src={app.icon}
                  alt=""
                  width={256}
                  height={256}
                  sizes="7rem"
                  className="w-16 rounded-[22%] md:w-28"
                />
                <div>
                  <h3 className="text-2xl leading-tight">{app.name}</h3>
                  <p className="mt-1 text-lg leading-snug">{app.summary}</p>
                  <p className="mt-3 max-w-[62ch] text-soft">{app.detail}</p>
                </div>
                <div className="col-start-2 mt-4 text-base md:col-start-3 md:mt-0">
                  <p>{app.year}</p>
                  <p className="text-soft">{app.stack}</p>
                  <ProjectLinks name={app.name} links={app.links} />
                </div>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl md:mt-16">Coursework and other builds</h2>
          <ul className="mt-6">
            {otherProjects.map((project) => (
              <li
                key={project.name}
                className="grid gap-x-10 border-t border-rule py-4 md:grid-cols-[minmax(0,1fr)_15rem] lg:grid-cols-[12rem_minmax(0,1fr)_15rem_9rem]"
              >
                <h3 className="text-[1.0625rem]">{project.name}</h3>
                <p className="max-w-[60ch] md:col-start-1 lg:col-start-auto">
                  {project.summary}
                </p>
                <p className="text-soft md:col-start-2 md:row-start-1 lg:col-start-auto lg:row-start-auto">
                  {project.stack}
                </p>
                <ProjectLinks name={project.name} links={project.links} compact />
              </li>
            ))}
          </ul>
        </section>

        <section
          id="background"
          className="wrap grid gap-x-16 gap-y-12 pt-16 pb-16 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pt-24 md:pb-24"
        >
          <div>
            <h2 className="text-2xl">Education</h2>
            <p className="mt-5 font-semibold">Simon Fraser University</p>
            <p>Bachelor of Science in Computer Science</p>
            <p>Burnaby, BC</p>
            <p>January 2023 to present</p>
          </div>
          <div>
            <h2 className="text-2xl">Skills</h2>
            <dl className="mt-5">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="grid gap-x-6 border-t border-rule py-3 sm:grid-cols-[11rem_minmax(0,1fr)]"
                >
                  <dt className="font-semibold">{skill.name}</dt>
                  <dd>{skill.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-[#17150f] text-[#f1eee6]">
        <div className="wrap py-14 md:py-20">
          <h2 className="max-w-[24ch] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.12]">
            I’m looking for a Summer 2027 internship.
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg">
            Email is the best way to reach me.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
            <a className="tap font-semibold" href={`mailto:${links.email}`}>{links.email}</a>
            <a className="tap" href={links.linkedin}>LinkedIn</a>
            <a className="tap" href={links.github}>GitHub</a>
            <a className="tap" href={links.resume}>Résumé (PDF)</a>
          </div>
        </div>
      </footer>
    </>
  );
}

function ProjectLinks({
  name,
  links,
  compact = false,
}: {
  name: string;
  links: { label: string; href: string }[];
  compact?: boolean;
}) {
  if (links.length === 0) return null;
  return (
    <p className={`flex flex-wrap gap-x-5 ${compact ? "" : "mt-1"}`}>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className={compact ? "py-1 md:py-0" : "tap"}
        >
          {link.label}
          <span className="sr-only"> for {name}</span>
        </a>
      ))}
    </p>
  );
}
