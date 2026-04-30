import React from 'react';

export default function SoundButton({ muted, onToggle }) {
  return (
    <button
      className={`sound-button ${muted ? 'is-muted' : 'is-live'}`}
      type="button"
      onClick={onToggle}
      aria-label={muted ? 'Sound muted' : 'Sound active'}
    >
      <span className="speaker">
        <span />
      </span>
      <i>{muted ? 'MUTED' : 'SIGNAL'}</i>
    </button>
  );
}
