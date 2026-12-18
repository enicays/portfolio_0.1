interface BrandMarkProps {
  size?: number;
}

export default function BrandMark({ size = 28 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="7"
        fill="#123027"
        stroke="rgba(237,241,235,0.16)"
        strokeWidth="1.2"
      />
      <path
        d="M13.5 11.2C10.9 11.2 9 13.1 9 16C9 18.9 10.9 20.8 13.5 20.8"
        stroke="#EDF1EB"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M18 12.5L15.2 16L18 19.5"
        stroke="#91B8B5"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 12.5L23.3 16L20.5 19.5"
        stroke="#91B8B5"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
