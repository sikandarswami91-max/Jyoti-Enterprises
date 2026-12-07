import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/content';

export default function Services({ onOpenEnquiry }) {
  return (
    <section id="services" className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-brand-blue uppercase">
              Our Services
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl text-balance">
              Precision Tool Room &amp; Industrial Job Work Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Structured machining workflows for OEM components, maintenance parts, and custom
            industrial batches.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const spanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/50 hover:shadow-md ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm font-semibold text-brand-orange">
                      {service.number}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {service.scope}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-charcoal group-hover:text-brand-blue transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-orange cursor-pointer"
                  >
                    Enquire for Service
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
