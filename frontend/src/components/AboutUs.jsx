import { motion } from 'framer-motion';
import { ABOUT_HIGHLIGHTS } from '../data/content';

export default function AboutUs() {
  return (
    <section id="about" className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-wider text-brand-orange uppercase">
              About Jyoti Enterprises
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl text-balance">
              Built on Shop-Floor Discipline &amp; Dimensional Accuracy
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Operating from Haryana, India, JYOTI ENTERPRISES serves industrial manufacturers and
              engineering buyers with dependable tool room work, batch job work, and precision
              machined metal parts.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Our workshop combines 6-foot and 4-foot lathe capacity with dedicated surface grinding
              and drilling equipment, enabling controlled machining from raw casting or bar stock to
              finished industrial components.
            </p>

            {/* Non-background isolated shop-floor component visual */}
            <div className="mt-8 flex items-center gap-6">
              <img
                src="/assets/products/cast-coupling-assembly.png"
                alt="Cast iron coupling assembly machined at Jyoti Enterprises"
                loading="lazy"
                className="h-28 w-28 object-contain drop-shadow-[0_10px_18px_rgba(15,61,115,0.18)]"
              />
              <img
                src="/assets/products/ci-ring-cup.png"
                alt="Precision turned C.I. ring cup"
                loading="lazy"
                className="h-24 w-24 object-contain drop-shadow-[0_10px_18px_rgba(15,61,115,0.18)]"
              />
            </div>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-6 transition-colors duration-150 hover:border-brand-blue/40 hover:bg-white"
              >
                <span className="font-mono text-xs font-semibold text-brand-orange">
                  {item.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
