import React from 'react';

const TICK_COUNT = 156;
const PATH_POINTS = 300;
const TRAIL_COUNT = 176;

export function getInstrumentPoint(degrees, phase = 0, radiusOffset = 0) {
  const angle = (degrees * Math.PI) / 180;
  const cycle = phase * Math.PI * 2;
  const radius = 37.2 + radiusOffset;
  const spin = cycle - 0.18;
  const rawX = Math.cos(angle) * radius;
  const rawY = Math.sin(angle) * radius;
  const x = rawX * Math.cos(spin) - rawY * Math.sin(spin);
  const y = rawX * Math.sin(spin) + rawY * Math.cos(spin);

  return { x, y, angle, radius };
}

function tickAt(index, phase) {
  const degrees = (index / TICK_COUNT) * 360;
  const inner = getInstrumentPoint(degrees, phase, -1.15);
  const outer = getInstrumentPoint(degrees, phase, 1.6);

  return {
    x1: inner.x,
    y1: inner.y,
    x2: outer.x,
    y2: outer.y,
  };
}

function makePath(phase, radiusOffset = 0, scale = 1) {
  const points = Array.from({ length: PATH_POINTS }, (_, index) =>
    getInstrumentPoint((index / PATH_POINTS) * 360, phase + radiusOffset * 0.003, radiusOffset)
  );
  const commands = points.map((point, index) => {
    const x = point.x * scale;
    const y = point.y * scale;
    return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
  });

  return `${commands.join(' ')} Z`;
}

function trailPoint(index, phase) {
  const progress = index / TRAIL_COUNT;
  const angle = phase * Math.PI * 2 * 1.15 + progress * Math.PI * 2 - 0.68;
  const orbitSpin = phase * Math.PI * 2 * 0.55 + 0.62;
  const rawX = Math.cos(angle) * 42;
  const rawY = Math.sin(angle) * 8.4;
  const x = rawX * Math.cos(orbitSpin) - rawY * Math.sin(orbitSpin);
  const y = rawX * Math.sin(orbitSpin) + rawY * Math.cos(orbitSpin);
  const dx = Math.cos(angle) * Math.cos(orbitSpin) - Math.sin(angle) * Math.sin(orbitSpin) * 0.2;
  const dy = Math.cos(angle) * Math.sin(orbitSpin) + Math.sin(angle) * Math.cos(orbitSpin) * 0.2;
  const length = 1.1 + progress * 1.2;

  const highlightCenter = (phase * 1.15) % 1;
  const distance = Math.abs(((progress - highlightCenter + 1.5) % 1) - 0.5);
  const highlight = Math.max(0, 1 - distance / 0.14);

  return {
    x1: x - dx * length,
    y1: y - dy * length,
    x2: x + dx * length,
    y2: y + dy * length,
    opacity: 0.12 + highlight * 0.82,
  };
}

export default function LobedInstrument({ phase = 0 }) {
  const ticks = Array.from({ length: TICK_COUNT }, (_, index) => tickAt(index, phase));
  const trail = Array.from({ length: TRAIL_COUNT }, (_, index) => trailPoint(index, phase));

  return (
    <svg className="lobed-instrument" viewBox="-58 -58 116 116" aria-hidden="true">
      <path className="lobe-path lobe-path-back" d={makePath(phase + 0.08, 2.5, 1)} />
      <path className="lobe-path lobe-path-mid" d={makePath(phase + 0.2, -8.5, 1)} />
      <g className="lobe-ticks">
        {ticks.map((tick, index) => (
          <line
            key={index}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
          />
        ))}
      </g>
      <g className="particle-trail">
        {trail.map((particle, index) => (
          <line
            key={index}
            x1={particle.x1}
            y1={particle.y1}
            x2={particle.x2}
            y2={particle.y2}
            style={{ opacity: particle.opacity }}
          />
        ))}
      </g>
    </svg>
  );
}
