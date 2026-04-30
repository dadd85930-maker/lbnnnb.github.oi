import React from 'react';

export default function NodeButton({ node, position, side, spokeAngle, isActive, onHover, onOpen }) {
  return (
    <button
      className={`node-button is-${side} ${isActive ? 'is-active' : ''}`}
      type="button"
      style={{
        '--x': `${position.x}%`,
        '--y': `${position.y}%`,
        '--spoke-angle': `${spokeAngle + 180}deg`,
      }}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(node.id)}
      onBlur={() => onHover(null)}
      onClick={() => onOpen(node.id)}
    >
      <span className="node-stabilizer">
        <span className="node-body">
          <span className="node-dot">+</span>
          <span className="node-copy">
            <small>{node.eyebrow}</small>
            <strong>{node.title}</strong>
          </span>
        </span>
      </span>
    </button>
  );
}
