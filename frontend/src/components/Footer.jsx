import CompanyLogo from './CompanyLogo';
import { NAV_LINKS } from '../data/content';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-charcoal text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <CompanyLogo variant="dark" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Jyoti Enterprises specializes in precision tool room work, industrial job work and
              customized metal components. Committed to quality, dimensional precision and reliable
              delivery.
            </p>
            <p className="mt-4 font-mono text-xs text-slate-400 tabular-nums">
              GSTIN: <span className="text-white">{siteConfig.gstin}</span>
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-brand-orange"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Contact Information
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-slate-400">
              <p className="font-semibold text-white">{siteConfig.companyName}</p>
              <p>
                {siteConfig.state}, {siteConfig.country}
              </p>
              {siteConfig.address && <p>{siteConfig.address}</p>}
              <div className="pt-1 font-mono tabular-nums space-y-1">
                {siteConfig.phones.map((phone) => (
                  <p key={phone.raw}>
                    <a href={phone.href} className="hover:text-brand-orange transition-colors">
                      Phone: +91 {phone.raw}
                    </a>
                  </p>
                ))}
                <p>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    WhatsApp: +91 {siteConfig.whatsappDisplay}
                  </a>
                </p>
              </div>
              <p className="pt-1">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-brand-orange transition-colors"
                >
                  Email: {siteConfig.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {siteConfig.companyName}. All rights reserved.
          </p>
          <p className="font-mono tabular-nums">
            GSTIN: {siteConfig.gstin} · {siteConfig.state}, {siteConfig.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
