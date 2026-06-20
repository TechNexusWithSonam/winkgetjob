"use client";

import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  Children,
  isValidElement,
  cloneElement,
  type ReactElement,
  type ReactNode,
} from "react";

interface AutoScrollCarouselProps {
  children: ReactNode;
  wrapperClassName?: string;
  trackClassName?: string;
  fadeClassName?: string;
  scrollAriaLabel?: string;
  /** Horizontal speed in pixels per second */
  speed?: number;
}

function duplicateChildren(children: ReactNode, setId: string) {
  return Children.map(children, (child, index) => {
    if (!isValidElement(child)) return child;
    const baseKey = child.key ?? index;
    return cloneElement(child as ReactElement, { key: `${setId}-${String(baseKey)}` });
  });
}

function buildRepeatedSet(children: ReactNode, repeatCount: number, setId: string) {
  const parts: ReactNode[] = [];
  for (let i = 0; i < repeatCount; i++) {
    const batch = duplicateChildren(children, `${setId}-${i}`);
    if (Array.isArray(batch)) parts.push(...batch);
    else if (batch) parts.push(batch);
  }
  return parts;
}

export default function AutoScrollCarousel({
  children,
  wrapperClassName = "relative overflow-hidden",
  trackClassName = "flex gap-3 sm:gap-4",
  fadeClassName = "pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-gray-50 to-transparent sm:hidden",
  scrollAriaLabel = "carousel",
  speed = 42,
}: AutoScrollCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const halfRef = useRef<HTMLDivElement>(null);
  const [repeatCount, setRepeatCount] = useState(1);
  const [duration, setDuration] = useState(24);
  const [paused, setPaused] = useState(false);

  const items = Children.toArray(children);
  const hasItems = items.length > 0;

  const firstHalf = useMemo(
    () => buildRepeatedSet(children, repeatCount, "a"),
    [children, repeatCount],
  );
  const secondHalf = useMemo(
    () => buildRepeatedSet(children, repeatCount, "b"),
    [children, repeatCount],
  );

  useEffect(() => {
    setRepeatCount(1);
  }, [children]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const half = halfRef.current;
    if (!viewport || !half || !hasItems) return;

    const measure = () => {
      const viewportWidth = viewport.clientWidth;
      const halfWidth = half.offsetWidth;

      if (halfWidth > 0 && halfWidth < viewportWidth && repeatCount < 24) {
        setRepeatCount((count) => count + 1);
        return;
      }

      if (halfWidth > 0) {
        setDuration(Math.max(halfWidth / speed, 10));
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(half);
    return () => ro.disconnect();
  }, [children, hasItems, repeatCount, speed]);

  if (!hasItems) return null;

  return (
    <div
      className={wrapperClassName}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div ref={viewportRef} className="overflow-hidden" aria-label={scrollAriaLabel}>
        <div
          className="flex w-max animate-carousel-scroll"
          style={{
            ["--carousel-duration" as string]: `${duration}s`,
            animationPlayState: paused ? "paused" : "running",
          }}
        >
          <div ref={halfRef} className={`${trackClassName} shrink-0`}>
            {firstHalf}
          </div>
          <div className={`${trackClassName} shrink-0`} aria-hidden>
            {secondHalf}
          </div>
        </div>
      </div>
      <div className={fadeClassName} aria-hidden />
    </div>
  );
}
