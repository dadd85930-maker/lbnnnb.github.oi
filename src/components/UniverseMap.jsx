import React, { useEffect, useMemo, useRef, useState } from 'react';
import LobedInstrument, { getInstrumentPoint } from './LobedInstrument.jsx';
import NodeButton from './NodeButton.jsx';

function toPercent(point) {
  return {
    x: 50 + (point.x / 116) * 100,
    y: 50 + (point.y / 116) * 100,
  };
}

export default function UniverseMap({ nodes, hoveredId, transition, onHover, onOpen }) {
  const [phase, setPhase] = useState(0);
  const lastFrame = useRef(null);
  const activeNode = nodes.find((node) => node.id === hoveredId);
  const phaseSpeed = transition ? 5200 : 36000;
  const isLocked = Boolean(hoveredId && !transition);

  useEffect(() => {
    let frameId;

    function tick(time) {
      if (lastFrame.current === null) {
        lastFrame.current = time;
      }

      const delta = time - lastFrame.current;
      lastFrame.current = time;

      if (!isLocked) {
        setPhase((value) => (value + delta / phaseSpeed) % 1);
      }

      frameId = requestAnimationFrame(tick);
    }

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [isLocked, phaseSpeed]);

  const nodeLayout = useMemo(
    () =>
      nodes.map((node) => {
        const ringPoint = getInstrumentPoint(node.orbit.angle, phase, 2.2);
        const target = getInstrumentPoint(node.orbit.angle, phase, 11);
        const opposite = getInstrumentPoint(node.orbit.angle + 180, phase, 2.2);
        const percent = toPercent(target);
        const spokeAngle = Math.atan2(target.y, target.x) * (180 / Math.PI);
        const side = target.x >= 0 ? 'right' : 'left';

        return {
          node,
          opposite,
          ringPoint,
          target,
          position: percent,
          side,
          spokeAngle,
        };
      }),
    [nodes, phase]
  );

  return (
    <section className="universe-map" aria-label="AI portfolio universe navigation">
      <div
        className={[
          'orbital-system',
          hoveredId ? 'is-energized' : '',
          transition ? 'is-jumping' : '',
        ].join(' ')}
      >
        <LobedInstrument phase={phase} />
        <div className="ring ring-inner" />
        <div className="ellipse ellipse-a" />
        <div className="ellipse ellipse-b" />
        <div className="axis axis-a" />
        <div className="axis axis-b" />
        <div className="coordinate-spokes" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="radar-sweep" />
        <div className="center-star">
          <span />
        </div>
        <div className="data-chip chip-a">VECTOR 12</div>
        <div className="data-chip chip-b">INIT 09</div>
      </div>

      <div
        className={[
          'navigation-orbits',
          hoveredId ? 'is-energized' : '',
          transition ? 'is-jumping' : '',
        ].join(' ')}
      >
        <svg className="constellation-lines" viewBox="-58 -58 116 116">
          {nodeLayout.map(({ node, opposite, ringPoint, target }, index) => {
            return (
              <g
                key={node.id}
                className={hoveredId === node.id ? 'is-active' : ''}
                style={{ '--pulse-delay': `${index * -0.7}s` }}
              >
                <line className="diameter-link" x1={opposite.x} y1={opposite.y} x2={target.x} y2={target.y} />
                <line className="center-link" x1="0" y1="0" x2={target.x} y2={target.y} />
                <line
                  className="port-extension"
                  x1={ringPoint.x}
                  y1={ringPoint.y}
                  x2={target.x}
                  y2={target.y}
                />
              </g>
            );
          })}
        </svg>

        <div className="node-orbit-layer">
          {nodeLayout.map(({ node, position, side, spokeAngle }) => (
            <NodeButton
              key={node.id}
              node={node}
              position={position}
              side={side}
              spokeAngle={spokeAngle}
              isActive={hoveredId === node.id}
              onHover={onHover}
              onOpen={onOpen}
            />
          ))}
        </div>
      </div>

      <aside className={`map-readout ${activeNode ? 'is-visible' : ''}`}>
        <span>{activeNode?.eyebrow ?? 'System'}</span>
        <strong>{activeNode?.title ?? 'XIAOHUA AI'}</strong>
        <p>{activeNode?.summary ?? 'Select a navigation node to open a deeper portfolio layer.'}</p>
      </aside>
    </section>
  );
}
