interface CyberwallahLogoProps {
  compact?: boolean;
}

export function CyberwallahLogo({ compact = false }: CyberwallahLogoProps) {
  const iconSize = compact ? 32 : 38;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-icon.png"
        alt="Cyberwallah.in"
        width={iconSize}
        height={iconSize}
        loading="eager"
        decoding="sync"
        className="shrink-0 object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.22)]"
      />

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
