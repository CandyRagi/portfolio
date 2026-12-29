import Image from "next/image";
import CopyEmail from "@/components/CopyEmail";
import SiteHeader from "@/components/SiteHeader";
import { apps, job, links, otherProjects, skills } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="top">
        <section className="wrap grid items-end gap-x-16 gap-y-10 pt-10 pb-16 md:grid-cols-[minmax(0,1fr)_18rem] md:pt-20 md:pb-20 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div>
            <h1 className="text-[clamp(2.125rem,4.9vw,3.75rem)] leading-[1.08]">
              <span className="line">I’m Ansh Tiwari.</span>
              <span className="line">I build Android and iOS apps.</span>
            </h1>
            <p className="mt-6 max-w-[56ch] text-lg">
              Right now I’m working on the Rivian app as an intern at{" "}
              {job.company} in Vancouver. I’m also in my fourth year of
              Computer Science at Simon Fraser University.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a className="button button-solid" href={links.resume}>Résumé (PDF)</a>
              <a className="button" href="#projects">See projects</a>
              <a className="tap mr-2" href={links.github}>GitHub</a>
              <a className="tap mr-2" href={links.linkedin}>LinkedIn</a>
            </div>
          </div>
          <Image
            src="/images/profile.jpeg"
            alt="Close-up of a yellow duck figure in black sunglasses, sitting on a keyboard"
            width={960}
            height={960}
            priority
            sizes="(min-width: 1024px) 22rem, (min-width: 768px) 18rem, 14rem"
            className="photo w-56 md:w-full"
          />
        </section>

        <section id="work" className="band text-[#17150f]">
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
          <ul className="mt-8 grid gap-x-10 gap-y-14 md:mt-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-20">
            {apps.map((app, index) => (
              <li
                key={app.name}
                className={`app ${index % 4 === 0 || index % 4 === 3 ? "lg:col-span-7" : "lg:col-span-5"}`}
              >
                <div
                  className="grid h-56 place-items-center md:h-72 lg:h-80"
                  style={{ backgroundColor: app.field }}
                >
                  <Image
                    src={app.icon}
                    alt=""
                    width={256}
                    height={256}
                    sizes="8rem"
                    className="app-icon w-28 rounded-[22%] lg:w-32"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-x-6">
                  <h3 className="text-2xl leading-tight">{app.name}</h3>
                  <p className="text-soft tabular-nums">{app.year}</p>
                </div>
                <p className="mt-1 text-lg leading-snug text-balance">{app.summary}</p>
                <p className="mt-3 max-w-[62ch] text-soft">{app.detail}</p>
                <p className="mt-3 text-base">{app.stack}</p>
                <p className="mt-5 flex flex-wrap gap-3">
                  {app.links.map((link) => (
                    <a key={link.href} className="button" href={link.href}>
                      {link.label}
                      <span className="sr-only"> for {app.name}</span>
                    </a>
                  ))}
                </p>
              </li>
            ))}
          </ul>

          <h2 className="mt-16 text-2xl md:mt-24">Coursework and other builds</h2>
          <ul className="mt-6">
            {otherProjects.map((project) => (
              <li
                key={project.name}
                className="row grid gap-x-10 py-4 md:grid-cols-[minmax(0,1fr)_15rem] lg:grid-cols-[12rem_minmax(0,1fr)_15rem_9rem]"
              >
                <h3 className="text-[1.0625rem]">{project.name}</h3>
                <p className="max-w-[60ch] md:col-start-1 lg:col-start-auto">
                  {project.summary}
                </p>
                <p className="text-soft md:col-start-2 md:row-start-1 lg:col-start-auto lg:row-start-auto">
                  {project.stack}
                </p>
                <p className="flex flex-wrap gap-x-5">
                  {project.links.map((link) => (
                    <a key={link.href} className="py-1 md:py-0" href={link.href}>
                      {link.label}
                      <span className="sr-only"> for {project.name}</span>
                    </a>
                  ))}
                </p>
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
                  className="row grid gap-x-6 py-3 sm:grid-cols-[11rem_minmax(0,1fr)]"
                >
                  <dt className="font-semibold">{skill.name}</dt>
                  <dd>{skill.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="closing">
        <div className="wrap py-14 md:py-20">
          <h2 className="max-w-[24ch] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.12]">
            I’m looking for a Summer 2027 internship.
          </h2>
          <p className="mt-5 text-lg">
            Email is the best way to reach me:{" "}
            <a className="font-semibold" href={`mailto:${links.email}`}>
              {links.email}
            </a>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CopyEmail email={links.email} />
            <a className="button" href={links.resume}>Résumé (PDF)</a>
            <a className="tap mr-2" href={links.linkedin}>LinkedIn</a>
            <a className="tap mr-2" href={links.github}>GitHub</a>
          </div>
        </div>
      </footer>
    </>
  );
}
