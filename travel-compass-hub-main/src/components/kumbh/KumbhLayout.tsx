import React from 'react';
import { SiloLinksSection } from '@/components/seo/SiloLinksSection';
import { KUMBH_CROSS_LINKS } from '@/data/siloLinks';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { BreadcrumbCrumb, KumbhBreadcrumbSchema } from './seo/KumbhBreadcrumbSchema';
import { KumbhStickyMobileCTA } from './KumbhStickyMobileCTA';
import { KUMBH_DISCLAIMERS } from '@/data/kumbh/disclaimers';
import { OFFICIAL_SOURCES } from '@/data/kumbh/kumbh2027';
import { KUMBH_SITE } from '@/data/kumbh/site';
import { NASHIK_DISCLAIMERS, NTKMA_PORTAL_URL, NASHIK_DATA_VERIFIED_ON } from '@/data/nashik';
import type { KumbhHub } from '@/data/nashik/types';
import { CheckCircle2, ChevronRight, Globe, ShieldAlert, BookOpen, ExternalLink } from 'lucide-react';
import { HubSwitcher } from './HubSwitcher';

interface KumbhLayoutProps {
  children: React.ReactNode;
  breadcrumbs: BreadcrumbCrumb[];
  hub?: KumbhHub;
  lang?: 'en' | 'hi';
  city?: string;
  preferredSnan?: string;
}

