// components/PortfolioLoader.tsx

import { useEffect, useState } from 'react';

const messages = [
  'Initializing Portfolio...',
  'Loading Projects...',
  'Fetching Experience...',
  'Preparing Interface...',
  'Ready.',
];

export default function PortfolioLoader() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) =>
        prev < messages.length - 1 ? prev + 1 : prev
      );
    }, 700);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="
        fixed inset-0 z-[9999]
        flex flex-col items-center justify-center
        bg-white
        dark:bg-[#050816]
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          h-72 w-72
          rounded-full
          bg-teal-500/20
          blur-[120px]
        "
      />

      {/* Name */}
      <h1
        className="
          relative
          text-center
          text-4xl
          md:text-6xl
          font-black
          tracking-tight
          text-slate-900
          dark:text-white
        "
      >
        K~SAC
      </h1>

      {/* Animated line */}
      <div className="mt-8 h-[2px] w-72 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="
            h-full
            animate-[loader_2s_ease-in-out_infinite]
            bg-gradient-to-r
            from-teal-400
            to-blue-500
          "
        />
      </div>

      {/* Terminal text */}
      <p
        className="
          mt-6
          font-mono
          text-sm
          tracking-wider
          text-teal-600
          dark:text-teal-400
        "
      >
        {messages[messageIndex]}
        <span className="animate-pulse">|</span>
      </p>
    </div>
  );
}