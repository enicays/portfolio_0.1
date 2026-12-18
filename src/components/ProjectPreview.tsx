import Image from "next/image";

interface ProjectPreviewProps {
  url: string;
  src: string;
  alt: string;
  variant?: "card" | "modal";
  className?: string;
}

export default function ProjectPreview({
  url,
  src,
  alt,
  variant = "card",
  className = "",
}: ProjectPreviewProps) {
  return (
    <div
      className={`browser-preview ${className}`}
      style={variant === "modal" ? { aspectRatio: "16 / 9" } : undefined}
    >
      <div className="browser-bar">
        <div className="browser-dots" aria-hidden="true">
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-dot" />
        </div>
        <div className="browser-url">{url}</div>
      </div>

      <div className="relative flex-1 min-h-0 bg-[#0B211B]">
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes={
            variant === "modal"
              ? "(max-width: 768px) 100vw, 640px"
              : "(max-width: 1024px) 100vw, 360px"
          }
          className={
            variant === "modal" ? "object-contain" : "object-cover object-top"
          }
        />
      </div>
    </div>
  );
}
