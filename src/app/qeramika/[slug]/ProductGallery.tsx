'use client';

// src/app/qeramika/[slug]/ProductGallery.tsx
import { useEffect, useState } from 'react';

export default function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const count = images.length;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % count);
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + count) % count);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, count]);

  if (count === 0) return null;

  return (
    <div className="pg">
      <style>{`
        .pg-main {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          background: #f4f4f4;
          cursor: zoom-in;
          border: 0;
          padding: 0;
          display: block;
        }
        .pg-main img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .pg-thumbs {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 12px;
        }
        .pg-thumb {
          width: 84px;
          height: 84px;
          padding: 0;
          border: 2px solid transparent;
          background: #f4f4f4;
          cursor: pointer;
          overflow: hidden;
          opacity: 0.7;
          transition: opacity 0.2s, border-color 0.2s;
        }
        .pg-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .pg-thumb:hover { opacity: 1; }
        .pg-thumb[aria-current="true"] {
          opacity: 1;
          border-color: #C9A96E;
        }
        .pg-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(0, 0, 0, 0.92);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }
        .pg-overlay img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        .pg-btn {
          position: absolute;
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
          border: 0;
          width: 44px;
          height: 44px;
          font-size: 24px;
          line-height: 1;
          cursor: pointer;
        }
        .pg-btn:hover { background: rgba(255, 255, 255, 0.25); }
        .pg-close { top: 20px; right: 20px; }
        .pg-prev { left: 20px; top: 50%; transform: translateY(-50%); }
        .pg-next { right: 20px; top: 50%; transform: translateY(-50%); }
        @media (max-width: 767px) {
          .pg-thumb { width: 64px; height: 64px; }
        }
      `}</style>

      <button
        type="button"
        className="pg-main"
        onClick={() => setOpen(true)}
        aria-label={`Hap foton e madhe: ${name}`}
      >
        <img src={images[active]} alt={`${name} - foto ${active + 1}`} />
      </button>

      {count > 1 && (
        <div className="pg-thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className="pg-thumb"
              aria-current={i === active}
              aria-label={`Foto ${i + 1} nga ${count}`}
              onClick={() => setActive(i)}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}

      {open && (
        <div
          className="pg-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <img
            src={images[active]}
            alt={`${name} - foto ${active + 1}`}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className="pg-btn pg-close"
            aria-label="Mbyll"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
          {count > 1 && (
            <>
              <button
                type="button"
                className="pg-btn pg-prev"
                aria-label="Para"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((i) => (i - 1 + count) % count);
                }}
              >
                ‹
              </button>
              <button
                type="button"
                className="pg-btn pg-next"
                aria-label="Pas"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((i) => (i + 1) % count);
                }}
              >
                ›
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
