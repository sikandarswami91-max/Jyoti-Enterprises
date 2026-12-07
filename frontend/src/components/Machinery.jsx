import { motion } from 'framer-motion';
import { Cog } from 'lucide-react';
import { MACHINERY_LIST } from '../data/content';

export default function Machinery() {
  const totalMachines = MACHINERY_LIST.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section
      id="machinery"
      className="border-b border-slate-800 bg-charcoal py-16 text-white sm:py-20 industrial-grid-pattern-dark"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-wider text-amber-400 uppercase">
              Shop-Floor Infrastructure
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Our Machinery &amp; Production Capacity
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Dedicated conventional turning, surface grinding, and drilling capacity structured for
              accurate industrial job work and consistent batch execution.
            </p>

            {/* 10 Machines Available Highlight Block */}
            <div className="mt-8 rounded-xl border border-brand-blue-light/40 bg-brand-blue-dark/70 p-6">
              <div className="flex items-center gap-3 text-amber-400">
                <Cog className="h-6 w-6" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wider uppercase">
                  Active Workshop Fleet
                </span>
              </div>
              <p className="mt-3 font-mono text-4xl font-bold tracking-tight text-white tabular-nums">
                {totalMachines} Machines Available
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Balanced across heavy 6-foot lathes, 4-foot production lathes, surface grinders,
                and drill machines for parallel job execution.
              </p>
            </div>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {MACHINERY_LIST.map((machine, idx) => (
              <motion.div
                key={machine.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-xl border border-slate-700/80 bg-charcoal-soft p-6 transition-colors duration-150 hover:border-brand-orange/60"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-slate-700/80 pb-4">
                    <h3 className="font-display text-lg font-bold text-white">
                      {machine.name}
                    </h3>
                    <span className="font-mono text-2xl font-bold text-brand-orange tabular-nums shrink-0">
                      {machine.quantity} {machine.unit}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {machine.capability}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
