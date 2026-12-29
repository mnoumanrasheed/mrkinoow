'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

const MARGIN = 6;
const THRESHOLD = 7;
const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

/**
 * Makes a fixed-position floating button draggable (mouse, touch, pen).
 * The offset is kept relative to its CSS position, clamped to the viewport and remembered between visits.
 * A real tap still clicks; a drag never does.
 */
export default function useDraggable(storageKey) {
  const ref = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const offsetRef = useRef(offset);
  offsetRef.current = offset;

  const fit = useCallback((next) => {
    const el = ref.current;
    if (!el) return next;
    const rect = el.getBoundingClientRect();
    const cur = offsetRef.current;
    const left = rect.left - cur.x, right = rect.right - cur.x, top = rect.top - cur.y, bottom = rect.bottom - cur.y;
    return {
      x: clamp(next.x, MARGIN - left, window.innerWidth - MARGIN - right),
      y: clamp(next.y, MARGIN - top, window.innerHeight - MARGIN - bottom),
    };
  }, []);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey) || 'null');
      if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
        offsetRef.current = saved;
        setOffset(fit(saved));
      }
    } catch { /* storage unavailable */ }
    const onResize = () => setOffset(current => { offsetRef.current = current; return fit(current); });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [storageKey, fit]);

  const onPointerDown = event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    drag.current = { id: event.pointerId, sx: event.clientX, sy: event.clientY, base: offsetRef.current };
    moved.current = false;
  };
  const onPointerMove = event => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.sx, dy = event.clientY - d.sy;
    if (!moved.current && Math.hypot(dx, dy) < THRESHOLD) return;
    if (!moved.current) { moved.current = true; setDragging(true); try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* ignore */ } }
    setOffset(fit({ x: d.base.x + dx, y: d.base.y + dy }));
  };
  const end = event => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (moved.current) {
      setDragging(false);
      try { window.localStorage.setItem(storageKey, JSON.stringify(offsetRef.current)); } catch { /* ignore */ }
      window.setTimeout(() => { moved.current = false; }, 0);
    }
  };
  const onClickCapture = event => {
    if (moved.current) { event.preventDefault(); event.stopPropagation(); }
  };

  return {
    ref,
    dragging,
    shifted: offset.x !== 0 || offset.y !== 0,
    bind: {
      ref,
      onPointerDown,
      onPointerMove,
      onPointerUp: end,
      onPointerCancel: end,
      onClickCapture,
      onDragStart: event => event.preventDefault(),
      style: { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`, touchAction: 'none' },
    },
  };
}
