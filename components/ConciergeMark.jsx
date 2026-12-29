/** Concierge emblem: the Mr. Kinoow logo mark, shown on a cream disc so the orange stays crisp on the dark theme. */
export default function ConciergeMark({ size = 44, className }) {
  return (
    <img
      className={className}
      src="/images/brand/mr-kinoow-mark.webp"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      decoding="async"
      style={{ width: size, height: size, borderRadius: '50%', background: '#fdfbf2', objectFit: 'contain', padding: Math.round(size * 0.04) }}
    />
  );
}
