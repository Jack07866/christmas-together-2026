
"use client";

import { useEffect, useState } from "react";

const DEADLINE = new Date(
  "2026-12-03T20:00:00+10:30"
).getTime();

function FlipDigit({ digit }: { digit: string }) {
  return (
    <div className="flip-digit">
      <div key={digit} className="flip-animation">
        {digit}
      </div>
    </div>
  );
}

export default function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    function updateCountdown() {
      const difference = DEADLINE - Date.now();

      setRemaining(
        Math.max(0, Math.ceil(difference / 1000))
      );
    }

    updateCountdown();

    const interval = window.setInterval(
      updateCountdown,
      1000
    );

    return () => window.clearInterval(interval);
  }, []);

  const secondsLeft = remaining ?? 0;

  const units = [
    {
      label: "DAYS",
      value: Math.floor(secondsLeft / 86400),
    },
    {
      label: "HOURS",
      value: Math.floor((secondsLeft % 86400) / 3600),
    },
    {
      label: "MINUTES",
      value: Math.floor((secondsLeft % 3600) / 60),
    },
    {
      label: "SECONDS",
      value: secondsLeft % 60,
    },
  ];

  return (
    <section className="countdown-section" id="countdown">
      <span className="eyebrow">
        ✦ THE RSVP COUNTDOWN ✦
      </span>

      <h2>
        {remaining === 0
          ? "RSVP is now closed"
          : "Time is ticking!"}
      </h2>

      <p>
        {remaining === 0
          ? "Thank you to everyone who registered."
          : "Don't miss out on the Christmas celebration."}
      </p>

      <div className="flip-clock">
        {units.map((unit) => (
          <div className="flip-unit" key={unit.label}>
            <div className="flip-digits">
              {(remaining === null
                ? "--"
                : String(unit.value).padStart(2, "0")
              )
                .split("")
                .map((digit, index) => (
                  <FlipDigit key={index} digit={digit} />
                ))}
            </div>

            <span className="flip-label">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      <div className="countdown-deadline">
        RSVP closes 3 December 2026 at 8:00 PM
      </div>
    </section>
  );
}
