"use client";

import { useState, useEffect } from "react";

export function TopoPattern({ opacity = 0.06 }) {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity }} preserveAspectRatio="none" viewBox="0 0 800 600">
      {[60, 120, 180, 240, 300, 360, 420, 480].map((y, i) => (
        <path key={i}
          d={`M0 ${y} Q200 ${y + (i % 2 === 0 ? 30 : -30)} 400 ${y + (i % 3 === 0 ? -20 : 15)} Q600 ${y + (i % 2 === 0 ? -25 : 35)} 800 ${y + (i % 3 === 0 ? 10 : -10)}`}
          fill="none" stroke="#475569"
          strokeWidth={1.2 + (i % 3) * 0.3} />
      ))}
      {[100, 200, 350, 500, 650].map((x, i) => (
        <path key={`v${i}`}
          d={`M${x} 0 Q${x + (i % 2 === 0 ? 40 : -40)} 300 ${x + (i % 3 === 0 ? -30 : 20)} 600`}
          fill="none" stroke="#475569"
          strokeWidth={0.8}
          strokeDasharray={i % 2 === 0 ? "none" : "4 8"} />
      ))}
    </svg>
  );
}

export function AnimatedTopoHighlight() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setOffset((p) => (p + 0.5) % 800), 50);
    return () => clearInterval(id);
  }, []);

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.08 }} preserveAspectRatio="none" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="topoGlow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4A0404" stopOpacity="0" />
          <stop offset="50%" stopColor="#4A0404" stopOpacity="1" />
          <stop offset="100%" stopColor="#4A0404" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[150, 300, 450].map((y, i) => (
        <path key={i}
          d={`M0 ${y} Q200 ${y + 25} 400 ${y - 15} Q600 ${y + 20} 800 ${y}`}
          fill="none" stroke="url(#topoGlow)" strokeWidth={2}
          strokeDasharray="100 700"
          strokeDashoffset={-offset + i * 200} />
      ))}
    </svg>
  );
}
