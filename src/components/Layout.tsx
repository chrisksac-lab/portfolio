import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowUpRight,
  Sun,
  Moon,
} from 'lucide-react';
import { BsGithub } from 'react-icons/bs';
import { FaLinkedin } from 'react-icons/fa6';
import PortfolioLoader from './AppLoader';

export default function Layout() {
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') !== 'light';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const path = location.pathname;
  const hash = location.hash;

  const closeMenu = () => setMobileMenuOpen(false);

  const navItems = [
    {
      label: 'HOME',
      to: '/',
      active: path === '/' && !hash,
    },
    {
      label: 'SKILLS',
      to: '/#stack',
      active: path === '/' && hash === '#stack',
    },
    {
      label: 'PROJECTS',
      to: '/#works',
      active: path === '/' && hash === '#works',
    },
    {
      label: 'EXPERIENCE',
      to: '/experience',
      active: path === '/experience',
    },
    {
      label: 'ABOUT',
      to: '/about',
      active: path === '/about',
    },
  ];

  const [loading, setLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 5000);

  return () => clearTimeout(timer);
}, []);

if (loading) {
  return <PortfolioLoader />;
}

  return (
    <div className="min-h-screen bg-white text-zinc-900 transition-colors duration-300 overflow-hidden dark:bg-[#0a0a0c] dark:text-white">
      <main className="flex min-h-screen flex-col">

        {/* HEADER */}
        <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur-xl dark:border-cyan-500/10 dark:bg-[#0a0a0c]/90">
          <div className="mx-auto flex h-20 max-w-8xl items-center justify-between px-6 lg:px-10">

            {/* BRAND */}
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="font-mono text-sm font-bold tracking-[0.3em] text-zinc-900 dark:text-white"
              >
                K~SAC
              </Link>

              {path !== '/connect' && (
                <div className="hidden sm:flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-50 px-3 py-1 dark:bg-teal-500/5">
                  <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />

                  <span className="font-mono text-[10px] uppercase tracking-widest text-teal-600 dark:text-teal-300">
                    Available for opportunities
                  </span>
                </div>
              )}
            </div>

            {/* DESKTOP NAV */}
            <nav className="hidden items-center gap-8 lg:flex">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`relative font-mono text-[11px] tracking-[0.2em] transition-all duration-200 ${
                    item.active
                      ? 'text-teal-500 dark:text-teal-400'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {item.label}

                  {item.active && (
                    <span className="absolute -bottom-2 left-0 h-px w-full bg-teal-500 shadow-[0_0_12px_#22d3ee]" />
                  )}
                </Link>
              ))}

              <Link
                to="/connect"
                className="rounded-md border border-teal-500 bg-teal-600 dark:bg-teal-400 px-5 py-2 font-mono text-[11px] font-semibold tracking-[0.2em] text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] dark:text-black"
              >
                CONTACT
              </Link>

              {/* THEME TOGGLE */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="rounded-lg border border-zinc-300 bg-white p-2 text-zinc-700 transition hover:bg-zinc-100 dark:border-teal-500/20 dark:bg-transparent dark:text-teal-400 dark:hover:bg-teal-500/10"
              >
                {darkMode ? (
                  <Sun size={18} />
                ) : (
                  <Moon size={18} />
                )}
              </button>
            </nav>

            {/* MOBILE ACTIONS */}
            <div className="flex items-center gap-3 lg:hidden">

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="rounded-lg border border-zinc-300 bg-white p-2 text-zinc-700 dark:border-cyan-500/20 dark:bg-transparent dark:text-cyan-400"
              >
                {darkMode ? (
                  <Sun size={18} />
                ) : (
                  <Moon size={18} />
                )}
              </button>

              <button
                onClick={() =>
                  setMobileMenuOpen(!mobileMenuOpen)
                }
                className="text-zinc-700 dark:text-cyan-400"
              >
                {mobileMenuOpen ? (
                  <X size={26} />
                ) : (
                  <Menu size={26} />
                )}
              </button>
            </div>
          </div>

          {/* MOBILE MENU */}
          {mobileMenuOpen && (
            <div className="border-t border-zinc-200 bg-white dark:border-teal-500/10 dark:bg-[#0a0a0c] lg:hidden">
              <div className="flex flex-col px-6 py-6">

                <div className="mb-6 inline-flex md:hidden items-center gap-3 rounded-full border border-teal-500/30 bg-teal-50 px-4 py-2 dark:bg-teal-500/10">
                  <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />

                  <span className="text-xs uppercase tracking-widest text-teal-600 dark:text-teal-400">
                    Available For Opportunities
                  </span>
                </div>

                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={closeMenu}
                    className={`py-3 font-mono text-sm tracking-widest ${
                      item.active
                        ? 'text-teal-600 dark:text-teal-400'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}

                <Link
                  to="/connect"
                  onClick={closeMenu}
                  className="mt-4 flex items-center justify-center rounded-md border border-teal-600 bg-teal-600 py-3 font-mono text-xs font-bold tracking-widest text-white dark:text-black"
                >
                  CONTACT
                </Link>
              </div>
            </div>
          )}
        </header>

        {/* PAGE CONTENT */}
        <div className="flex-1">
          <Outlet />
        </div>

        {/* FOOTER */}
        <footer className="border-t border-zinc-200 dark:border-cyan-500/10">
          <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

              {/* LEFT */}
              <div>
                <h3 className="font-mono text-sm tracking-[0.3em] text-zinc-900 dark:text-white">
                  K~SAC
                </h3>

                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-500">
                  Full Stack Software Engineer building scalable mobile, web,
                  and cloud solutions.
                </p>
              </div>

              {/* CENTER */}
              <div className="flex items-center gap-6">
                <Link
                  to="https://github.com/chrisksac-lab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 transition hover:text-teal-500 dark:text-zinc-400 dark:hover:text-teal-400"
                >
                  <BsGithub size={20} />
                </Link>

                <Link
                  to={"https://www.linkedin.com/in/ange-sepdeu-188b3a239/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 transition hover:text-teal-500 dark:text-zinc-400 dark:hover:text-teal-400"
                >
                  <FaLinkedin size={20} />
                </Link>

                <Link
                  to="/connect"
                  className="flex items-center gap-2 font-mono text-xs tracking-widest text-zinc-500 transition hover:text-teal-500 dark:text-zinc-400 dark:hover:text-teal-400"
                >
                  CONTACT
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              {/* RIGHT */}
              <div className="text-left md:text-right">
                <p className="mt-2 text-xs text-zinc-500">
                  © 2026 Kameni Sepdeu Ange Chris
                </p>
              </div>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}