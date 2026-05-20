import { useState } from "react";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  const [imageError, setImageError] = useState(false);
  const logoSrc = "/logo.png";

  return (
    <div
      className={`inline-flex items-center justify-center rounded-2xl overflow-hidden bg-[#222831] border border-white/10 ${className}`}
    >
      {!imageError ? (
        <img
          src={logoSrc}
          alt="Phenix Academy logo"
          className="h-full w-full object-contain p-1"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="h-full w-full flex items-center justify-center bg-[#00ADB5] text-white text-xl font-semibold">
          P
        </div>
      )}
    </div>
  );
}
