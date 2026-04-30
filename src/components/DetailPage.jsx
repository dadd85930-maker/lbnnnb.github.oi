import React from 'react';
import { beliefLines, galleryItems, projectCards } from '../data.js';

function UniverseDossier() {
  return (
    <div className="dossier-grid">
      <article>
        <span>01 / Creative Orbit</span>
        <p>
          This portfolio is organized like a navigable universe: visual experiments,
          product prototypes, research notes, and AI-driven stories all orbit the same center.
        </p>
      </article>
      <article>
        <span>02 / Navigation Logic</span>
        <p>
          Each node opens a different layer of work, from image and video studies to
          practical AI systems designed for real people and real workflows.
        </p>
      </article>
      <article>
        <span>03 / Signal</span>
        <p>
          The goal is not to show every file. It is to reveal a way of thinking:
          curious, cinematic, structured, and ready to keep evolving.
        </p>
      </article>
    </div>
  );
}

function ArchiveGrid() {
  return (
    <div className="project-grid">
      {projectCards.map((project) => (
        <article className="project-card" key={project.name}>
          <span>{project.year}</span>
          <h3>{project.name}</h3>
          <p>{project.type}</p>
          <button type="button">OPEN FILE</button>
        </article>
      ))}
    </div>
  );
}

function BeliefWall() {
  return (
    <div className="belief-wall">
      {beliefLines.map((line, index) => (
        <p key={line}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          {line}
        </p>
      ))}
    </div>
  );
}

function CrewPanel() {
  return (
    <div className="crew-panel">
      <div className="avatar-frame">
        <div />
      </div>
      <div>
        <h2>Hi, I am Xiaohua.</h2>
        <p>
          I make AI images, videos, interfaces, and small systems that help ideas
          become visible. I like tools that feel alive, workflows that stay human,
          and portfolios that invite people to wander a little.
        </p>
        <div className="crew-tags">
          <span>AI Creative</span>
          <span>Visual Direction</span>
          <span>Prototype Builder</span>
        </div>
      </div>
    </div>
  );
}

function GalleryGrid() {
  return (
    <div className="gallery-grid">
      {galleryItems.map((item, index) => (
        <article className={`gallery-card tone-${item.tone}`} key={item.title}>
          <div className="media-placeholder">
            <span>{index % 2 === 0 ? 'IMG' : 'VID'}</span>
          </div>
          <h3>{item.title}</h3>
          <p>{item.label}</p>
        </article>
      ))}
    </div>
  );
}

function SoonPanel() {
  return (
    <div className="soon-panel">
      <div className="lock-mark">+</div>
      <h2>MODULE LOCKED</h2>
      <p>
        This dock is reserved for upcoming experiments: interactive video, model
        notes, downloadable assets, and a contact channel.
      </p>
      <div className="loading-bar">
        <span />
      </div>
    </div>
  );
}

export default function DetailPage({ node, onBack }) {
  const renderContent = {
    dossier: <UniverseDossier />,
    archive: <ArchiveGrid />,
    belief: <BeliefWall />,
    crew: <CrewPanel />,
    gallery: <GalleryGrid />,
    soon: <SoonPanel />,
  }[node.kind];

  return (
    <section className="detail-page">
      <div className="detail-orbit" aria-hidden="true" />
      <div className="detail-header">
        <span>{node.eyebrow}</span>
        <h1>{node.title}</h1>
        <p>{node.summary}</p>
      </div>
      <div className="detail-content">{renderContent}</div>
      <button className="return-node" type="button" onClick={onBack}>
        RETURN TO MAP
      </button>
    </section>
  );
}
