"use client";

import { useEffect, useState } from "react";

export default function ProgressRing() {
  const [progress, setProgress] = useState(0);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 25); // speed of loading

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-[140px] h-[140px]">
      <svg width="140" height="140">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>

        {/* Background circle */}
        <circle
          cx="70"
          cy="70"
          r={radius}
          stroke="#1f2937"
          strokeWidth="8"
          fill="transparent"
        />

        {/* Progress circle */}
        <circle
          cx="70"
          cy="70"
          r={radius}
          stroke="url(#grad)"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.05s linear" }}
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center text-lg font-semibold">
        {progress}%
      </div>
    </div>
  );
}
