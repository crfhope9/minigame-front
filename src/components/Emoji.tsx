
import { useEffect, useRef } from "react";
import twemoji from "@twemoji/api";

interface EmojiProps {
  children: string;
  className?: string;
}

export function Emoji({
  children,
  className = ""
}: EmojiProps) {
  const emojiRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!emojiRef.current) return;

    twemoji.parse(emojiRef.current, {
      folder: "svg",
      ext: ".svg"
    });
  }, [children]);

  return (
    <span
      ref={emojiRef}
      className={`emoji-wrapper ${className}`}
    >
      {children}
    </span>
  );
}
