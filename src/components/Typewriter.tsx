import { useEffect, useState } from 'react';

interface Typewriter {
  text:string;
  speed?:number;
  className?: string;
}

export default function TypewriterText({
  text,
  speed = 30,
  className = '',
}:Typewriter) {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setDisplayText(text.slice(0, index + 1));
      index++;

      if (index >= text.length) {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <p className={className}>
      {displayText}
      <span className="animate-pulse text-teal-500">|</span>
    </p>
  );
}