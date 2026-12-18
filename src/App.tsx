import { useState } from 'react';
import { CertificateImages } from './components/CertificateImages';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { CompanyLogo } from './components/CompanyLogo';
import { ProjectPreview } from './components/ProjectPreview';
import {
  ADDITIONAL_PROJECTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  OTHER_LANGUAGES,
  PROFILE,
  PROFILE_HIGHLIGHTS,
  PROJECTS,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
  type ProjectCategory,
} from './data';

type FilterOption = 'All' | ProjectCategory;

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Full Stack', 'Frontend', 'AI & Automation'];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111113]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#111113] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      {/* Top Navigation Bar — 3-zone contract */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#E4E4E7] bg-[#FAFAFA]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#111113] whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#52525B] transition-colors duration-150 hover:text-[#111113] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="hidden items-center gap-2 rounded-md bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] md:inline-flex whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E4E4E7] bg-white text-[#111113] transition-colors duration-150 hover:bg-[#F4F4F5] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="border-b border-[#E4E4E7] bg-white px-5 py-4 shadow-sm md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#111113] transition-colors duration-150 hover:bg-[#F4F4F5]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvDownloadName}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF]"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* Hero Section */}
        <section id="top" className="border-b border-[#E4E4E7] bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20 lg:py-24">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
              <div className="flex flex-col justify-between gap-8">
                <div className="space-y-5">
                  <p className="text-sm font-medium text-[#1D4ED8]">
                    {PROFILE.headline}
                  </p>
                  <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111113]">
                    {PROFILE.name}
                  </h1>
                  <p className="max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
                    {PROFILE.intro}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#111113] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#27272A] whitespace-nowrap shrink-0"
                  >
                    View Projects
                  </a>
                  <a
                    href={PROFILE.cvPath}
                    download={PROFILE.cvDownloadName}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#E4E4E7] bg-white px-6 py-2.5 text-sm font-medium text-[#111113] transition-colors duration-150 hover:bg-[#F4F4F5] whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>

              {/* Quiet structured profile panel matching hero height */}
              <aside
                aria-label="Current details"
                className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-6 sm:p-8"
              >
                <div className="space-y-5">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#52525B]">Education</p>
                    <p className="text-sm font-semibold text-[#111113]">
                      {EDUCATION.degree}
                    </p>
                    <p className="text-sm text-[#52525B]">
                      {EDUCATION.school}
                    </p>
                  </div>

                  <div className="h-px bg-[#E4E4E7]" />

                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#52525B]">Location &amp; availability</p>
                    <p className="text-sm font-semibold text-[#111113]">
                      {PROFILE.location}
                    </p>
                    <p className="text-sm text-[#52525B]">
                      {PROFILE.availability}
                    </p>
                  </div>

                  <div className="h-px bg-[#E4E4E7]" />

                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#52525B]">Core focus</p>
                    <p className="text-sm text-[#111113]">
                      React &amp; TypeScript · REST APIs · n8n &amp; LLM automation
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E4E4E7] pt-5 text-sm font-medium text-[#52525B]">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#111113]"
                  >
                    <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <span aria-hidden="true" className="text-[#D4D4D8]">·</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#111113]"
                  >
                    <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </aside>
            </div>

            {/* Full-width profile highlight row */}
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-[#E4E4E7] pt-8 sm:grid-cols-4 sm:gap-8">
              {PROFILE_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-xs text-[#52525B] sm:text-sm">{item.label}</dt>
                  <dd className="font-mono text-2xl font-medium tracking-tight text-[#111113] tabular-nums sm:text-3xl">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-b border-[#E4E4E7] py-16 md:py-20"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)]">
            <div>
              <h2
                id="about-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#111113] sm:text-3xl"
              >
                About
              </h2>
            </div>

            <div className="space-y-6">
              <p className="max-w-[68ch] text-base leading-relaxed text-[#27272A] sm:text-lg">
                {PROFILE.about}
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E4E4E7] pt-5 text-sm text-[#52525B]">
                <span className="font-medium text-[#111113]">{EDUCATION.school}</span>
                <span aria-hidden="true">·</span>
                <span>{EDUCATION.degree}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-xs tabular-nums">{EDUCATION.dates}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Timeline Section */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="border-b border-[#E4E4E7] bg-white py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 max-w-2xl space-y-2">
              <h2
                id="experience-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#111113] sm:text-3xl"
              >
                Experience
              </h2>
              <p className="text-sm text-[#52525B] sm:text-base">
                Engineering and IT internships from my resume, listed newest first.
              </p>
            </div>

            <ol className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
              {EXPERIENCE.map((item) => (
                <li
                  key={item.id}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-[minmax(0,0.28fr)_minmax(0,0.72fr)] md:gap-8"
                >
                  <div className="space-y-1">
                    <p className="font-mono text-xs font-medium text-[#52525B] tabular-nums sm:text-sm">
                      {item.dates}
                    </p>
                    {item.location && (
                      <p className="text-sm text-[#52525B]">{item.location}</p>
                    )}
                    {item.note && (
                      <p className="text-xs text-[#71717A]">{item.note}</p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3.5 md:gap-4">
                      <CompanyLogo company={item.company} logo={item.logo} />
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold tracking-tight text-[#111113] sm:text-xl">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-[#1D4ED8]">{item.company}</p>
                        {item.certificate && (
                          <a
                            href={item.certificate}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#52525B] underline-offset-4 transition-colors duration-150 hover:text-[#1D4ED8] hover:underline"
                          >
                            View internship certificate
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <ul className="space-y-2 text-sm leading-relaxed text-[#3F3F46] sm:text-[15px]">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A1A1AA]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="border-b border-[#E4E4E7] py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <h2
                  id="projects-heading"
                  className="font-display text-2xl font-bold tracking-tight text-[#111113] sm:text-3xl"
                >
                  Projects
                </h2>
                <p className="text-sm text-[#52525B] sm:text-base">
                  Selected full-stack, frontend, and AI automation builds from my resume.
                </p>
              </div>

              {/* Interactive filter control (functional buttons) */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E4E4E7]/60 p-1"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(option)}
                      className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 sm:text-sm ${
                        isActive
                          ? 'bg-white text-[#111113] shadow-sm'
                          : 'text-[#52525B] hover:text-[#111113]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#E4E4E7] bg-white transition-transform duration-150 ease-out hover:-translate-y-0.5"
                >
                  {project.image && (
                    <ProjectPreview title={project.title} image={project.image} />
                  )}

                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52525B]">
                        <span>{project.category}</span>
                        {project.badge && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{project.badge}</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#111113]">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-[#1D4ED8]">{project.role}</p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#27272A]">
                      {project.problemSolution}
                    </p>

                    <ul className="space-y-1.5 text-sm leading-relaxed text-[#52525B]">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A1A1AA]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Unboxed inline tech stack metadata */}
                    <p className="mt-auto border-t border-[#E4E4E7] pt-4 text-xs leading-relaxed text-[#52525B]">
                      {project.stack.join(' · ')}
                    </p>

                    {/* Render link buttons only when a real URL is set */}
                    {(project.githubUrl || project.liveUrl) && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#111113] transition-colors duration-150 hover:text-[#1D4ED8]"
                          >
                            <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#1D4ED8] transition-colors duration-150 hover:text-[#1E40AF]"
                          >
                            <span>Live demo</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Additional CV projects kept compactly so no resume work is dropped */}
            <div className="mt-14 border-t border-[#E4E4E7] pt-10">
              <h3 className="font-display text-lg font-bold tracking-tight text-[#111113]">
                More projects from resume
              </h3>
              <ul className="mt-5 divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
                {ADDITIONAL_PROJECTS.map((item) => (
                  <li
                    key={item.title}
                    className="grid grid-cols-1 gap-1.5 py-4 md:grid-cols-[minmax(0,0.32fr)_minmax(0,0.34fr)_minmax(0,0.34fr)] md:items-baseline md:gap-6"
                  >
                    <span className="text-sm font-semibold text-[#111113]">{item.title}</span>
                    <span className="text-xs text-[#52525B]">{item.stack}</span>
                    <span className="text-sm text-[#52525B]">{item.summary}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="border-b border-[#E4E4E7] bg-white py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 max-w-2xl space-y-2">
              <h2
                id="skills-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#111113] sm:text-3xl"
              >
                Skills
              </h2>
              <p className="text-sm text-[#52525B] sm:text-base">
                Grouped strictly from technologies and tools listed on my resume.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-[#E4E4E7] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_GROUPS.map((group) => (
                <div key={group.group} className="space-y-3">
                  <h3 className="font-display text-base font-bold text-[#111113]">
                    {group.group}
                  </h3>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-[#3F3F46]">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-[#E4E4E7] pt-6 text-sm text-[#52525B] sm:flex-row sm:items-center sm:justify-between">
              <p>
                <span className="font-medium text-[#111113]">Other languages: </span>
                {OTHER_LANGUAGES.join(' · ')}
              </p>
              <p>
                <span className="font-medium text-[#111113]">Spoken: </span>
                {SPOKEN_LANGUAGES.join(' · ')}
              </p>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section
          id="certifications"
          aria-labelledby="certifications-heading"
          className="border-b border-[#E4E4E7] py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 max-w-2xl space-y-2">
              <h2
                id="certifications-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#111113] sm:text-3xl"
              >
                Certifications
              </h2>
            </div>

            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col justify-start gap-2 rounded-xl border border-[#E4E4E7] bg-white p-6"
                >
                  <p className="text-xs font-medium text-[#1D4ED8]">{cert.issuer}</p>
                  <p className="font-display text-lg font-bold tracking-tight text-[#111113]">
                    {cert.title}
                  </p>
                  {cert.images && cert.images.length > 0 && (
                    <CertificateImages title={cert.title} images={cert.images} />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="bg-white py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start">
              <div className="space-y-5">
                <h2
                  id="contact-heading"
                  className="font-display text-3xl font-bold tracking-tight text-[#111113] sm:text-4xl"
                >
                  Get in touch
                </h2>
                <p className="max-w-xl text-base leading-relaxed text-[#52525B]">
                  Looking for Full Stack Developer or Junior Software Engineer roles in Cairo or remote, and available for freelance React and AI automation projects.
                </p>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <a
                    href={PROFILE.cvPath}
                    download={PROFILE.cvDownloadName}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#E4E4E7] bg-white px-5 py-2.5 text-sm font-medium text-[#111113] transition-colors duration-150 hover:bg-[#F4F4F5] whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                        <span>Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <dl className="divide-y divide-[#E4E4E7] rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-6">
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="inline-flex items-center gap-2 text-sm text-[#52525B] shrink-0">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Email</span>
                  </dt>
                  <dd className="min-w-0 truncate text-right text-sm font-medium text-[#111113]">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="transition-colors duration-150 hover:text-[#1D4ED8] hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="inline-flex items-center gap-2 text-sm text-[#52525B] shrink-0">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Phone</span>
                  </dt>
                  <dd className="text-right font-mono text-sm text-[#111113] tabular-nums">
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="transition-colors duration-150 hover:text-[#1D4ED8] hover:underline"
                    >
                      {PROFILE.phone}
                    </a>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="inline-flex items-center gap-2 text-sm text-[#52525B] shrink-0">
                    <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </dt>
                  <dd className="min-w-0 truncate text-right text-sm font-medium text-[#111113]">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-[#1D4ED8] hover:underline"
                    >
                      <span>Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="inline-flex items-center gap-2 text-sm text-[#52525B] shrink-0">
                    <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>GitHub</span>
                  </dt>
                  <dd className="flex flex-col items-end gap-1 text-right text-sm font-medium text-[#111113]">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-[#1D4ED8] hover:underline"
                    >
                      <span>{PROFILE.githubHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.secondaryGithubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-normal text-[#52525B] transition-colors duration-150 hover:text-[#1D4ED8] hover:underline"
                    >
                      <span>{PROFILE.secondaryGithubHandle}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="inline-flex items-center gap-2 text-sm text-[#52525B] shrink-0">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Location</span>
                  </dt>
                  <dd className="text-right text-sm text-[#111113]">
                    {PROFILE.location} (open to remote)
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4E4E7] bg-[#FAFAFA] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 text-sm text-[#52525B] sm:flex-row sm:items-center sm:px-8">
          <p>{PROFILE.name} · {PROFILE.location}</p>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[#111113]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[#111113]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="transition-colors duration-150 hover:text-[#111113]"
            >
              CV
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
