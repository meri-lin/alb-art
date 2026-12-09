// src/app/qeramika/[slug]/page.tsx

import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  products,
  getProductBySlug,
  DEFAULT_SIZE,
  DEFAULT_THICKNESSES,
  DEFAULT_FINISHES,
} from '@/app/data/products';
import ProductGallery from './ProductGallery';

// Gjeneron statikisht një faqe për secilin produkt (/qeramika/statuario-bianco, etj.)
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | Alb-Art Marbles`,
    description: `${product.name} - ${product.collection}. Pllaka qeramike nga Alb-Art Marbles.`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const size = product.size ?? DEFAULT_SIZE;
  const thicknesses = product.thicknesses ?? DEFAULT_THICKNESSES;
  const finishes = product.finishes ?? DEFAULT_FINISHES;
  const bookmatchImages = product.bookmatchImages ?? [];

  // Foto kryesore + të gjitha fotot e detajit, sa të ketë produkti (1, 2, 4...)
  const galleryImages = [product.image, ...(product.detailImages ?? [])];

  return (
    <main className="bg-[#FFF] min-h-screen pt-32 pb-24 px-6">
      <style>{`
        .pd-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
          gap: 64px;
          align-items: start;
          margin-top: 32px;
          margin-bottom: 80px;
        }
        .pd-info {
          position: sticky;
          top: 120px;
        }
        .pd-title {
          font-size: 2.25rem;
        }
        .pd-specs {
          margin-top: 32px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .pd-spec-value {
          font-size: 1.125rem;
        }
        .pd-cta {
          margin-top: 40px;
        }
        .pd-bookmatch-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 24px;
        }
        .pd-ambient {
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #f4f4f4;
        }
        .pd-ambient img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        @media (max-width: 899px) {
          .pd-layout {
            grid-template-columns: minmax(0, 1fr);
            gap: 32px;
            margin-bottom: 56px;
          }
          .pd-info {
            position: static;
          }
          .pd-title {
            font-size: 1.75rem;
          }
          .pd-spec-value {
            font-size: 1rem;
          }
          .pd-bookmatch-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <Link
          href="/materials"
          className="text-[#8C8C8C] text-sm tracking-widest uppercase hover:text-[#1C1C1C] transition-colors no-underline"
        >
          ← Materialet
        </Link>

        {/* Dy kolona: galeria majtas, informacioni djathtas (një kolonë në mobile) */}
        <div className="pd-layout">
          <ProductGallery images={galleryImages} name={product.name} />

          <div className="pd-info">
            <p className="text-[#C9A96E] tracking-[0.4em] uppercase text-sm mb-3">
              {product.collection}
            </p>
            <h1 className="pd-title font-serif text-[#1C1C1C] leading-tight">
              {product.name}
            </h1>

            <div className="pd-specs">
              <SpecRow label="Formati / Size" value={size} />
              <SpecRow
                label="Spesori / Thicknesses"
                value={thicknesses.join(', ')}
              />
              <SpecRow
                label="Sipërfaqja / Finishes"
                value={finishes.join(', ')}
              />
            </div>

            <Link
              href={`/contact?product=${encodeURIComponent(product.name)}`}
              className="pd-cta inline-block border border-[#1C1C1C] text-[#1C1C1C] px-8 py-3 tracking-widest uppercase text-xs hover:bg-[#1C1C1C] hover:text-white transition-all duration-300 w-fit no-underline"
            >
              Kërko Informacion
            </Link>
          </div>
        </div>

        {/* Bookmatch - shfaqet vetëm kur ka foto reale */}
        {bookmatchImages.length > 0 && (
          <section style={{ marginBottom: '80px' }}>
            <p className="text-[#C9A96E] tracking-[0.4em] uppercase text-sm mb-3">
              Grafika
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-[#1C1C1C] mb-8">
              Zgjidhjet e Faqeve / Bookmatch Solutions
            </h2>
            <div className="pd-bookmatch-grid">
              {bookmatchImages.map((variant, i) => (
                <div key={i} className="bg-white">
                  <div style={{ aspectRatio: '1 / 2', overflow: 'hidden' }}>
                    <img
                      src={variant.image}
                      alt={variant.label}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </div>
                  <p className="text-center text-xs tracking-widest uppercase text-[#8C8C8C] py-3">
                    {variant.label}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Foto e ambientit (render) */}
        {product.ambientImage && (
          <section>
            <div className="pd-ambient">
              <img
                src={product.ambientImage}
                alt={`${product.name} - ambient`}
              />
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-[#1C1C1C]/10 pb-4">
      <p className="text-[#8C8C8C] text-xs tracking-widest uppercase mb-2">
        {label}
      </p>
      <p className="pd-spec-value font-serif text-[#1C1C1C]">{value}</p>
    </div>
  );
}
