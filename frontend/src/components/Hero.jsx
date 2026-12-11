import { motion } from 'framer-motion';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200 bg-slate-50 industrial-grid-pattern"
    >
      {/* Subtle Blue & Orange Atmospheric Accent Layers */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-blue/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-brand-orange/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-blue/15 bg-brand-blue/5 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-brand-orange" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-wider text-brand-blue uppercase">
                Industrial Tool Room &amp; Precision Machining · {siteConfig.state}, {siteConfig.country}
              </p>
            </div>

            <h1
              className="mt-5 font-display font-semibold tracking-tight text-charcoal text-balance"
              style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.15rem)', lineHeight: 1.15 }}
            >
              Engineering Precision.{' '}
              <span className="text-brand-blue">Building Industrial Excellence.</span>
            </h1>

            <p className="mt-4 text-base font-medium leading-relaxed text-slate-700 sm:text-lg">
              Your Trusted Partner in Industrial Job Work &amp; Precision Tool Room Solutions.
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Jyoti Enterprises specializes in precision tool room work, industrial job work and
              customized metal components. We are committed to quality, precision and reliable
              delivery.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#products"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-orange px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-brand-orange-hover hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              >
                Explore Our Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-charcoal shadow-2xs transition-colors duration-150 hover:border-brand-blue hover:text-brand-blue whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
              >
                <PhoneCall className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                Contact Us
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-5 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                CNC &amp; VMC Precision
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" aria-hidden="true" />
                Custom Batch Job Work
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
                On-Time Delivery
              </span>
            </div>
          </motion.div>

          {/* Original Product Photographs Showcase Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-[radial-gradient(circle_at_center,#a8d8ee_0%,#d9effa_50%,#f8fcff_100%)] p-6 shadow-xl sm:min-h-[430px] sm:p-8">
              {/* Subtle Blue & Orange gradient overlay */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand-blue/15 via-transparent to-brand-orange/12"
                aria-hidden="true"
              />

              <div className="relative z-10 grid flex-1 grid-cols-12 items-center gap-4">
                {/* Primary Hero Component: Machined C.I. Ring Bore */}
                <div className="col-span-7 flex items-center justify-center">
                  <img
                    src="/assets/products/ci-ring-bore.png"
                    alt="Machined Cast Iron Ring internal bore manufactured by JYOTI ENTERPRISES"
                    referrerPolicy="no-referrer"
                    className="max-h-[260px] w-full object-contain drop-shadow-[0_14px_24px_rgba(15,61,115,0.24)]"
                  />
                </div>

                {/* Secondary Stacked Original Metal Components */}
                <div className="col-span-5 flex flex-col items-center justify-center gap-4">
                  <img
                    src="/assets/products/ci-ring-cup.png"
                    alt="Precision internally threaded metal ring sleeve"
                    referrerPolicy="no-referrer"
                    className="max-h-[125px] w-full object-contain drop-shadow-[0_10px_18px_rgba(15,61,115,0.2)]"
                  />
                  <img
                    src="/assets/products/ci-rings-batch.png"
                    alt="Cast iron rings job work production batch"
                    referrerPolicy="no-referrer"
                    className="max-h-[135px] w-full object-contain drop-shadow-[0_10px_18px_rgba(15,61,115,0.2)]"
                  />
                </div>
              </div>

              <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-sky-200/90 bg-white/90 px-4 py-3 backdrop-blur-xs">
                <span className="text-xs font-semibold text-charcoal">
                  Actual Shop-Floor Machined Metal Components
                </span>
                <span className="font-mono text-xs font-medium text-brand-blue">
                  C.I. Rings · Sleeves · Custom Couplings
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Factual Workshop Summary Strip */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <p className="font-mono text-2xl font-bold text-brand-blue tabular-nums">10 Machines</p>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Lathes, Surface Grinders &amp; Drills
            </p>
          </div>
          <div className="p-5">
            <p className="font-display text-lg font-bold text-charcoal">Tool Room Work</p>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Dies, Fixtures &amp; Precision Finishing
            </p>
          </div>
          <div className="p-5">
            <p className="font-display text-lg font-bold text-charcoal">Custom Components</p>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Built to Drawing or Sample
            </p>
          </div>
          <div className="p-5">
            <p className="font-display text-lg font-bold text-charcoal">Haryana, India</p>
            <p className="mt-1 font-mono text-xs text-slate-600 tabular-nums">
              GSTIN: {siteConfig.gstin}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
