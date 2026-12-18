import Image from "next/image";

interface BrandMarkProps {
  size?: number;
}

export default function BrandMark({ size = 28 }: BrandMarkProps) {
  return (
    <Image
      src="/logo-mark.png"
      alt=""
      width={size}
      height={size}
      unoptimized
      className="shrink-0 object-contain"
    />
  );
}
