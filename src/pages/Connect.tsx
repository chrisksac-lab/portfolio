import React, { useState, useEffect } from 'react';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle,
  Briefcase,
} from 'lucide-react';
import { BsGithub } from 'react-icons/bs';
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

export default function Connect() {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCategory, setFormCategory] =
    useState('Project Inquiry');
  const [formBody, setFormBody] = useState('');
  const [formSubmitting, setFormSubmitting] =
    useState(false);
  const [formSuccess, setFormSuccess] =
    useState(false);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, []);

  const handleContactSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!formName || !formEmail || !formBody)
      return;

    setFormSubmitting(true);

    setTimeout(() => {
      setFormSubmitting(false);
      setFormSuccess(true);

      setFormName('');
      setFormEmail('');
      setFormBody('');

      setTimeout(() => {
        setFormSuccess(false);
      }, 5000);
    }, 2000);
  };

  return (
    <section className="mx-auto max-w-8xl px-6 py-16 lg:px-10">
      {/* HEADER */}
      <div className="mb-14">
        <p className="mb-4 font-mono text-xs tracking-[0.3em] text-teal-600 dark:text-teal-400">
          CONNECT // LET'S BUILD SOMETHING
        </p>

        <h1 className="text-4xl font-bold tracking-tight dark:text-white md:text-6xl">
          GET IN TOUCH
        </h1>

        <p className="mt-6 max-w-2xl text-zinc-400">
          Whether you're looking for a full-stack engineer,
          freelance collaboration, technical consultation,
          or a long-term opportunity, I'd love to hear about
          your project.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
        {/* LEFT SIDE */}
        <div className="space-y-6">
          {/* Availability */}
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03] p-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />

              <span className="font-mono text-xs uppercase tracking-widest text-emerald-300">
                Available for Opportunities
              </span>
            </div>

            <p className="text-sm leading-relaxed text-zinc-400">
              Open to full-time positions, contract work,
              freelance projects, and startup collaborations.
            </p>
          </div>

          {/* Location */}
          <div className="rounded-xl border border-gray-100 dark:border-gray-800 dark:bg-white/[0.02] p-6">
            <div className="mb-3 flex items-center gap-3 text-teal-600 dark:text-teal-400">
              <MapPin size={18} />
              <span className="font-mono text-xs tracking-widest">
                LOCATION
              </span>
            </div>

            <p className="text-zinc-700 dark:text-zinc-300">
              Cameroon • Remote Worldwide
            </p>
          </div>

          {/* Services */}
          <div className="rounded-xl border border-gray-100 dark:border-white/10 bg-white/[0.02] p-6">
            <div className="mb-4 flex items-center gap-3 text-teal-600 dark:text-teal-400">
              <Briefcase size={18} />
              <span className="font-mono text-xs tracking-widest">
                SERVICES
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                'React',
                'Next.js',
                'Firebase',
                'Node.js',
                'NestJS',
                'Electron',
                'TypeScript',
                'Consulting',
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-white/10 px-3 py-1 text-xs text-zinc-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Contact Channels */}
          <div className="rounded-xl border border-gray-100 dark:border-white/10 bg-white/[0.02] p-6">
            <p className="mb-5 font-mono text-xs tracking-widest text-teal-600 dark:text-teal-400">
              CONTACT CHANNELS
            </p>

            <div className="space-y-3">
              <Link
                to="tel:+237696953772"
                className="flex items-center gap-3 rounded-lg border border-white/5 p-3 transition hover:border-teal-500/30 hover:bg-teal-500/[0.03]"
              >
                <FaWhatsapp size={18} />
                <span className="text-sm text-zinc-700 dark:text-zinc-300">
                  +237696953772
                </span>
              </Link>

              <Link
                to="mailto:chriskameni25@gmail.com"
                className="flex items-center gap-3 rounded-lg border border-white/5 p-3 transition hover:border-teal-500/30 hover:bg-teal-500/[0.03]"
              >
                <Mail size={18} />
                <span className="text-sm text-zinc-700 dark:text-zinc-300">
                  chriskameni25@gmail.com
                </span>
              </Link>

              <Link
                to={"https://github.com/chrisksac-lab"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg border border-white/5 p-3 transition hover:border-teal-500/30 hover:bg-teal-500/[0.03]"
              >
                <BsGithub size={18} />
                <span className="text-sm text-zinc-700 dark:text-zinc-300">
                  GitHub
                </span>
              </Link>

              <Link
                to={"https://www.linkedin.com/in/ange-sepdeu-188b3a239"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg border border-white/5 p-3 transition hover:border-teal-500/30 hover:bg-teal-500/[0.03]"
              >
                <FaLinkedin size={18} />
                <span className="text-sm text-zinc-700 dark:text-zinc-300">
                  LinkedIn
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div className="rounded-2xl border border-gray-100 dark:border-white/10 bg-white/[0.02] p-6 md:p-10">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold dark:text-white">
                Start a Conversation
              </h2>

              <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-500">
                Response typically within 24 hours.
              </p>
            </div>

            <div className="font-mono text-xs tracking-widest text-teal-600 dark:text-teal-400">
              {formSubmitting
                ? 'SENDING...'
                : 'ONLINE'}
            </div>
          </div>

          {formSuccess ? (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.04] p-8">
              <CheckCircle
                className="mb-4 text-emerald-400"
                size={42}
              />

              <h3 className="mb-2 text-xl font-semibold text-white">
                Message Sent
              </h3>

              <p className="text-zinc-400">
                Thanks for reaching out. I'll get back
                to you as soon as possible.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleContactSubmit}
              className="space-y-6"
            >
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-zinc-400">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={formName}
                    onChange={(e) =>
                      setFormName(e.target.value)
                    }
                    placeholder="John Doe"
                    className="w-full rounded-lg border border-gray-100 dark:border-white/10 bg-transparent dark:bg-black/20 px-4 py-3 text-zinc-700 dark:text-white outline-none transition focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-zinc-400">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={formEmail}
                    onChange={(e) =>
                      setFormEmail(e.target.value)
                    }
                    placeholder="john@email.com"
                    className="w-full rounded-lg border border-gray-100 dark:border-white/10 bg-transparent dark:bg-black/20 px-4 py-3 text-zinc-700 dark:text-white outline-none transition focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-400">
                  Inquiry Type
                </label>

                <select
                  value={formCategory}
                  onChange={(e) =>
                    setFormCategory(e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-100 dark:border-white/10 px-4 py-3 text-zinc-700 dark:text-zinc-400 outline-none"
                >
                  <option>Project Inquiry</option>
                  <option>Freelance Opportunity</option>
                  <option>Full-Time Position</option>
                  <option>Technical Consultation</option>
                  <option>General Question</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-400">
                  Message
                </label>

                <textarea
                  rows={6}
                  value={formBody}
                  onChange={(e) =>
                    setFormBody(e.target.value)
                  }
                  placeholder="Tell me about your project..."
                  className="w-full rounded-lg border border-gray-100 dark:border-white/10 bg-transparent dark:bg-black/20 px-4 py-3 text-zinc-700 dark:text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                disabled={formSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 dark:bg-teal-400 px-6 py-4 font-mono text-sm font-semibold tracking-widest text-white dark:text-black transition disabled:opacity-50"
              >
                <Send size={16} />

                {formSubmitting
                  ? 'SENDING...'
                  : 'SEND MESSAGE'}
              </button>

              <p className="text-xs text-zinc-600">
                Your information is used solely to
                respond to your inquiry.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}