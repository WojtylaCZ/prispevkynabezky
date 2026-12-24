import { useEffect, useState } from "react";

type Status = "idle" | "copied" | "failed";

export const useCopy = (text: string) => {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status !== "copied") {
      return;
    }
    const timeout = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timeout);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return { status, copy };
};
