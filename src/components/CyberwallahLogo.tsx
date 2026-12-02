import { useId } from "react";

interface CyberwallahLogoProps {
  compact?: boolean;
}

export function CyberwallahLogo({ compact = false }: CyberwallahLogoProps) {
  const uid = useId();
  const bookGrad = `cw-book-${uid}`;
  const ringGrad = `cw-ring-${uid}`;
  const shackleGrad = `cw-shackle-${uid}`;
  const ribbonGrad = `cw-ribbon-${uid}`;

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Open Book + Padlock Shackle + Keyhole + Circuit Icon */}
      <svg
        width={compact ? 34 : 44}
        height={compact ? 34 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_12px_rgba(34,211,238,0.28)]"
      >
        <defs>
          <linearGradient id={bookGrad} x1="14" y1="20" x2="50" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
          <linearGradient id={ringGrad} x1="12" y1="8" x2="52" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="52%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id={shackleGrad} x1="22" y1="6" x2="42" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="55%" stopColor="#93c5fd" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id={ribbonGrad} x1="0" y1="0" x2="0" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>

        {/* Outer circular arcs + bottom chevron */}
        <path
          d="M11 26A22 22 0 0 1 22 10.5M53 26A22 22 0 0 0 42 10.5"
          stroke={`url(#${ringGrad})`}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M12.5 41.5A22 22 0 0 0 28 55.2M51.5 41.5A22 22 0 0 1 36 55.2"
          stroke={`url(#${ringGrad})`}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M24 51.5L32 56.5L40 51.5"
          stroke={`url(#${ringGrad})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Sparkles */}
        <path d="M16 18L17 19.8L18.8 20.8L17 21.8L16 23.6L15 21.8L13.2 20.8L15 19.8Z" fill="#34d399" />
        <path d="M48 18L49 19.8L50.8 20.8L49 21.8L48 23.6L47 21.8L45.2 20.8L47 19.8Z" fill="#34d399" />

        {/* Left & Right radiating circuit nodes */}
        <path d="M14 29.5H8.5L6.2 27.2M14 34H5.5M14 38.5H8.5L6.2 40.8" stroke={`url(#${ringGrad})`} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5.2" cy="26.5" r="2" fill="#090b12" stroke="#34d399" strokeWidth="1.5" />
        <circle cx="4.3" cy="34" r="2" fill="#090b12" stroke="#22d3ee" strokeWidth="1.5" />
        <circle cx="5.2" cy="41.5" r="2" fill="#090b12" stroke="#a855f7" strokeWidth="1.5" />

        <path d="M50 29.5H55.5L57.8 27.2M50 34H58.5M50 38.5H55.5L57.8 40.8" stroke={`url(#${ringGrad})`} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="58.8" cy="26.5" r="2" fill="#090b12" stroke="#34d399" strokeWidth="1.5" />
        <circle cx="59.7" cy="34" r="2" fill="#090b12" stroke="#22d3ee" strokeWidth="1.5" />
        <circle cx="58.8" cy="41.5" r="2" fill="#090b12" stroke="#a855f7" strokeWidth="1.5" />

        {/* Padlock Shackle rising behind the open book */}
        <path
          d="M23.5 23.5V16.5C23.5 11.5 27.3 7.5 32 7.5C36.7 7.5 40.5 11.5 40.5 16.5V23.5"
          stroke={`url(#${shackleGrad})`}
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <path
          d="M23.5 23.5V16.5C23.5 11.5 27.3 7.5 32 7.5C36.7 7.5 40.5 11.5 40.5 16.5V23.5"
          stroke="#e0f2fe"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Open Book Cover Base */}
        <path
          d="M15 24.5V47.5H28.5C30 49 34 49 35.5 47.5H49V24.5"
          stroke={`url(#${ringGrad})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Left & Right Book Pages */}
        <path
          d="M18 22.5C23 22 28.5 23.2 32 25.8V45.8C28.5 43.8 23 42.8 18 43.4V22.5Z"
          fill={`url(#${bookGrad})`}
          stroke="#e2e8f0"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M46 22.5C41 22 35.5 23.2 32 25.8V45.8C35.5 43.8 41 42.8 46 43.4V22.5Z"
          fill={`url(#${bookGrad})`}
          stroke="#e2e8f0"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Bottom left dangling bookmark ribbon */}
        <path
          d="M22 47.5V54.2L24.5 52.3L27 54.2V47.5H22Z"
          fill={`url(#${ribbonGrad})`}
        />

        {/* Page bookmark ribbons with circuit traces */}
        <path d="M22.2 22.6V32.4L24.6 30.6L27 32.4V23.1L22.2 22.6Z" fill="#1e1b4b" fillOpacity="0.72" />
        <circle cx="24.6" cy="27.2" r="1" fill="#34d399" />
        <path d="M41.8 22.6V32.4L39.4 30.6L37 32.4V23.1L41.8 22.6Z" fill="#1e1b4b" fillOpacity="0.72" />
        <circle cx="39.4" cy="27.2" r="1" fill="#22d3ee" />

        {/* Text lines on lower pages */}
        <path d="M20.5 35.8H26.2M20.5 38.6H26.2M20.5 41.2H25.2" stroke="#0b101d" strokeWidth="1.35" strokeLinecap="round" />
        <path d="M37.8 35.8H43.5M37.8 38.6H43.5M38.8 41.2H43.5" stroke="#0b101d" strokeWidth="1.35" strokeLinecap="round" />

        {/* Center Keyhole cut through open pages */}
        <circle cx="32" cy="32.5" r="3" fill="#090b12" stroke="#22d3ee" strokeOpacity="0.7" strokeWidth="1" />
        <path
          d="M30.2 34.8L29.3 40.5H34.7L33.8 34.8Z"
          fill="#090b12"
        />
      </svg>

      {/* Wordmark: Cyberwallah.in */}
      <span
        className={`${
          compact ? "text-lg" : "text-xl sm:text-[22px]"
        } font-semibold tracking-tight text-white`}
      >
        Cyberwallah
        <span
          className="font-semibold"
          style={{
            color: "#b794ff",
            textShadow: "0 0 18px rgba(168, 85, 247, 0.55)",
          }}
        >
          .in
        </span>
      </span>
    </span>
  );
}
