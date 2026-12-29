"use client";
import { useEffect, useRef, useState } from "react";
import { BANK_GROUPS, POPULAR_BANKS, shortBank } from "@/lib/banks";
import { BANK_LOGOS } from "@/lib/bankLogos";
import allBanks from "@/lib/allBanks.json";
import logoData from "@/lib/bankLogoData.json";

const EXTRA_LOGOS: Record<string, string> = {};
allBanks.data.forEach((bank) => {
  const match = logoData.find((l) => l.code === bank.code);
  if (match && !match.logo.includes("default"))
    EXTRA_LOGOS[bank.name] = match.logo;
});
// The bank's logo, or its first letter when we don't have the logo (or it fails to load)
const COLORS = [
  "#14472f",
  "#1f4e8c",
  "#7a2e8e",
  "#a8431f",
  "#8a6410",
  "#0f6b6b",
  "#9b2743",
];

export function Mono({ name, size = 40 }: { name: string; size?: number }) {
  const [broken, setBroken] = useState<string | null>(null);
  const src = BANK_LOGOS[name] || EXTRA_LOGOS[name];
  if (src && broken !== src)
    return (
      <img
        className="mono logo"
        src={src}
        width={size}
        height={size}
        alt=""
        loading="lazy"
        onError={() => setBroken(src)}
      />
    );

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  const color =
    COLORS[
      Array.from(name).reduce((sum, c) => sum + c.charCodeAt(0), 0) %
        COLORS.length
    ];

  return (
    <span
      className="mono"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.28,
        background: color,
        color: "#fff",
      }}
      aria-hidden
    >
      {initials}
    </span>
  );
}

const Search = () => (
  <svg viewBox="0 0 24 24" className="ic" aria-hidden>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
const Close = () => (
  <svg viewBox="0 0 24 24" className="ic" aria-hidden>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
const Tick = () => (
  <svg viewBox="0 0 24 24" className="ic tick" aria-hidden>
    <path d="m5 12 5 5 9-10" />
  </svg>
);
// Ignore case, spaces, punctuation and "Plc/Ltd" when comparing names
const clean = (s: string) =>
  s
    .toLowerCase()
    .replace(/\b(plc|limited|ltd)\b/g, "")
    .replace(/[^a-z0-9]/g, "");

const listed = new Set(
  BANK_GROUPS.flatMap((g) => g.banks.map((b) => clean(b))),
);

const others = Array.from(new Set(allBanks.data.map((b) => b.name))).filter(
  (name) => !listed.has(clean(name)),
);

const ALL_BANKS = Array.from(
  new Set([...BANK_GROUPS.flatMap((g) => g.banks.map(String)), ...others]),
).sort((a, b) => a.localeCompare(b));
// Bottom sheet: search, popular banks as tiles, then the full list in sections
export function BankPicker({
  title = "Choose bank",
  value,
  onPick,
  onClose,
}: {
  title?: string;
  value: string;
  onPick: (bank: string) => void;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const query = q.trim().toLowerCase();
  const matches = ALL_BANKS.filter((b) => b.toLowerCase().includes(query));
  const letters = Array.from(new Set(matches.map((b) => b[0].toUpperCase())));
  const groups = letters.map((label) => ({
    label,
    banks: matches.filter((b) => b[0].toUpperCase() === label),
  }));

  useEffect(() => {
    input.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  return (
    <div className="sheet-veil" onClick={onClose}>
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="sheet-grip" aria-hidden />
        <div className="sheet-head">
          <h2>{title}</h2>
          <button
            type="button"
            className="round-btn"
            aria-label="Close"
            onClick={onClose}
          >
            <Close />
          </button>
        </div>
        <label className="sheet-search">
          <Search />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search banks and wallets"
            aria-label="Search banks"
          />
        </label>

        <div className="sheet-body">
          {!query && (
            <>
              <p className="sheet-sec">POPULAR</p>
              <div className="pop-grid">
                {POPULAR_BANKS.map((b) => (
                  <button
                    type="button"
                    key={b}
                    className={`pop${b === value ? " on" : ""}`}
                    onClick={() => onPick(b)}
                  >
                    <Mono name={b} size={48} />
                    {shortBank(b)}
                  </button>
                ))}
              </div>
            </>
          )}
          {groups.map((g) => (
            <div key={g.label}>
              <p className="sheet-sec">{g.label.toUpperCase()}</p>
              {g.banks.map((b) => (
                <button
                  type="button"
                  key={b}
                  className="bank-row"
                  onClick={() => onPick(b)}
                  aria-pressed={b === value}
                >
                  <Mono name={b} size={36} />
                  <span>{b}</span>
                  {b === value && <Tick />}
                </button>
              ))}
            </div>
          ))}
          {!groups.length && (
            <p className="sheet-empty">
              No bank called &quot;{q}&quot;. Check the spelling.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
