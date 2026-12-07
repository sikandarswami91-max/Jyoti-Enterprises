import { motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '../data/content';

export default function WhyChooseUs() {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-brand-blue uppercase">
            Why Choose Us
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl text-balance">
            Dependable Execution Across Every Production Batch
          </h2>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {WHY_CHOOSE_US.map((reason, idx) => (
            <motion.div
              key={reason.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-4 p-6 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <div className="flex items-center gap-4 sm:col-span-5">
                <span className="font-mono text-sm font-bold text-brand-orange tabular-nums">
                  {reason.number}
                </span>
                <h3 className="font-display text-lg font-bold text-charcoal">
                  {reason.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 sm:col-span-7">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
