import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-500/30 via-cyan-500/20 to-emerald-500/20 blur-3xl" />

        <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <Link
            href="#top"
            className="text-lg font-semibold tracking-tight text-zinc-50 md:text-xl"
          >
            Raghav Agarwal
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
            <Link className="hover:text-zinc-50" href="#experience">
              Experience
            </Link>
            <Link className="hover:text-zinc-50" href="#skills">
              Skills
            </Link>
            <Link className="hover:text-zinc-50" href="#certifications">
              Certifications
            </Link>
            <Link className="hover:text-zinc-50" href="#education">
              Education
            </Link>
            <Link className="hover:text-zinc-50" href="#contact">
              Contact
            </Link>
            <Link className="hover:text-zinc-50" href="/digital-twin">
              Digital Twin
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <a
              className="inline-flex h-10 items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 text-sm font-medium text-zinc-50 backdrop-blur hover:bg-white/10"
              href="/Raghav-Agarwal-Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Download Resume
            </a>
          </div>
        </header>

        <main id="top" className="relative">
          <section className="mx-auto w-full max-w-6xl px-6 pb-14 pt-10 md:pb-20 md:pt-14">
            <div className="grid gap-10 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200">
                  DevSecOps Engineer II · Swiss Re · Hyderabad, India
                </p>
                <p className="mt-5 text-sm font-semibold uppercase tracking-[0.22em] text-zinc-300">
                  Raghav Agarwal
                </p>
                <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-tight text-zinc-50 md:text-6xl">
                  DevOps &amp; DevSecOps engineering for secure, scalable
                  delivery.
                </h1>
                <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-zinc-300 md:text-lg">
                  I am a seasoned DevOps Engineer with a rich background in
                  implementing DevOps principles from scratch. I’ve worked
                  alongside CTOs to establish robust DevOps practices and I
                  thrive in optimizing development pipelines, enhancing
                  scalability, and driving efficiency in cloud-native
                  environments.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-6 text-sm font-semibold text-zinc-950 shadow-[0_0_0_1px_rgba(255,255,255,0.15)] hover:opacity-95"
                    href="#contact"
                  >
                    Contact
                  </a>
                  <Link
                    className="inline-flex h-11 items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 text-sm font-semibold text-zinc-50 backdrop-blur hover:bg-white/10"
                    href="/digital-twin"
                  >
                    Chat with my Digital Twin
                  </Link>
                  <a
                    className="inline-flex h-11 items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 text-sm font-semibold text-zinc-50 backdrop-blur hover:bg-white/10"
                    href="https://www.linkedin.com/in/raghav-agarwal-77b384167"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </div>

                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                  <Stat label="Current role" value="DevSecOps Engineer II" />
                  <Stat label="Focus" value="Cloud + DevOps + Security" />
                  <Stat label="Location" value="Hyderabad, India" />
                </div>
              </div>

              <div className="md:col-span-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <p className="text-sm font-semibold text-zinc-50">
                    Contact
                  </p>
                  <div className="mt-4 space-y-3 text-sm text-zinc-300">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-zinc-400">Email</span>
                      <a
                        className="truncate font-medium text-zinc-50 hover:underline"
                        href="mailto:iamragh@gmail.com"
                      >
                        iamragh@gmail.com
                      </a>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-zinc-400">LinkedIn</span>
                      <a
                        className="truncate font-medium text-zinc-50 hover:underline"
                        href="https://www.linkedin.com/in/raghav-agarwal-77b384167"
                        target="_blank"
                        rel="noreferrer"
                      >
                        raghav-agarwal-77b384167
                      </a>
                    </div>
                  </div>
                  <div className="mt-5 rounded-xl border border-white/10 bg-zinc-950/40 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                      Core skills
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Pill>DevOps</Pill>
                      <Pill>DevSecOps</Pill>
                      <Pill>Azure DevOps</Pill>
                      <Pill>CI/CD</Pill>
                      <Pill>Cloud</Pill>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <section
        id="experience"
        className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 md:text-3xl">
          Experience
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-300">
          A track record of building DevOps and DevSecOps capabilities across
          global enterprises.
        </p>

        <div className="mt-10 grid gap-4">
          <RoleCard
            company="Swiss Re"
            title="DevSecOps Engineer II"
            location="Hyderabad, Telangana, India"
            period="Sep 2025 — Present"
          />
          <RoleCard
            company="Tata Consultancy Services"
            title="Senior DevOps Engineer"
            location="Gurugram, Haryana, India"
            period="Jul 2022 — Jan 2026"
          />
          <RoleCard
            company="Tata Consultancy Services"
            title="DevOps Engineer"
            location="Delhi, India"
            period="Jul 2021 — Jul 2022"
          />
          <RoleCard
            company="Capgemini"
            title="Senior Analyst"
            location="Mumbai, Maharashtra, India"
            period="Jun 2020 — Jul 2021"
          />
          <RoleCard
            company="Capgemini"
            title="Analyst"
            location="Mumbai, Maharashtra, India"
            period="Jun 2019 — Jun 2020"
          />
          <RoleCard
            company="LINUX WORLD INFORMATICS PRIVATE LIMITED"
            title="Summer Intern"
            location="Jaipur, Rajasthan, India"
            period="May 2018 — Jul 2018"
            highlights={[
              "Learned automation of cloud with Hadoop.",
              "Built a private cloud concept with services (IaaS/PaaS/SaaS and more).",
              "Automated a Hadoop cluster using Python and explored ML-based face authentication.",
            ]}
          />
        </div>
      </section>

      <section
        id="skills"
        className="mx-auto w-full max-w-6xl px-6 pb-6 pt-0 md:pb-10"
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 md:text-3xl">
                Skills
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-300">
                Core DevOps focus areas.
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Pill>DevOps</Pill>
            <Pill>DevSecOps</Pill>
            <Pill>Azure DevOps</Pill>
            <Pill>CI/CD</Pill>
            <Pill>Cloud Platforms (Azure/AWS/GCP)</Pill>
          </div>
        </div>
      </section>

      <section
        id="certifications"
        className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 md:text-3xl">
          Certifications
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <InfoCard
            title="Amazon Web Services Techincal Professional"
            subtitle="AWS"
          />
          <InfoCard title="GCP" subtitle="Google Cloud" />
          <InfoCard
            title="Microsoft Certified: Azure Administrator Associate"
            subtitle="AZ-104"
          />
          <InfoCard
            title="Microsoft Certified: Azure Fundamentals"
            subtitle="AZ-900"
          />
          <InfoCard
            title="Microsoft Certified: Azure DevOps Engineer Expert"
            subtitle="AZ-400"
          />
        </div>
      </section>

      <section
        id="education"
        className="mx-auto w-full max-w-6xl px-6 pb-16 pt-0 md:pb-20"
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 md:text-3xl">
            Education
          </h2>
          <div className="mt-6">
            <p className="text-base font-semibold text-zinc-50">
              JODHPUR INSTITUTE OF ENGINEERING &amp; TECHNOLOGY
            </p>
            <p className="mt-1 text-sm text-zinc-300">
              Bachelor of Technology (BTech), Computer Science · 2015 — 2019
            </p>
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="border-t border-white/10 bg-zinc-950"
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-12">
          <div className="grid gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-7">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-50">
                Let’s connect
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-300">
                Reach out for DevSecOps, platform engineering, CI/CD, and cloud
                modernization work.
              </p>
            </div>
            <div className="md:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-zinc-400">Email</span>
                  <a
                    className="text-sm font-semibold text-zinc-50 hover:underline"
                    href="mailto:iamragh@gmail.com"
                  >
                    iamragh@gmail.com
                  </a>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-sm text-zinc-400">LinkedIn</span>
                  <a
                    className="text-sm font-semibold text-zinc-50 hover:underline"
                    href="https://www.linkedin.com/in/raghav-agarwal-77b384167"
                    target="_blank"
                    rel="noreferrer"
                  >
                    raghav-agarwal-77b384167
                  </a>
                </div>
                <div className="mt-5">
                  <a
                    className="inline-flex h-11 w-full items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-6 text-sm font-semibold text-zinc-950 hover:opacity-95"
                    href="/Raghav-Agarwal-Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Download Resume (PDF)
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-zinc-400 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Raghav Agarwal. All rights reserved.</p>
            <p className="text-zinc-500">
              Built with Next.js · Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200">
      {children}
    </span>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold text-zinc-50">{value}</p>
    </div>
  );
}

function RoleCard({
  company,
  title,
  location,
  period,
  highlights,
}: {
  company: string;
  title: string;
  location: string;
  period: string;
  highlights?: string[];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm font-semibold text-zinc-50">{title}</p>
          <p className="mt-1 text-sm text-zinc-300">{company}</p>
          <p className="mt-1 text-xs text-zinc-400">{location}</p>
        </div>
        <p className="text-xs font-semibold text-zinc-400">{period}</p>
      </div>
      {highlights?.length ? (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-zinc-300">
          {highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function InfoCard({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      <p className="text-sm font-semibold text-zinc-50">{title}</p>
      <p className="mt-1 text-xs text-zinc-400">{subtitle}</p>
    </div>
  );
}
