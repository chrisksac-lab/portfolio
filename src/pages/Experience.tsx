import { useEffect } from 'react';

export default function ExperiencePage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const experiences = [
    {
      company: 'Thekafe',
      role: 'Frontend Engineer Intern',
      period: 'Career Start',
      description:
        'Started my software engineering journey building responsive user interfaces and collaborating with development teams on production web applications.',
      skills: ['React', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      company: 'Freelance',
      role: 'Frontend / Full Stack Developer',
      period: 'Freelancing',
      description:
        'Delivered custom web applications for clients, translating business requirements into scalable solutions while managing projects end-to-end.',
      skills: ['React', 'TypeScript', 'Firebase', 'UI/UX'],
    },
    {
      company: 'Hadron',
      role: 'Software Engineer',
      period: 'Professional Growth',
      description:
        'Worked on production-grade applications, contributing across frontend and backend systems while collaborating in agile teams.',
      skills: ['React', 'Django', 'Graphql', 'Jinja'],
    },
    {
      company: 'Realize',
      role: 'Full Stack Engineer',
      period: 'Current',
      description:
        'Building modern cloud-native applications using React, Firebase, Cloud Functions, and scalable backend services. Responsible for full product delivery from frontend to deployment.',
      skills: [
        'React',
        'TypeScript',
        'Firebase',
        'Cloud Functions',
        'Node.js',
        'Nest Js',
      ],
      current: true,
    },
  ];

  return (
    <div className="mx-auto max-w-8xl px-6 py-8 lg:py-12 lg:px-8 text-slate-900 dark:text-white">
      {/* Header */}
      <div className="mb-16">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-teal-500 dark:text-teal-400">
          Career Journey
        </p>

        <h1 className="mb-6 text-4xl font-bold md:text-6xl text-slate-900 dark:text-white">
          Professional Experience
        </h1>

        <p className="max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-zinc-400">
          Full Stack Software Engineer focused on building scalable web
          applications, cloud infrastructure, and exceptional user experiences.
          My career evolved from frontend development into full stack
          engineering with a strong focus on React, Firebase, and modern cloud
          architectures.
        </p>
      </div>

      {/* Stats */}
      <div className="mb-16 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
          <div className="text-4xl font-bold text-teal-500 dark:text-teal-400">
            4+
          </div>
          <div className="mt-2 text-sm uppercase tracking-wider text-slate-500 dark:text-zinc-500">
            Career Stages
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
          <div className="text-4xl font-bold text-teal-500 dark:text-teal-400">
            5+
          </div>
          <div className="mt-2 text-sm uppercase tracking-wider text-slate-500 dark:text-zinc-500">
            Technologies
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
          <div className="text-4xl font-bold text-teal-500 dark:text-teal-400">
            ∞
          </div>
          <div className="mt-2 text-sm uppercase tracking-wider text-slate-500 dark:text-zinc-500">
            Learning Mindset
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative border-l border-slate-300 dark:border-slate-800 pl-8">
        {experiences.map((exp) => (
          <div key={exp.company} className="relative mb-12">
            <div
              className={`absolute -left-[42px] flex h-6 w-6 items-center justify-center rounded-full border ${
                exp.current
                  ? 'border-teal-400 bg-teal-400 shadow-lg shadow-teal-500/30'
                  : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
              }`}
            />

            <div
              className={`rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                exp.current
                  ? 'border-teal-500/30 bg-teal-50 dark:bg-teal-500/5'
                  : 'border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>

                  <p className="text-teal-500 dark:text-teal-400">
                    {exp.company}
                  </p>
                </div>

                <span className="rounded-full border border-slate-300 px-4 py-2 text-xs uppercase tracking-wider text-slate-600 dark:border-slate-700 dark:text-zinc-400">
                  {exp.period}
                </span>
              </div>

              <p className="mb-6 leading-relaxed text-slate-600 dark:text-zinc-400">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <section className="mt-20">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Technical Skills
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
              Frontend
            </h3>

            <div className="flex flex-wrap gap-2">
              {[
                'React',
                'Next.js',
                'TypeScript',
                'TailwindCSS',
                'Vite',
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-zinc-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
              Backend
            </h3>

            <div className="flex flex-wrap gap-2">
              {[
                'Node.js',
                'NestJS',
                'Django',
                'REST APIs',
                'Redis',
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-zinc-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
              Cloud & Data
            </h3>

            <div className="flex flex-wrap gap-2">
              {[
                'Firebase',
                'Cloud Functions',
                'PostgreSQL',
                'Mongo DB',
                'Firestore',
                'CI / CD',
                'AWS',
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-zinc-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Availability */}
      <section className="mt-16">
        <div className="rounded-2xl border border-teal-500/30 bg-teal-50 p-8 dark:bg-teal-500/5">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-teal-500 dark:text-teal-400">
            Available for Opportunities
          </p>

          <h3 className="mb-3 text-2xl font-bold text-slate-900 dark:text-white">
            Open to New Challenges
          </h3>

          <p className="text-slate-600 dark:text-zinc-400">
            Currently interested in Full Stack Engineering, Frontend
            Engineering, React/Firebase projects, and remote opportunities.
          </p>
        </div>
      </section>
    </div>
  );
}