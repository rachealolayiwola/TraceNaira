"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Sora } from "next/font/google";

const sora = Sora({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "800"],
});
const ADS = [
  {
    tag: "INSTANT REPORT",
    title: "Money stuck?",
    cta: "Report now",
    bg: "linear-gradient(135deg,#1c6b47,#0b2a1c)",
    ink: "#fff",
    pill: "#f4c430",
    btn: "#0b2a1c",
    art: (
      <>
        <circle cx="34" cy="66" r="18" fill="#b98a0c" />
        <circle cx="34" cy="62" r="18" fill="#f4c430" />
        <circle cx="58" cy="44" r="30" fill="#b98a0c" />
        <circle cx="58" cy="39" r="30" fill="#ffd84d" />
        <text
          x="58"
          y="50"
          textAnchor="middle"
          fontSize="30"
          fontWeight="700"
          fill="#7a5a00"
        >
          ₦
        </text>
      </>
    ),
  },
  {
    tag: "LIVE PATH",
    title: "Where is your ₦?",
    cta: "See how",
    bg: "linear-gradient(135deg,#ffd86b,#ffb627)",
    ink: "#2d2000",
    pill: "#2d2000",
    btn: "#fff",
    art: (
      <>
        <path
          d="M52 8c18 0 31 13 31 30 0 22-31 45-31 45S21 60 21 38C21 21 34 8 52 8z"
          fill="#0b2a1c"
        />
        <path
          d="M48 8c18 0 31 13 31 30 0 22-31 45-31 45S17 60 17 38C17 21 30 8 48 8z"
          fill="#1c6b47"
        />
        <circle cx="48" cy="38" r="13" fill="#fff" />
      </>
    ),
  },
  {
    tag: "NEXT STEPS",
    title: "Don’t just wait",
    cta: "Start",
    bg: "linear-gradient(135deg,#e3fbef,#a9e8c8)",
    ink: "#0b2a1c",
    pill: "#0b2a1c",
    btn: "#fff",
    art: (
      <>
        <path
          d="M54 8l32 12v24c0 22-15 34-32 43-17-9-32-21-32-43V20z"
          fill="#0b2a1c"
        />
        <path
          d="M48 8l32 12v24c0 22-15 34-32 43-17-9-32-21-32-43V20z"
          fill="#2a9c68"
        />
        <path
          d="M34 46l11 11 20-22"
          fill="none"
          stroke="#fff"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
];
const LINES = [
  "Report it in 30 seconds",
  "Follow it from bank to bank",
  "Know your next step",
];

export function HowItWorks() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setI((i + 1) % ADS.length), 4000);
    return () => clearTimeout(timer);
  }, [i]);

  const a = ADS[i];

  return (
    <div className={sora.className} style={{ margin: "18px 16px" }}>
      <div
        key={i}
        style={{
          height: 120,
          position: "relative",
          overflow: "hidden",
          borderRadius: 20,
          padding: "18px 16px",
          background: a.bg,
          color: a.ink,
          animation: "hiw-in .5s ease",
        }}
      >
        <span
          aria-hidden
          style={{
            position: "absolute",
            right: -30,
            top: -40,
            width: 126,
            height: 126,
            borderRadius: "50%",
            border: "22px solid rgba(255,255,255,.14)",
          }}
        />
        <svg
          viewBox="0 0 100 96"
          width="100"
          style={{ position: "absolute", right: 12, top: 12 }}
          aria-hidden
        >
          {a.art}
        </svg>
        <small
          style={{
            display: "block",
            position: "relative",
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          {a.tag}
        </small>
        <b
          style={{
            display: "block",
            position: "relative",
            fontSize: 19,
            margin: "6px 0",
          }}
        >
          {a.title}
        </b>
        <span
          style={{
            display: "block",
            position: "relative",
            fontSize: 12,
            maxWidth: "62%",
          }}
        >
          {LINES[i]}
        </span>
      </div>
      <div
        aria-hidden
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 6,
          marginTop: 10,
        }}
      >
        {ADS.map((x, n) => (
          <span
            key={x.tag}
            style={{
              width: n === i ? 20 : 7,
              height: 7,
              borderRadius: 7,
              background: n === i ? "#14472f" : "#bcd6c6",
              transition: "width .3s",
            }}
          />
        ))}
      </div>
    </div>
  );
}
