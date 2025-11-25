import { useEffect, useState } from "react";

export default function CircularMeter({ score }) {
  const radius = 110; // larger ring
  const circumference = 2 * Math.PI * radius;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    if (score === null) return;

    const progress = score / 100;
    const newOffset = circumference * (1 - progress);
    setOffset(newOffset);
  }, [score]);

  return (
    <div className="relative w-[300px] h-[300px] flex items-center font-inter justify-center">

      {/* RING */}
      <svg width="300" height="300" viewBox="0 0 300 300" className="absolute top-0 left-0">
        <circle
          cx="150"
          cy="150"
          r={radius}
          strokeWidth="20"
          fill="none"
          stroke="#e5e7eb"
        />

        <circle
          cx="150"
          cy="150"
          r={radius}
          strokeWidth="20"
          fill="none"
          stroke="#1A73E8"
          strokeLinecap="round"
          transform="rotate(-90 150 150)"
          style={{
            strokeDasharray: `${circumference} ${circumference}`,
            strokeDashoffset: offset,
            transition: "stroke-dashoffset 1.2s ease",
          }}
        />
      </svg>

      {/* CENTER TEXT */}
      <div className="absolute text-center">
        <div className="text-3xl font-bold text-gray-800">
          {score !== null ? `${score}%` : "--"}
        </div>
        <p className="text-gray-500 text-sm">Profile Match</p>
      </div>

    </div>
  );
}
