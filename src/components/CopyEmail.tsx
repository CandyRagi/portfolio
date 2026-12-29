"use client";

import { useEffect, useState } from "react";

type State = "idle" | "copied" | "failed";

const labels: Record<State, string> = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Couldn’t copy",
};

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button type="button" className="button button-solid" onClick={copy}>
      {/* Every label shares one grid cell, so the button never changes width. */}
      <span className="grid justify-items-center" aria-live="polite">
        {(Object.keys(labels) as State[]).map((key) => (
          <span
            key={key}
            className="swap"
            data-on={state === key}
            aria-hidden={state !== key}
          >
            {labels[key]}
          </span>
        ))}
      </span>
    </button>
  );
}
