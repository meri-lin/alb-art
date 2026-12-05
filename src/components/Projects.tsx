'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const projects = [
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-4.jpeg',
    title: 'Projekt Banjo',
    material: 'Statuario Bianco',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-8.jpeg',
    title: 'Projekt Kuzhinë',
    material: 'Calacatta Oro',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-14.jpeg',
    title: 'Veshje Murale',
    material: 'Nero Marquinia',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Malat-Material-2-scaled.jpg',
    title: 'Sipërfaqe Banak',
    material: 'Emperador',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-17.jpeg',
    title: 'Ambient Luksoze',
    material: 'Onice Crema',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-10.jpeg',
    title: 'Dysheme Premium',
    material: 'Travertino Silver',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Illyrian-Grey-Material.jpeg',
    title: 'Fasadë Externe',
    material: 'Ilyrian Grey',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-1.jpeg',
    title: 'Projekt Rezidencial',
    material: 'Pure White',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-2.jpeg',
    title: 'Tavolinë Luksoze',
    material: 'Calacatta Venato',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-15.jpeg',
    title: 'Shkallë Mermeri',
    material: 'Picasso Gold',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Banak-i-punuar-me-Materialet-Emperador-dhe-Onyx-1-scaled.jpg',
    title: 'Banak Kuzhinë',
    material: 'Emperador & Onyx',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-12.jpeg',
    title: 'Ambient Modern',
    material: 'Cement Grey',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-19.jpeg',
    title: 'Projekt Dysheme',
    material: 'Picasso Gold',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-13.jpeg',
    title: 'Veshje Muri',
    material: 'Statuario Venato',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-11.jpeg',
    title: 'Projekt Zyre',
    material: 'Solid White',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-6.jpeg',
    title: 'Ambient Banjo',
    material: 'Onice Perla',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-3.jpeg',
    title: 'Projekt Hotel',
    material: 'Super White',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-7.jpeg',
    title: 'Sipërfaqe Premium',
    material: 'Crystal White',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-9.jpeg',
    title: 'Projekt Privat',
    material: 'Grey Shadow',
  },
  {
    image:
      'https://art-tradite.com/wp-content/uploads/2025/01/Art-Tradite-5.jpeg',
    title: 'Ambient Luksoze',
    material: 'Panda White',
  },
];

const SHOW_INITIAL = 8;

type Project = (typeof projects)[number];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = showAll ? projects : projects.slice(0, SHOW_INITIAL);

  // Mbyll pop-up me Esc dhe blloko scroll-in e faqes kur pop-up është hapur
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section style={{ padding: '96px 24px', backgroundColor: '#F5F2ED' }}>
      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        .project-img {
          position: relative;
          height: 280px;
          overflow: hidden;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(0, 0, 0, 0.88);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }
        .modal-content {
          position: relative;
          width: 100%;
          max-width: 1100px;
          max-height: 92vh;
          background: #F5F2ED;
          overflow: auto;
        }
        .modal-img {
          display: block;
          width: 100%;
          max-height: 76vh;
          object-fit: contain;
          background: #111;
        }
        .modal-info {
          padding: 16px 24px 20px;
        }
        .modal-close {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: none;
          background: rgba(0, 0, 0, 0.7);
          color: #fff;
          font-size: 22px;
          line-height: 1;
          cursor: pointer;
          z-index: 2;
          transition: background 0.2s;
        }
        .modal-close:hover {
          background: #C9A96E;
        }

        @media (max-width: 767px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
          .project-img {
            height: 180px;
          }
          .projects-section {
            padding: 60px 16px !important;
          }
          .projects-h2 {
            font-size: 32px !important;
          }
          .modal-overlay {
            padding: 12px;
          }
        }
      `}</style>

      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <p
            style={{
              color: '#C9A96E',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              fontSize: '12px',
              marginBottom: '16px',
            }}
          >
            Punimet Tona
          </p>
          <h2
            className="projects-h2"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '48px',
              color: '#1C1C1C',
              fontWeight: 400,
            }}
          >
            Projektet e Realizuara
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="projects-grid">
          {visible.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              style={{ cursor: 'pointer', overflow: 'hidden' }}
              className="group"
              onClick={() => setSelected(project)}
            >
              <div className="project-img">
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.7s ease',
                    display: 'block',
                  }}
                  className="group-hover:scale-110"
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(28,28,28,0)',
                    transition: 'background 0.5s',
                  }}
                  className="group-hover:bg-black/40"
                />
              </div>
              <div style={{ padding: '12px 4px' }}>
                <h3
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '18px',
                    color: '#1C1C1C',
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    color: '#C9A96E',
                    fontSize: '11px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    marginTop: '4px',
                  }}
                >
                  {project.material}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Show More */}
        {!showAll && (
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <button
              onClick={() => setShowAll(true)}
              style={{
                border: '1px solid #1C1C1C',
                background: 'transparent',
                color: '#1C1C1C',
                padding: '16px 48px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
            >
              Shiko të Gjitha ({projects.length})
            </button>
          </div>
        )}
      </div>

      {/* Pop-up (modal) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="modal-content"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                aria-label="Mbyll"
                onClick={() => setSelected(null)}
              >
                ✕
              </button>
              <img
                className="modal-img"
                src={selected.image}
                alt={selected.title}
              />
              <div className="modal-info">
                <h3
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '26px',
                    color: '#1C1C1C',
                    fontWeight: 400,
                  }}
                >
                  {selected.title}
                </h3>
                <p
                  style={{
                    color: '#C9A96E',
                    fontSize: '12px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    marginTop: '4px',
                  }}
                >
                  {selected.material}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
