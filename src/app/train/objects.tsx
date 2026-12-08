import { useId } from "react";
import Image from "next/image";
import type { Exhibit } from "./data";

function Scarf() {
  const stripes = `scarf-stripes${useId()}`;
  return (
    <svg viewBox="0 0 100 100" className="object-svg" aria-hidden="true">
      <defs>
        <pattern id={stripes} width="10" height="16" patternUnits="userSpaceOnUse">
          <rect width="10" height="8" fill="#1f5fbf" />
          <rect y="8" width="10" height="8" fill="#f4f1ea" />
        </pattern>
      </defs>
      <circle cx="50" cy="12" r="3.5" fill="#c9a45c" />
      <path d="M50 14 C 30 16, 30 26, 32 34 L 26 84 L 42 86 L 46 36 C 48 26, 52 26, 54 36 L 58 88 L 74 86 L 68 34 C 70 26, 70 16, 50 14 Z" fill={`url(#${stripes})`} stroke="#173f80" strokeWidth="1" />
      <g stroke="#f4f1ea" strokeWidth="1.4" strokeLinecap="round">
        {[28, 32, 36, 40].map((x) => (
          <line key={x} x1={x} y1={86} x2={x - 0.5} y2={92} />
        ))}
        {[60, 64, 68, 72].map((x) => (
          <line key={x} x1={x} y1={88} x2={x + 0.5} y2={94} />
        ))}
      </g>
    </svg>
  );
}

function Paperback() {
  return (
    <svg viewBox="0 0 100 100" className="object-svg" aria-hidden="true">
      <g transform="rotate(-6 50 55)">
        <rect x="27" y="14" width="46" height="72" rx="2" fill="#151515" />
        <rect x="27" y="14" width="5" height="72" fill="#000" opacity="0.5" />
        <rect x="36" y="26" width="32" height="3" fill="#e63b3b" />
        <text x="52" y="44" textAnchor="middle" fontSize="9" fontWeight="700" fill="#f4f1ea" fontFamily="Georgia, serif">THE</text>
        <text x="52" y="55" textAnchor="middle" fontSize="9" fontWeight="700" fill="#f4f1ea" fontFamily="Georgia, serif">TWIST</text>
        <rect x="36" y="64" width="32" height="1.5" fill="#e63b3b" />
        <text x="52" y="78" textAnchor="middle" fontSize="4.6" fill="#bbb" fontFamily="Georgia, serif" letterSpacing="0.6">A THRILLER</text>
        <path d="M60 12 L60 4 L65 7 L70 4 L70 12 Z" fill="#c9a45c" />
      </g>
    </svg>
  );
}

function Portrait() {
  return (
    <span className="portrait-frame">
      <Image
        src="/portrait.jpg"
        alt="Beth Ashcroft smiling on a green steel bridge, hair blowing in the wind"
        width={720}
        height={1080}
        sizes="140px"
        className="portrait-img"
      />
    </span>
  );
}

function PortraitTile() {
  return (
    <Image src="/portrait.jpg" alt="" width={720} height={1080} sizes="56px" className="portrait-tile" />
  );
}

interface ExhibitObjectProps {
  exhibit: Exhibit;
  size?: number;
  tile?: boolean;
}

export function ExhibitObject({ exhibit, size = 40, tile = false }: ExhibitObjectProps) {
  if (exhibit.object === "scarf") return <Scarf />;
  if (exhibit.object === "paperback") return <Paperback />;
  if (exhibit.object === "portrait") return tile ? <PortraitTile /> : <Portrait />;
  const Icon = exhibit.icon;
  return Icon ? <Icon size={size} strokeWidth={1.4} className="object-icon" aria-hidden="true" /> : null;
}
