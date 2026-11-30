'use client';

import { memo, useMemo } from 'react';

export interface LogoDriftItem {
  image: string;
  title?: string;
  href?: string;
}

interface LogoDriftProps {
  items: LogoDriftItem[];
  columns?: number;
  speed?: number;
  className?: string;
}

function splitColumns(items: LogoDriftItem[], columns: number) {
  const cols: LogoDriftItem[][] = Array.from({ length: columns }, () => []);
  items.forEach((item, i) => cols[i % columns].push(item));
  return cols.map((col) => (col.length ? col : items.slice(0, 1)));
}

const Column = memo(function Column({
  items,
  duration,
  reverse,
}: {
  items: LogoDriftItem[];
  duration: number;
  reverse?: boolean;
}) {
  const loop = useMemo(() => [...items, ...items], [items]);

  return (
    <div className="relative min-w-0 flex-1 overflow-hidden">
      <div
        className={reverse ? 'logo-drift-track logo-drift-track--down' : 'logo-drift-track logo-drift-track--up'}
        style={{ animationDuration: `${duration}s` }}
      >
        {loop.map((item, index) => {
          const inner = (
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]">
              <img
                src={item.image}
                alt={item.title ?? ''}
                draggable={false}
                loading="lazy"
                className="absolute inset-0 m-auto h-[70%] w-[78%] object-contain"
                style={{ mixBlendMode: 'lighten' }}
              />
              {item.title ? (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-3 pb-3 pt-10">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                </div>
              ) : null}
            </div>
          );

          if (item.href) {
            return (
              <a
                key={`${item.href}-${index}`}
                href={item.href}
                className="mb-4 block"
              >
                {inner}
              </a>
            );
          }

          return (
            <div key={`${item.image}-${index}`} className="mb-4">
              {inner}
            </div>
          );
        })}
      </div>
    </div>
  );
});

function LogoDrift({
  items,
  columns = 4,
  speed = 28,
  className = '',
}: LogoDriftProps) {
  const cols = useMemo(() => splitColumns(items, columns), [items, columns]);

  if (!items.length) {
    return (
      <div className="flex h-[560px] items-center justify-center text-white/50">
        No logos yet
      </div>
    );
  }

  return (
    <div
      className={`logo-drift-root relative w-full overflow-hidden rounded-2xl border border-white/10 bg-black ${className}`}
      style={{ height: 'min(72vh, 820px)', minHeight: 560 }}
      aria-label="Logo projects scrolling gallery"
    >
      <div className="logo-drift-fade logo-drift-fade--top" />
      <div className="logo-drift-fade logo-drift-fade--bottom" />

      <div className="flex h-full gap-4 p-4">
        {cols.map((col, i) => (
          <Column
            key={i}
            items={col}
            duration={speed + i * 4}
            reverse={i % 2 === 1}
          />
        ))}
      </div>
    </div>
  );
}

export default memo(LogoDrift);
