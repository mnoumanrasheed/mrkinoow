import { useId } from 'react';

/** Concierge emblem: an engraved service bell with a kinnow leaf, on a gold medallion. */
export default function ConciergeMark({ size = 44, className }) {
  const id = useId();
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#fff3d0" />
          <stop offset="0.45" stopColor="#e5ba6c" />
          <stop offset="0.7" stopColor="#f7dca2" />
          <stop offset="1" stopColor="#a97828" />
        </linearGradient>
        <radialGradient id={`${id}-night`} cx="0.5" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#1d4630" />
          <stop offset="1" stopColor="#05130c" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill={`url(#${id}-gold)`} />
      <circle cx="32" cy="32" r="28" fill={`url(#${id}-night)`} />
      <circle cx="32" cy="32" r="24.5" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="0.6" opacity="0.55" />
      <path d="M17 41c0-9 6.7-16 15-16s15 7 15 16Z" fill={`url(#${id}-gold)`} />
      <rect x="14" y="42.5" width="36" height="3.6" rx="1.8" fill={`url(#${id}-gold)`} />
      <rect x="30.6" y="20.5" width="2.8" height="5" rx="1" fill={`url(#${id}-gold)`} />
      <path d="M32.5 20.6c.4-5 4.6-8 10.3-7.4-1 5.3-5 8-10.3 7.4Z" fill="#f29a2e" />
      <path d="M22 37.5c1.2-4.4 4.4-7.4 8.4-8.2" fill="none" stroke="#fffaf0" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}