export const KumbhLayout: React.FC<KumbhLayoutProps> = ({
  children,
  breadcrumbs,
  hub = 'haridwar',
  lang = 'en',
  city,
  preferredSnan,
}) => {
  const location = useLocation();
  const isHi = lang === 'hi';
  const isNashik = hub === 'nashik';

  // Toggle path between /hi/... and English
  const getLanguageToggleUrl = (): string => {
    if (isHi) {
      return location.pathname.replace(/^\/hi/, '') || '/';
    } else {
      return `/hi${location.pathname}`;
    }
  };

  const verifiedText = isNashik
    ? isHi
      ? `अंतिम सत्यापन: 30 नवंबर 2026 · स्रोत: नासिक-त्र्यंबकेश्वर कुंभ मेला प्राधिकरण (NTKMA)`
      : `Last verified: 30 Nov 2026 · Source: Nashik-Trimbakeshwar Kumbh Mela Authority`
    : isHi
      ? `अंतिम सत्यापन: 15 नवंबर 2026 · स्रोत: उत्तराखंड मेला प्रशासन`
      : `Last verified: 15 Nov 2026 · Source: Uttarakhand Mela Administration`;

  const sourcesList = isNashik
    ? [
        {
          name: 'Nashik-Trimbakeshwar Kumbh Mela Authority (NTKMA)',
          url: NTKMA_PORTAL_URL,
          accessedOn: NASHIK_DATA_VERIFIED_ON,
          details: 'Snan Calendar and Amrut Snan Calendar 2027, Parikrama & Logistics reference.',
        },
      ]
    : OFFICIAL_SOURCES;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-orange-500/20 selection:text-orange-950 dark:selection:text-orange-200">
      <Navbar />

      {/* Structured Breadcrumbs Schema */}
      <KumbhBreadcrumbSchema items={breadcrumbs} />

      <main className="flex-1 pt-20 md:pt-24 pb-20 md:pb-12">
        {/* Top Operational Status & Language Switcher Bar */}
        <section className="bg-muted/40 border-b border-border/60 py-2.5 text-xs md:text-sm">
          <div className="container mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-muted-foreground flex-wrap">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                {isHi ? 'सत्यापित सूचना' : 'Verified Guide'}:
              </span>
              <span>{verifiedText}</span>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <HubSwitcher activeHub={hub} lang={lang} />
              <Link
                to={getLanguageToggleUrl()}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background border border-border hover:border-primary/50 text-foreground font-medium transition-colors text-xs"
                title={isHi ? 'Switch to English' : 'हिंदी में पढ़ें'}
              >
                <Globe className="w-3.5 h-3.5 text-primary" />
                <span>{isHi ? 'English Version' : 'हिंदी में पढ़ें'}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Visual Breadcrumb Navigation */}
        <nav
          className="container mx-auto px-4 sm:px-6 py-3 border-b border-border/30 text-xs text-muted-foreground overflow-x-auto whitespace-nowrap"
          aria-label="Breadcrumbs"
        >
          <ol className="flex items-center gap-1.5">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.url} className="flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3 h-3 text-muted-foreground/60" />}
                {idx === breadcrumbs.length - 1 ? (
                  <span className="font-semibold text-foreground truncate max-w-[240px] md:max-w-none" aria-current="page">
                    {crumb.name}
                  </span>
                ) : (
                  <Link to={crumb.url} className="hover:text-primary transition-colors">
                    {crumb.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Mandatory Mela Administration Compliance Disclaimer Banner */}
        <aside className="container mx-auto px-4 sm:px-6 mt-4" aria-label="Pilgrim Advisory and Independence Disclaimer">
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="font-semibold">{isHi ? 'तीर्थयात्री सूचना: ' : 'Pilgrim Advisory: '}</strong>
              {isNashik ? (
                isHi ? NASHIK_DISCLAIMERS.independenceHi : NASHIK_DISCLAIMERS.independenceEn
              ) : (
                <>
                  {isHi ? KUMBH_DISCLAIMERS.melaAccessHi : KUMBH_DISCLAIMERS.melaAccess}{' '}
                  {isHi ? KUMBH_DISCLAIMERS.independentPublisherHi : KUMBH_DISCLAIMERS.independentPublisher}
                </>
              )}
            </p>
          </div>
        </aside>

        {/* Main Page Content */}
        <div className="container mx-auto px-4 sm:px-6 mt-6 md:mt-8">
          {children}
        </div>

        {/* Author, Reviewer & Sourced Citation Block */}
        <section className="container mx-auto px-4 sm:px-6 mt-16 pt-8 border-t border-border/70 text-xs text-muted-foreground">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-1.5 p-4 rounded-xl bg-muted/20 border border-border/40">
              <h4 className="font-semibold text-foreground flex items-center gap-1.5 text-sm">
                <BookOpen className="w-4 h-4 text-primary" />
                {isHi ? 'प्रकाशन एवं समीक्षा' : 'Editorial & Review Team'}
              </h4>
              <p>
                <strong>{isHi ? 'प्रकाशक' : 'Publisher'}:</strong> {KUMBH_SITE.brandName}
              </p>
              <p>
                <strong>{isHi ? 'संपादकीय डेस्क' : 'Editorial Desk'}:</strong>{' '}
                {isHi ? KUMBH_SITE.author.nameHi : KUMBH_SITE.author.name}
              </p>
              <p>
                <strong>{isHi ? 'धार्मिक परामर्श' : 'Tradition Verification'}:</strong>{' '}
                {isHi ? KUMBH_SITE.reviewer.nameHi : KUMBH_SITE.reviewer.name}
              </p>
              <p className="text-[11px] text-muted-foreground/80">
                {isNashik
                  ? isHi
                    ? 'संशोधन तिथि: 30 नवंबर 2026'
                    : 'Content Last Updated: 30 November 2026'
                  : isHi
                    ? 'संशोधन तिथि: 15 नवंबर 2026'
                    : 'Content Last Updated: 15 November 2026'}
              </p>
            </div>

            <div className="space-y-1.5 p-4 rounded-xl bg-muted/20 border border-border/40 md:col-span-1 lg:col-span-2">
              <h4 className="font-semibold text-foreground flex items-center gap-1.5 text-sm">
                <ExternalLink className="w-4 h-4 text-primary" />
                {isHi ? 'सत्यापित स्रोत' : 'Sources & Citations'}
              </h4>
              <ul className="space-y-1.5">
                {sourcesList.map((src, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-primary font-bold">•</span>
                    <span>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-foreground hover:text-primary underline underline-offset-2"
                      >
                        {src.name}
                      </a>{' '}
                      ({isHi ? 'पहुंच तिथि' : 'Accessed'}: {src.accessedOn}) — {src.details}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

            <SiloLinksSection title="Explore Haridwar & Nashik Kumbh 2027 Guides" links={KUMBH_CROSS_LINKS} />
      <Footer />
      <KumbhStickyMobileCTA hub={hub} lang={lang} city={city} preferredSnan={preferredSnan} />
    </div>
  );
};
