import { useEffect, useState } from "react";

export interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  cursorClassName?: string;
  showCursor?: boolean;
}

export default function Typewriter({
  text,
  speed = 100,
  delay = 0 + 800,
  className = "",
  cursorClassName = "",
  showCursor = true,
}: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let intervalId: ReturnType<typeof window.setInterval> | null = null;
    const delayId = window.setTimeout(() => {
      setDisplayedText("");
      let i = 0;

      intervalId = window.setInterval(() => {
        i += 1;
        setDisplayedText(text.slice(0, i));

        if (i >= text.length) {
          if (intervalId) {
            window.clearInterval(intervalId);
            intervalId = null;
          }
        }
      }, speed);
    }, delay);

    return () => {
      window.clearTimeout(delayId);
      if (intervalId) {
        window.clearInterval(intervalId);
      }
    };
  }, [delay, speed, text]);

  return (
    <span className={className} aria-label={text}>
      {displayedText.split("\n").map((line, idx, arr) => (
        <span key={`${line}-${idx}`}>
          {line}
          {idx < arr.length - 1 && <br />}
        </span>
      ))}
      {showCursor && displayedText.length < text.length && (
        <span
          className={`inline-block w-[5px] h-[0.9em] bg-[#DF9931] ml-2 animate-[pulse_0.8s_ease-in-out_infinite] align-baseline ${cursorClassName}`.trim()}
        />
      )}
    </span>
  );
}