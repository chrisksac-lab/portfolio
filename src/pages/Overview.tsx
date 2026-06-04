import { useEffect, useMemo } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

import quantumFsImg from '../assets/quantum_fs.png';
import project2Img from '../assets/disease.jpg';
import mokamaradImg from '../assets/mokamarad.png';
import keepayImg from '../assets/keepay.png';
import { typewriterText } from '../constants';
import TypewriterText from '../components/Typewriter';
import profileImg from '../assets/chris21bg.png';
import ProjectsCarousel from '../components/ProjectsCarousel';

export default function Overview() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);

      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 100);
      }
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  }, [location.hash]);

  const experience = useMemo(() => {
    return new Date().getFullYear() - 2023;
  }, []);

  const projects = [
    {
      id: 1,
      title: 'iKare',
      image: quantumFsImg,
      category: 'Full Stack',
      description:
        'Cross-platform mobile application for health consultation-related facilities like EHR management, hospital and pharmacy geolocation.',
      tech: ['React Native', 'NestJS', 'Node Js'],
      slug: 'https://github.com/chrisksac-lab/ikare-mobilev1',
    },
    {
      id: 2,
      title: 'Disease Prediction',
      image: project2Img,
      category: 'AI Model',
      description:
        'Trained AI model mostly for diseases prediction mostly in the equatorial regions. It proposes diseases linked to symptoms entered by a user',
      tech: ['Django', 'Rest Framework', 'Data Analysis'],
      slug: 'https://github.com/chrisksac-lab/Disease-prediction',
    },
    {
      id: 3,
      title: 'Mokamarad',
      image: mokamaradImg,
      category: 'Mobile Application',
      description:
        'Mo Kamarad, A Safety-First App for Hazard Detection in Mauritius.',
      tech: ['React', 'Node Js'],
      slug: 'https://mokamarad.com/',
    },
    {
      id: 4,
      title: 'Keepay',
      image: keepayImg,
      category: 'Full Stack',
      description:
        'Full-stack web application that helps monitoring card subscriptions.',
      tech: ['React', 'NestJS', 'PostgreSQL'],
      slug: 'https://keepayapp.com/',
    },
  ];

  return (
    <div className="mx-auto max-w-8xl px-10">

<section className="min-h-[50dvh] lg:min-h-[80vh] border-b pb-8 border-slate-200 dark:border-white/10">

  <div className="grid min-h-[50dvh] lg:min-h-[80vh] items-center gap-0 lg:gap-16 lg:grid-cols-[1fr_0.9fr]">

    {/* LEFT CONTENT */}
    <div className="py-8 lg:py-12">

        <span className="text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
          Software Engineer
        </span>

      <h1 className="mb-8 text-4xl font-black leading-none text-slate-900 dark:text-white md:text-5xl xl:text-6xl">
        KAMENI SEPDEU
        <span className="block text-teal-600 dark:text-teal-400">
          ANGE CHRIS
        </span>
      </h1>

      <div className="max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
        <TypewriterText text={typewriterText} />
      </div>

      <div className="mt-10 flex flex-wrap gap-8">

        <div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {experience}+
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-500">
            Years Experience
          </p>
        </div>

        <div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            2+
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-500">
            Projects
          </p>
        </div>

        <div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            4
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-500">
            Teams
          </p>
        </div>

      </div>

      <div className="mt-12 grid grid-cols-2 lg:flex flex-wrap gap-4">

        <button
          onClick={() => navigate('/connect')}
          className="
            rounded-xl
            bg-teal-600
            px-8
            py-4
            font-semibold
            text-white
            transition
            hover:bg-teal-700
            dark:bg-teal-400
            dark:text-black
            dark:hover:bg-teal-300
          "
        >
          Let's Connect
        </button>

        <button
          onClick={() =>
            document
              .getElementById('works')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
          className="
            rounded-xl
            border
            border-slate-300
            px-8
            py-4
            font-medium
            text-slate-700
            transition
            hover:border-teal-500
            hover:text-teal-600
            dark:border-slate-700
            dark:text-slate-300
            dark:hover:border-teal-400
            dark:hover:text-teal-400
          "
        >
          View Projects
        </button>

      </div>

    </div>

    {/* RIGHT IMAGE */}
    <div className="relative hidden lg:flex justify-center items-end -mt-[30dvh]">

  <div
    className="
      absolute
      w-[700px]
      h-[700px]
      rounded-full
      bg-gradient-to-br
      from-teal-500/20
      to-blue-500/20
      blur-3xl
    "
  />

  <img
    src={profileImg}
    alt="Chris"
    className="
      relative
      z-10
      w-full
      max-w-[750px]
      max-h-[125dvh]
      object-contain
    "
  />

</div>

  </div>

</section>

      {/* EXPERTISE */}
      <section
        id="stack"
        className="border-t border-white/10 py-16"
      >

        <div className="mb-12 flex items-end justify-between flex-wrap">
          <h2 className="text-3xl font-bold uppercase">
            Expertise
          </h2>

          <span className="text-xs uppercase tracking-widest text-zinc-500">
            Core Capabilities
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border border-gray-100 hover:shadow-sm dark:border-white/10 bg-white/[0.02] p-8">
            <h3 className="mb-4 text-xl font-semibold text-teal-600 dark:text-teal-400">
              Frontend
            </h3>

            <p className="mb-6 text-zinc-400">
              Building responsive, performant and user-focused
              interfaces using modern JavaScript frameworks.
            </p>

            <div className="flex flex-wrap gap-2">
              {['React Js', 'React Native', 'Next.js', 'TypeScript'].map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/10 px-3 py-1 text-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl hover:shadow-sm border border-gray-100 dark:border-white/10 bg-white/[0.02] p-8">
            <h3 className="mb-4 text-xl font-semibold text-teal-600 dark:text-teal-400">
              Backend
            </h3>

            <p className="mb-6 text-zinc-400">
              API development, authentication systems and scalable
              business logic implementations.
            </p>

            <div className="flex flex-wrap gap-2">
              {['NestJS', 'Node.js', 'Django', 'REST APIs'].map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/10 px-3 py-1 text-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl hover:shadow-sm border border-gray-100 dark:border-white/10 bg-white/[0.02] p-8">
            <h3 className="mb-4 text-xl font-semibold text-teal-600 dark:text-teal-400">
              Cloud
            </h3>

            <p className="mb-6 text-zinc-400">
              Firebase infrastructure, realtime systems and serverless
              cloud architecture.
            </p>

            <div className="flex flex-wrap gap-2">
              {['Firebase', 'Firestore', 'Cloud Functions'].map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/10 px-3 py-1 text-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

        </div>

      </section>

      {/* PROJECTS */}
      <section
        id="works"
        className="border-t border-white/10 py-8"
      >

        <div className="mb-12 flex items-end justify-between">

          <div>
            <h2 className="text-2xl md:text-3xl font-bold uppercase">
              Featured Projects
            </h2>

            <p className="mt-2 text-zinc-500">
              Selected software products and engineering work.
            </p>
          </div>
        </div>

        <ProjectsCarousel projects={projects}/>

      </section>

      {/* CTA */}
      <section className="border-t border-white/10 py-20 text-center">

        <h2 className="mb-6 text-4xl font-bold">
          Let's Build Something Great
        </h2>

        <p className="mx-auto mb-8 max-w-2xl text-zinc-400">
          Open to full-time opportunities, freelance collaborations,
          and challenging software engineering projects.
        </p>

        <button
          onClick={() => navigate('/connect')}
          className="rounded-md bg-teal-600 dark:bg-teal-400 px-8 py-4 font-semibold text-white dark:text-black transition hover:bg-white"
        >
          Get In Touch
        </button>

      </section>

    </div>
  );
}