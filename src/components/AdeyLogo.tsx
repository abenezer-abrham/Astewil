export function AdeyLogo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="23" fill="#1F4E3D" />
      <circle cx="24" cy="24" r="19" stroke="#D9A426" strokeWidth="1.2" strokeOpacity="0.45" />
      {/* 8 balanced Adey Abeba daisy petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <ellipse
          key={angle}
          cx="24"
          cy="12.5"
          rx="3.3"
          ry="6.6"
          fill="#EBC04C"
          transform={`rotate(${angle} 24 24)`}
        />
      ))}
      <circle cx="24" cy="24" r="5.5" fill="#B84233" />
      <circle cx="24" cy="24" r="2.7" fill="#F7F3EA" />
    </svg>
  );
}
