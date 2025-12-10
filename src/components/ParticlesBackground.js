// src/components/ParticlesBackground.js
import React from 'react';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';

function ParticlesBackground() {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,            // behind main content
        pointerEvents: 'none' // don’t block scroll/clicks
      }}
    >
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: {
            enable: false,     // IMPORTANT: we manage size with the wrapper div
          },
          background: {
            color: { value: '#1e1e1e' }, // or 'transparent' if you prefer
          },
          particles: {
            number: {
              value: 80,
              density: { enable: true, area: 800 },
            },
            color: {
              value: '#fca311',
            },
            shape: {
              type: 'circle',
            },
            opacity: {
              value: 0.6,
              random: true,
            },
            size: {
              value: { min: 1, max: 3 },
              random: true,
            },
            links: {
              enable: true,
              distance: 120,
              color: '#fca311',
              opacity: 0.3,
              width: 1,
            },
            move: {
              enable: true,
              speed: 1,
              direction: 'none',
              outModes: 'bounce',
              parallax: {
                enable: true,
                force: 50,
                smooth: 10,
              },
            },
          },
          interactivity: {
            events: {
              onHover: {
                enable: true,
                mode: 'repulse',
              },
              resize: true,
            },
            modes: {
              repulse: {
                distance: 100,
                duration: 0.4,
              },
            },
          },
          detectRetina: true,
        }}
      />
    </div>
  );
}

export default ParticlesBackground;



