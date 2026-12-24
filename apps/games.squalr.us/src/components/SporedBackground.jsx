// The green hill with mushrooms along the bottom of the Spored section, after the banner on the
// app's neighborhood pages. The mushroom is Spored's own logo silhouette (blockwise/packages/ui).
const MUSHROOMS = [
  { x: '4%', size: 84, bottom: 14, cap: '#e8542a' },
  { x: '13%', size: 52, bottom: 10, cap: '#8b5fbf' },
  { x: '84%', size: 56, bottom: 10, cap: '#f2a93b' },
  { x: '91%', size: 92, bottom: 14, cap: '#e8542a' },
];

export default function SporedBackground() {
  return (
    <div className="spored-bg" aria-hidden="true">
      <svg width="100%" height="100%" viewBox="0 0 1200 200" preserveAspectRatio="none">
        <path d="M0 90 Q220 10 460 70 Q700 130 1000 50 Q1120 20 1200 60 L1200 200 L0 200 Z" fill="#c3dab6" />
      </svg>
      {MUSHROOMS.map(({ x, size, bottom, cap }) => (
        <svg key={x} className="spored-mushroom" style={{ left: x, bottom }} width={size} height={size} viewBox="0 0 100 100">
          <rect x="40" y="52" width="20" height="34" rx="10" fill="#fbf2e4" />
          <path d="M14 54 Q14 16 50 16 Q86 16 86 54 Z" fill={cap} />
          <circle cx="34" cy="35" r="6" fill="#fbf2e4" />
          <circle cx="55" cy="25" r="4.5" fill="#fbf2e4" />
          <circle cx="65" cy="40" r="5.5" fill="#fbf2e4" />
        </svg>
      ))}
    </div>
  );
}
