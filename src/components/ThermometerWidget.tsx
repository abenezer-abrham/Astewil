export function ThermometerWidget({ tempC }: { tempC: number }) {
  const ratio = Math.max(0.12, Math.min(0.92, tempC / 38));
  const tubeTop = 10;
  const tubeHeight = 112;
  const fillHeight = Math.round(ratio * tubeHeight);
  const fillY = tubeTop + tubeHeight - fillHeight;
  const color =
    tempC <= 14 ? '#2B7BB9' : tempC <= 20 ? '#1F4E3D' : tempC <= 30 ? '#D9822B' : '#B84233';

  return (
    <svg width="26" height="148" viewBox="0 0 26 154" aria-hidden="true">
      <rect
        x="7"
        y="6"
        width="12"
        height="122"
        rx="6"
        fill="#E9E3D5"
        stroke="#232624"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <rect
        x="9.5"
        y={fillY}
        width="7"
        height={fillHeight + 10}
        rx="3.5"
        fill={color}
        style={{ transition: 'y 0.45s ease, height 0.45s ease, fill 0.35s ease' }}
      />
      <circle
        cx="13"
        cy="136"
        r="10.5"
        fill={color}
        stroke="#232624"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        style={{ transition: 'fill 0.35s ease' }}
      />
      <circle cx="10" cy="133" r="2.8" fill="#FFFDF8" fillOpacity="0.45" />
    </svg>
  );
}
