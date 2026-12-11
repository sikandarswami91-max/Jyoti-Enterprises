import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, MessageSquare, X } from 'lucide-react';

const GALLERY_ITEMS = [
  {
    id: 'brake-drum-machined',
    title: 'Precision Machined Brake Drum',
    category: 'Cast Iron & Automotive',
    image: '/products/brake-drum-machined.jpg',
    description: 'Heavy-duty CNC machined cast iron brake drum with precision bore and bolt pattern.',
  },
  {
    id: 'cnc-turned-shaft',
    title: 'CNC Turned Steel Shaft',
    category: 'CNC Turning',
    image: '/products/cnc-turned-shaft.jpg',
    description: 'Stepped stainless steel industrial shaft with precision threading and knurling.',
  },
  {
    id: 'precision-brass-bushings',
    title: 'Precision Brass Bushings',
    category: 'Turned Sleeves',
    image: '/products/precision-brass-bushings.jpg',
    description: 'Custom-turned brass bushings, flanged sleeves, and wear-resistant spacers.',
  },
  {
    id: 'custom-steel-flange',
    title: 'Custom Steel Pipe Flange',
    category: 'Heavy Machining',
    image: '/products/custom-steel-flange.jpg',
    description: 'Raised-face carbon steel flange with precision-drilled bolt holes and serrated face.',
  },
  {
    id: 'helical-spur-gears',
    title: 'Hardened Spur & Helical Gears',
    category: 'Gear Machining',
    image: '/products/helical-spur-gears.jpg',
    description: 'High-strength hardened steel spur and helical gears for industrial power transmission.',
  },
  {
    id: 'hydraulic-manifold-block',
    title: 'Hydraulic Manifold Block',
    category: 'VMC Milling',
    image: '/products/hydraulic-manifold-block.jpg',
    description: 'Multi-axis CNC milled aluminum hydraulic manifold block with precision ported holes.',
  },
  {
    id: 'injection-mold-die',
    title: 'Injection Mold Die Cavity',
    category: 'Tool Room',
    image: '/products/injection-mold-die.jpg',
    description: 'Mirror-polished hardened tool steel injection mold die cavity.',
  },
  {
    id: 'cnc-milling-spindle',
    title: 'VMC Vertical Milling',
    category: 'Shop Floor',
    image: '/products/cnc-milling-spindle.jpg',
    description: 'High-speed vertical milling operation on precision steel components.',
  },
  {
    id: 'lathe-turning-operation',
    title: 'Precision Lathe Turning',
    category: 'Shop Floor',
    image: '/products/lathe-turning-operation.jpg',
    description: 'CNC lathe turning of cylindrical industrial components to tight tolerances.',
  },
  {
    id: 'die-casting-fixture',
    title: 'Jigs & Die-Casting Fixtures',
    category: 'Tool Room',
    image: '/products/die-casting-fixture.jpg',
    description: 'Custom hardened steel jigs and locating fixtures for repeatable batch production.',
  },
  {
    id: 'ss-valve-body',
    title: 'Stainless Steel Valve Body',
    category: 'Custom Couplings',
    image: '/products/ss-valve-body.jpg',
    description: 'CNC-machined SS316 industrial valve body with flanged bore and threaded ports.',
  },
  {
    id: 'quality-inspection-micrometer',
    title: 'Metrology & Quality Control',
    category: 'Quality Assurance',
    image: '/products/quality-inspection-micrometer.jpg',
    description: '100% dimensional inspection using calibrated digital micrometers and surface plates.',
  },
];

export default function Gallery({ onOpenEnquiry }) {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section
      id="gallery"
      className="border-b border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-brand-orange uppercase">
            Precision Showcase
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
            Machined Components &amp; Tool Room Gallery
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Explore our range of brake drums, CNC turned parts, tool room dies, and quality-inspected
            industrial job work.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {GALLERY_ITEMS.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-xs transition-shadow hover:shadow-md"
            >
              <div
                className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-slate-900"
                onClick={() => setSelectedItem(item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/0 opacity-0 transition-all duration-200 group-hover:bg-slate-900/35 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-charcoal shadow-sm">
                    <Maximize2 className="h-3.5 w-3.5" />
                    Preview
                  </span>
                </div>
              </div>
              <div className="p-4">
                <span className="text-[11px] font-semibold tracking-wide text-brand-orange uppercase">
                  {item.category}
                </span>
                <h3 className="mt-1 font-display text-base font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                  {item.description}
                </p>
                {onOpenEnquiry && (
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(item.title)}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand-orange px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-orange-600 cursor-pointer"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    Enquiry Now
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="absolute top-3 right-3 z-10 rounded-full bg-white/90 p-2 text-slate-700 shadow-sm hover:bg-white cursor-pointer"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="max-h-[70vh] w-full object-cover"
              />
              <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-xs font-semibold text-brand-orange uppercase">
                    {selectedItem.category}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-charcoal">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{selectedItem.description}</p>
                </div>
                {onOpenEnquiry && (
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedItem.title;
                      setSelectedItem(null);
                      onOpenEnquiry(title);
                    }}
                    className="shrink-0 rounded-lg bg-brand-orange px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-orange-600 cursor-pointer"
                  >
                    Enquire Now
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
