import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import profileImg from '../assets/chris1.jpeg';

export default function Intel() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, []);

  return (
    <div className="mx-auto max-w-8xl px-6 py-8 lg:py-12 text-slate-900 dark:text-white lg:px-10">

      {/* PHILOSOPHY + PROFILE */}
      <section className="mb-24 grid items-start gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">

        <div>
          <p className="mb-6 font-mono text-xs tracking-[0.3em] text-teal-600 dark:text-teal-400">
            01 // PHILOSOPHY
          </p>

          <h1 className="mb-10 text-3xl lg:text-4xl font-bold uppercase leading-tight md:text-6xl">
            BUILDING SOFTWARE
            <br />
            THAT MATTERS.
          </h1>

          <blockquote className="border-l-2 border-teal-500 pl-8 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            Great software goes beyond implementation. It requires
            understanding people, business goals, and long-term
            maintainability. I enjoy building systems that remain
            scalable, reliable, and useful as products evolve.
          </blockquote>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-teal-500/10 dark:bg-slate-900/50">
              <p className="mb-2 font-mono text-xs tracking-widest text-slate-500">
                CURRENT_FOCUS
              </p>

              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                React, Firebase, Cloud Functions,
                scalable frontend architecture,
                and product development.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-teal-500/10 dark:bg-slate-900/50">
              <p className="mb-2 font-mono text-xs tracking-widest text-slate-500">
                INTERESTS
              </p>

              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                SaaS platforms, developer tooling,
                system design, performance,
                and modern web applications.
              </p>
            </div>

          </div>
        </div>

        {/* Profile Card */}
        <div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-teal-500/10 dark:bg-slate-900/50">

            <p className="mb-6 font-mono text-xs tracking-[0.25em] text-slate-500">
              SOFTWARE_ENGINEER_PROFILE
            </p>

            <div className="mb-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              <img
                src={profileImg}
                alt="Kameni Sepdeu Ange Chris"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            <h3 className="mb-2 text-2xl font-bold uppercase">
              Kameni Sepdeu Ange Chris
            </h3>

            <p className="mb-6 font-mono text-xs tracking-[0.2em] text-teal-600 dark:text-teal-400">
              FULL STACK SOFTWARE ENGINEER
            </p>

            <div className="mb-6 flex flex-wrap gap-2">
              {[
                'REACT',
                'TYPESCRIPT',
                'FIREBASE',
                'CLOUD FUNCTIONS',
                'NODE.JS',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-300 px-3 py-1 text-[10px] font-mono text-slate-600 dark:border-slate-700 dark:text-slate-400"
                >
                  {tag}
                </span>
              ))}
            </div>

          </div>

        </div>

      </section>

      {/* ENGINEERING PRINCIPLES */}
      <section className="mb-24">

        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

          <h2 className="text-2xl md:text-3xl font-bold uppercase break-words">
            02 // ENGINEERING_PRINCIPLES
          </h2>

          <span className="font-mono text-xs text-slate-500">
            HOW_I_BUILD
          </span>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {[
            {
              title: 'USER CENTRIC',
              desc:
                'Software should create measurable value and improve experiences for the people who use it.',
            },
            {
              title: 'CLEAN ARCHITECTURE',
              desc:
                'Maintainable systems scale better than quick fixes and reduce long-term complexity.',
            },
            {
              title: 'CONTINUOUS GROWTH',
              desc:
                'Technology evolves constantly. Learning, adapting, and improving are part of the job.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-teal-500/10 dark:bg-slate-900/50"
            >
              <h3 className="mb-4 font-semibold">
                {item.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </section>

      {/* QUICK STATS */}
      <section className="mb-24">

        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

          <h2 className="text-2xl md:text-3xl font-bold uppercase">
            03 // QUICK_STATS
          </h2>

          <span className="font-mono text-xs text-slate-500">
            SNAPSHOT
          </span>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-teal-500/10 dark:bg-slate-900/50">
            <div className="mb-2 text-5xl font-bold text-teal-600 dark:text-teal-400">
              {new Date().getFullYear() - 2023}+
            </div>

            <div className="font-mono text-xs text-slate-500">
              YEARS EXPERIENCE
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-teal-500/10 dark:bg-slate-900/50">
            <div className="mb-2 text-5xl font-bold text-sky-600 dark:text-sky-400">
              2+
            </div>

            <div className="font-mono text-xs text-slate-500">
              PROJECTS DELIVERED
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-teal-500/10 dark:bg-slate-900/50">
            <div className="mb-2 text-2xl font-bold text-teal-600 dark:text-teal-400">
              FULL STACK
            </div>

            <div className="font-mono text-xs text-slate-500">
              Mobile • Web • Cloud
            </div>
          </div>

        </div>

      </section>

      {/* CURRENT FOCUS */}
      <section className="mb-24">

        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

          <h2 className="text-2xl md:text-3xl font-bold uppercase">
            04 // CURRENT_FOCUS
          </h2>

          <span className="font-mono text-xs text-slate-500">
            {new Date().getFullYear()}
          </span>

        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-8 dark:border-teal-500/20 dark:bg-slate-900/50">

          <div className="mb-6 flex flex-wrap gap-3">

            {[
              'React',
              'TypeScript',
              'Firebase',
              'Cloud Functions',
              'Product Development',
              'System Design',
              'Performance',
            ].map((item) => (
              <span
                key={item}
                className="rounded-md border border-slate-300 px-3 py-2 text-xs font-mono text-slate-600 dark:border-slate-700 dark:text-slate-400"
              >
                {item}
              </span>
            ))}

          </div>

          <p className="leading-relaxed text-slate-700 dark:text-slate-300">
            Currently building and maintaining production
            applications while contributing to frontend
            architecture, backend integrations, cloud
            infrastructure, and feature delivery.
          </p>

        </div>

      </section>

      {/* CTA */}
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg dark:border-teal-500/10 dark:bg-slate-900/50">

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h3 className="mb-3 text-xl font-semibold uppercase">
              OPEN TO NEW OPPORTUNITIES
            </h3>

            <p className="max-w-2xl text-slate-600 dark:text-slate-400">
              Interested in Full Stack, Frontend,
              Product Engineering, and SaaS-focused roles
              where I can contribute to building impactful
              software and growing alongside strong teams.
            </p>

          </div>

          <button
            onClick={() => navigate('/experience')}
            className="rounded-lg bg-teal-600 px-6 py-3 font-semibold uppercase tracking-wide text-white transition hover:bg-teal-500 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
          >
            View Experience
          </button>

        </div>

      </section>

    </div>
  );
}