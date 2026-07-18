import { useEffect, useState } from "react";

interface Props {
  text: string;
  start: boolean;
  speed?: number;
}

export default function Typewriter({
  text,
  start,
  speed = 35,
}: Props) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!start) return;

    setDisplayed("");

    let index = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const type = () => {
      setDisplayed(text.slice(0, index));

      if (index < text.length) {
        index++;
        timeout = setTimeout(type, speed);
      }
    };

    type();

    return () => clearTimeout(timeout);
  }, [start, text, speed]);

  return (
    <div className="font-body whitespace-pre-wrap leading-9 text-slate-700 text-lg">
      {displayed}
      {displayed.length < text.length && (
        <span className="animate-pulse text-rose-500">|</span>
      )}
    </div>
  );
}