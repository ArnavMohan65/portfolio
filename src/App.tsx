import type { ReactNode } from 'react';
import { achievements, education, experience, profile, projects, skills } from './data';

const navLinks = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-4 gap-6 border-t border-line py-12 md:grid-cols-[10rem_1fr] md:gap-10 md:py-16"
    >
      <h2 id={`${id}-title`} className="text-xl font-semibold leading-7">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
    </a>
  );
}

export default function App() {
  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-5">
        <a href="/" className="py-2 font-semibold hover:text-accent">
          {profile.name}
        </a>
        <nav aria-label="Main" className="-mx-2 flex">
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} className="px-2 py-2 text-muted hover:text-ink sm:px-3">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <section aria-label="Introduction" className="pb-16 pt-14 md:pb-24 md:pt-24">
          <h1 className="max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-[2.75rem] sm:leading-[1.15]">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-[62ch] text-lg text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-accent px-4 py-2.5 font-medium text-page hover:bg-accent-strong"
            >
              View résumé
            </a>
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          </div>
        </section>

        <Section id="experience" title="Experience">
          <ol className="space-y-12">
            {experience.map((job) => (
              <li key={job.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-lg font-semibold">{job.company}</h3>
                  <p className="text-sm tabular-nums text-muted">{job.period}</p>
                </div>
                <p className="text-muted">
                  {job.role}, {job.location}
                </p>
                <ul className="mt-4 max-w-[66ch] list-disc space-y-2 pl-5 marker:text-muted">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="space-y-12">
            {projects.map((project) => (
              <li key={project.name} className="max-w-[66ch]">
                <h3 className="text-lg font-semibold">{project.name}</h3>
                <p className="mt-1">{project.description}</p>
                {project.result && <p className="mt-2">{project.result}</p>}
                <p className="mt-3 text-sm text-muted">{project.stack.join(', ')}</p>
                {project.links && (
                  <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {project.links.map(({ label, href }) => (
                      <ExternalLink key={href} href={href}>
                        {label}
                        <span className="sr-only"> for {project.name}</span>
                      </ExternalLink>
                    ))}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-4">
            {skills.map(({ area, items }) => (
              <div key={area} className="sm:grid sm:grid-cols-[8rem_1fr] sm:gap-6">
                <dt className="text-muted">{area}</dt>
                <dd>{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-lg font-semibold">{education.school}</h3>
            <p className="text-sm tabular-nums text-muted">{education.period}</p>
          </div>
          <p className="mt-1">{education.degree}</p>
          <p className="text-muted">{education.grade}</p>
        </Section>

        <Section id="achievements" title="Achievements">
          <ul className="max-w-[66ch] space-y-3">
            {achievements.map(({ text, link }) => (
              <li key={text}>
                {text}
                {link && (
                  <>
                    {' '}
                    <ExternalLink href={link.href}>{link.label}</ExternalLink>
                  </>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <p>Email is the best way to reach me.</p>
          <p className="mt-4 text-lg">
            <a href={`mailto:${profile.email}`} className="link break-words">
              {profile.email}
            </a>
          </p>
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
}
