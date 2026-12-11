import { useState } from 'react';
import { FileText, Eye, Download, X, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { BROCHURES, BrochureItem } from '../data/brochuresData';

export function BrochuresSection() {
  const [previewBrochure, setPreviewBrochure] = useState<BrochureItem | null>(null);
  const [pageIdx, setPageIdx] = useState(0);

  const openPreview = (item: BrochureItem) => {
    setPreviewBrochure(item);
    setPageIdx(0);
  };

  return (
    <section id="brochures" className="bg-canvas-warm py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-md border border-brand/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
              Brochures & Lookbooks
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Downloadable Catalogs & Event Guides
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Preview our mandapa, reception stage, and catering hospitality guides online or save a
            printable PDF to share with your family.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-3">
          {BROCHURES.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-brand/15 bg-white shadow-sm transition-all hover:border-accent/60 hover:shadow-editorial"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-deep">
                <img
                  src={doc.coverImage}
                  alt={doc.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/45 to-brand-deep/20" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-brand-deep/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-light">
                    <FileText className="h-3 w-3" />
                    {doc.category}
                  </span>
                  <span className="text-[11px] font-medium text-white/85">
                    {doc.pagesCount} Pages • {doc.fileSize}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-brand-deep">{doc.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{doc.description}</p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => openPreview(doc)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-brand/20 bg-canvas px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-brand transition-colors hover:border-accent hover:bg-brand-tint"
                  >
                    <Eye className="h-3.5 w-3.5 text-accent" />
                    <span>View PDF</span>
                  </button>

                  <a
                    href={doc.pdfUrl}
                    download={doc.fileName}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-accent/40 bg-brand px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-dark"
                  >
                    <Download className="h-3.5 w-3.5 text-accent-light" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive PDF Lookbook Preview Modal */}
      {previewBrochure && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewBrochure.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deep/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setPreviewBrochure(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-accent/40 bg-canvas shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-brand/15 bg-brand-deep px-4 py-3.5 text-white sm:px-6">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-light">
                  {previewBrochure.category} • Page {pageIdx + 1} of {previewBrochure.pages.length}
                </p>
                <h4 className="truncate font-serif text-lg font-semibold">
                  {previewBrochure.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setPreviewBrochure(null)}
                aria-label="Close PDF preview"
                className="rounded-lg border border-white/15 p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Interactive Lookbook Page Body (works cleanly on mobile & desktop) */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {(() => {
                const page = previewBrochure.pages[pageIdx];
                return (
                  <div className="rounded-xl border border-brand/15 bg-white p-5 shadow-sm sm:p-7">
                    <div className="flex items-center justify-between border-b border-brand/10 pb-3">
                      <div className="flex items-center gap-3">
                        <img
                          src="/images/logo-full-light.webp"
                          alt="Gandharvaa Events"
                          decoding="async"
                          className="h-10 w-auto object-contain"
                        />
                      </div>
                      <span className="rounded-md bg-brand-tint px-2 py-0.5 text-[10px] font-bold text-brand">
                        0{pageIdx + 1} / 0{previewBrochure.pages.length}
                      </span>
                    </div>

                    <h5 className="mt-4 font-serif text-2xl font-semibold text-brand-deep">
                      {page.heading}
                    </h5>
                    <p className="mt-1 text-sm font-medium text-muted">{page.subheading}</p>

                    <div className="my-4 h-[2px] w-16 bg-accent" />

                    <ul className="space-y-3">
                      {page.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-ink">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 rounded-lg border border-accent/30 bg-canvas-warm p-3.5 text-xs font-medium text-brand-deep">
                      <strong className="text-brand">Note: </strong>
                      {page.note}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Modal Footer: Page Controls + Download PDF */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand/15 bg-white px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={pageIdx === 0}
                  onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-brand/20 px-3 py-2 text-xs font-semibold text-brand disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={pageIdx === previewBrochure.pages.length - 1}
                  onClick={() =>
                    setPageIdx((p) => Math.min(previewBrochure.pages.length - 1, p + 1))
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-brand/20 px-3 py-2 text-xs font-semibold text-brand disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <a
                href={previewBrochure.pdfUrl}
                download={previewBrochure.fileName}
                className="inline-flex items-center gap-2 rounded-lg border border-accent/40 bg-brand px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-dark"
              >
                <Download className="h-4 w-4 text-accent-light" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
