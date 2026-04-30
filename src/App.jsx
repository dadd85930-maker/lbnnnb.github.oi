import React, { useMemo, useState } from 'react';
import { navNodes } from './data.js';
import UniverseMap from './components/UniverseMap.jsx';
import DetailPage from './components/DetailPage.jsx';
import SoundButton from './components/SoundButton.jsx';

const TRANSITION_MS = 900;

export default function App() {
  const [activeId, setActiveId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [transition, setTransition] = useState(null);
  const [muted, setMuted] = useState(true);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  const activeNode = useMemo(
    () => navNodes.find((node) => node.id === activeId),
    [activeId]
  );

  function updatePointer(event) {
    setPointer({
      x: (event.clientX / window.innerWidth) * 100,
      y: (event.clientY / window.innerHeight) * 100,
    });
  }

  function openNode(id) {
    if (transition) return;
    setHoveredId(id);
    setTransition({ type: 'enter', id });
    window.setTimeout(() => {
      setActiveId(id);
      setTransition(null);
      setHoveredId(null);
    }, TRANSITION_MS);
  }

  function goHome() {
    if (transition || !activeId) {
      setActiveId(null);
      return;
    }
    setTransition({ type: 'exit', id: activeId });
    window.setTimeout(() => {
      setActiveId(null);
      setTransition(null);
    }, TRANSITION_MS);
  }

  const activeTransitionId = transition?.id ?? hoveredId;

  return (
    <main
      className={[
        'app-shell',
        activeId ? 'is-detail' : 'is-map',
        transition ? `is-${transition.type}` : '',
      ].join(' ')}
      onMouseMove={updatePointer}
      style={{ '--mx': `${pointer.x}%`, '--my': `${pointer.y}%` }}
    >
      <div className="cosmos-bg" aria-hidden="true">
        <div className="nebula nebula-a" />
        <div className="nebula nebula-b" />
        <div className="nebula nebula-c" />
        <div className="star-field" />
        <div className="scan-lines" />
      </div>

      <header className="topbar">
        <button className="brand" type="button" onClick={goHome} aria-label="Return home">
          <span>XIAOHUA AI</span>
          <small>Portfolio 3D</small>
        </button>
        <button className="home-button" type="button" onClick={goHome}>
          {activeId ? 'BACK' : 'HOME'}
        </button>
      </header>

      {!activeId && (
        <UniverseMap
          nodes={navNodes}
          hoveredId={activeTransitionId}
          transition={transition}
          onHover={setHoveredId}
          onOpen={openNode}
        />
      )}

      {activeNode && <DetailPage node={activeNode} onBack={goHome} />}

      <SoundButton muted={muted} onToggle={() => setMuted((value) => !value)} />

      {transition && <div className="jump-flash" aria-hidden="true" />}
    </main>
  );
}
