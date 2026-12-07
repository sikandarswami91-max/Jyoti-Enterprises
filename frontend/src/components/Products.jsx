import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Eye, Layers, Maximize2, MessageSquare, Wrench, X } from 'lucide-react';
import { PRODUCTS } from '../data/content';
import { getWhatsAppUrl } from '../config/siteConfig';
import ProductVisual from './ProductVisual';

const FILTER_TABS = [
  { id: 'all', label: 'All Products' },
  { id: 'ci-rings', label: 'C.I. Rings & Collars' },
  { id: 'machined', label: 'Turned Sleeves' },
  { id: 'custom', label: 'Custom Couplings' },
];

export default function Products({ onOpenEnquiry }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [previewProduct, setPreviewProduct] = useState(null);

  useEffect(() => {
    if (!previewProduct) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPreviewProduct(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewProduct]);

  const visibleProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.filterGroup === activeFilter);

  return (
    <section
      id="products"
      className="border-b border-sky-200/80 bg-gradient-to-b from-[#e4f4fc] via-[#f3fafe] to-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-sky-200 pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-brand-orange uppercase">
              Industrial Product Catalogue
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl text-balance">
              Our Job Work Products
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              Original shop-floor components manufactured at JYOTI ENTERPRISES. Inspect machining
              specifications or request a direct batch quotation.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-sky-200 bg-white/90 p-1 shadow-2xs"
            role="tablist"
            aria-label="Filter job work products"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-brand-blue text-white shadow-xs'
                      : 'text-slate-600 hover:bg-sky-50 hover:text-brand-blue'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Catalogue Grid */}
        <motion.div layout className="mt-10 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product) => (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-xl border border-sky-200/90 bg-white shadow-xs transition-shadow duration-200 hover:border-brand-blue/50 hover:shadow-xl"
              >
                {/* Light-blue radial product stage matching the original company profile PDF */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-sky-100 bg-[radial-gradient(circle_at_center,#9fd4eb_0%,#d4eef9_52%,#f4fbfe_100%)] p-6 sm:p-8">
                  {/* Top catalogue reference bar */}
                  <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between text-[11px] font-mono font-semibold text-brand-blue/80">
                    <span>REF · {product.code}</span>
                    <span>{product.material}</span>
                  </div>

                  <ProductVisual
                    src={product.image}
                    alt={`${product.name} — ${product.category}`}
                    className="h-full w-full pt-4"
                    imgClassName="drop-shadow-[0_14px_22px_rgba(15,61,115,0.22)] transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />

                  <button
                    type="button"
                    onClick={() => setPreviewProduct(product)}
                    className="absolute right-4 bottom-4 inline-flex min-h-9 items-center gap-1.5 rounded-md border border-sky-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-brand-blue shadow-xs transition-colors hover:bg-brand-blue hover:text-white cursor-pointer"
                    aria-label={`Inspect ${product.name} specifications and photo`}
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect
                  </button>
                </div>

                {/* Product Body + Engineering Specs Table */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold text-brand-blue">
                        {product.category}
                      </p>
                    </div>

                    <h3 className="mt-1.5 font-display text-2xl font-bold text-charcoal">
                      {product.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {product.summary}
                    </p>

                    {/* Structured Catalogue Specification Grid */}
                    <dl className="mt-5 grid grid-cols-1 divide-y divide-slate-100 rounded-lg border border-slate-200/90 bg-slate-50/70 text-xs sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                      <div className="p-3">
                        <dt className="font-medium text-slate-500">Machining Process</dt>
                        <dd className="mt-0.5 font-semibold text-charcoal">{product.machining}</dd>
                      </div>
                      <div className="p-3">
                        <dt className="font-medium text-slate-500">Supply Format</dt>
                        <dd className="mt-0.5 font-semibold text-charcoal">{product.supplyScope}</dd>
                      </div>
                    </dl>
                  </div>

                  {/* Action Bar */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(product.name)}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:flex-initial cursor-pointer whitespace-nowrap"
                    >
                      Enquiry Now
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={getWhatsAppUrl(
                        `Hello Jyoti Enterprises, I would like to enquire about ${product.name} and your industrial products and services.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 whitespace-nowrap"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      WhatsApp Enquiry
                    </a>

                    <button
                      type="button"
                      onClick={() => setPreviewProduct(product)}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-blue hover:text-brand-blue cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      View Specs
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Custom Drawing / Sample Production Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-sky-200 bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-bold text-charcoal">
              Need Custom Metal Components Built to Drawing or Sample?
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Share your dimensions, material grade, and required batch quantity for a fast job work
              quotation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenEnquiry('Customized Components (Drawing / Sample)')}
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Custom Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Product Specification & Photo Inspection Modal */}
      <AnimatePresence>
        {previewProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`${previewProduct.name} specification and photograph`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewProduct(null)}
              className="fixed inset-0 bg-charcoal/80 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-sky-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-brand-orange">
                    {previewProduct.code} · {previewProduct.category}
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-charcoal">
                    {previewProduct.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewProduct(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                  aria-label="Close product specification modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid md:grid-cols-12">
                <div className="flex aspect-[4/3] items-center justify-center border-b border-slate-200 bg-[radial-gradient(circle_at_center,#9fd4eb_0%,#d4eef9_52%,#f4fbfe_100%)] p-8 md:col-span-6 md:aspect-auto md:border-r md:border-b-0">
                  <img
                    src={previewProduct.image}
                    alt={previewProduct.name}
                    referrerPolicy="no-referrer"
                    className="max-h-72 max-w-full object-contain drop-shadow-[0_14px_24px_rgba(15,61,115,0.25)]"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 md:col-span-6">
                  <div>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {previewProduct.summary}
                    </p>

                    <dl className="mt-5 space-y-3 border-t border-slate-200 pt-4 text-xs">
                      <div className="flex items-start gap-2.5">
                        <Layers className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                        <div>
                          <dt className="font-semibold text-charcoal">Material Scope</dt>
                          <dd className="text-slate-600">{previewProduct.material}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                        <div>
                          <dt className="font-semibold text-charcoal">Machining Operations</dt>
                          <dd className="text-slate-600">{previewProduct.machining}</dd>
                        </div>
                      </div>
                      <div>
                        <dt className="font-semibold text-charcoal">Typical Applications</dt>
                        <dd className="mt-0.5 text-slate-600">{previewProduct.applications}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-charcoal">Supply Format</dt>
                        <dd className="mt-0.5 text-slate-600">{previewProduct.supplyScope}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        const name = previewProduct.name;
                        setPreviewProduct(null);
                        onOpenEnquiry(name);
                      }}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-orange-hover cursor-pointer whitespace-nowrap"
                    >
                      Enquiry Now
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        `Hello Jyoti Enterprises, I would like to enquire about ${previewProduct.name} and your industrial products and services.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      WhatsApp Enquiry
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
