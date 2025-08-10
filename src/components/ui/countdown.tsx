"use client";
import { formatTimeLeft } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function Countdown({ ms = 10000 }: { ms: number }) {
  const [countdown, setCountdown] = useState(ms);

  useEffect(() => {
    const countdownInterval = setInterval(() => {
      setCountdown((prevCount) => {
        if (prevCount <= 0) {
          clearInterval(countdownInterval);
          return 0;
        }
        return prevCount - 1000;
      });
    }, 1000);

    return () => clearInterval(countdownInterval);
  }, []);

  return <span>{countdown > 0 ? `🕐 ${formatTimeLeft(countdown)}` : `❌`}</span>;
}
