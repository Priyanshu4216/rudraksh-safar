import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone, List } from 'lucide-react';
import { KumbhLayout } from '@/components/kumbh/KumbhLayout';
import { AnswerBlock } from '@/components/kumbh/AnswerBlock';
import { VerifiedStamp } from '@/components/kumbh/VerifiedStamp';
import { NashikDisclaimer } from '@/components/kumbh/NashikDisclaimer';
import { FaqAccordion, SimpleFaqItem } from '@/components/kumbh/FaqAccordion';
import { KumbhFAQSchema } from '@/components/kumbh/seo/KumbhFAQSchema';
import { NashikWebPageSchema } from '@/components/kumbh/seo/NashikSchemaHelpers';
import { NTKMA_PORTAL_URL, NASHIK_DATA_VERIFIED_ON } from '@/data/nashik';
import { CONTACT, telHref, waHref } from '@/config/contact';
import { buildCanonicalUrl, buildHreflangUrls, getNashikOgImageUrl, localizeKumbhPath } from '@/utils/nashikSeo';
import type { BreadcrumbCrumb } from '@/components/kumbh/seo/KumbhArticleSchema';

export interface TocItem {
  id: string;
  label: string;
}

export interface RelatedLinkItem {
  title: string;
  desc: string;
  to: string;
}

interface NashikGuidePageShellProps {
  routePath: string;
  ogSlug: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  answerText: string;
  breadcrumbs: BreadcrumbCrumb[];
  faqs: SimpleFaqItem[];
  relatedLinks: RelatedLinkItem[];
  tocItems?: TocItem[];
  lang?: 'en' | 'hi';
  noindex?: boolean;
  pageType?: 'WebPage' | 'CollectionPage';
  verifiedOn?: string;
  extraSchema?: React.ReactNode;
  children: React.ReactNode;
}

export const NashikGuidePageShell: React.FC<NashikGuidePageShellProps> = ({
  routePath,
  ogSlug,
  title,
  description,
  h1,
  subtitle,
  answerText,
  breadcrumbs,
  faqs,
  relatedLinks,
  tocItems,
  lang = 'en',
  noindex = false,
  pageType = 'WebPage',
  verifiedOn = NASHIK_DATA_VERIFIED_ON,
  extraSchema,
  children,
}) => {
  const isHi = lang === 'hi';
  const canonicalUrl = buildCanonicalUrl(routePath);
  const { enUrl, hiUrl, xDefaultUrl } = buildHreflangUrls(routePath);
  const ogImageUrl = getNashikOgImageUrl(ogSlug);

  const localizedBreadcrumbs = breadcrumbs.map((b) => ({
    ...b,
    url: localizeKumbhPath(b.url, isHi),
  }));

  return (
    <KumbhLayout hub="nashik" breadcrumbs={localizedBreadcrumbs} lang={lang}>
      <Helmet>
        <html lang={isHi ? 'hi' : 'en'} />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="theme-color" content="#0B1026" />
        {noindex && <meta name="robots" content="noindex, follow" />}
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href={enUrl} />
        <link rel="alternate" hrefLang="hi" href={hiUrl} />
        <link rel="alternate" hrefLang="x-default" href={xDefaultUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImageUrl} />
      </Helmet>

      <NashikWebPageSchema
        type={pageType}
        name={title}
        description={description}
        url={canonicalUrl}
        lang={lang}
        dateModified={verifiedOn}
      />
      <KumbhFAQSchema faqs={faqs} lang={lang} />
      {extraSchema}

      <header className="rounded-3xl bg-gradient-to-br from-[#0B1026] via-[#0F766E]/90 to-[#F28C28]/80 text-[#FFF8EC] p-6 sm:p-8 md:p-10 shadow-lg border border-[#FFC857]/20">
        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
          {h1}
        </h1>
        <p className="text-sm sm:text-base text-[#FFF8EC]/90 mt-3 max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      </header>

      <AnswerBlock heading={isHi ? 'संक्षिप्त उत्तर' : 'Quick Answer'} accent="nashik">
        <p>{answerText}</p>
      </AnswerBlock>

      <div className="my-4">
        <VerifiedStamp
          verifiedDate={verifiedOn}
          sourceName="Nashik-Trimbakeshwar Kumbh Mela Authority (NTKMA)"
          sourceUrl={NTKMA_PORTAL_URL}
          lang={lang}
        />
      </div>

      {tocItems && tocItems.length > 0 && (
        <nav
          aria-label={isHi ? 'विषय सूची' : 'Table of Contents'}
          className="my-6 rounded-2xl border border-border bg-muted/25 p-4"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground mb-2.5">
            <List className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>{isHi ? 'इस पृष्ठ पर' : 'On this page'}</span>
          </div>
          <ul className="flex flex-wrap gap-2">
            {tocItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-block px-3 py-1 rounded-full bg-background border border-border text-xs font-medium text-foreground hover:border-[#0F766E] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="space-y-10 my-8">{children}</div>

      <section id="faq" className="my-12">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
          {isHi ? 'अक्सर पूछे जाने वाले प्रश्न (FAQ)' : 'Frequently Asked Questions'}
        </h2>
        <FaqAccordion faqs={faqs} lang={lang} />
      </section>

      {/* Related Links */}
      <section className="my-10" aria-label={isHi ? 'संबंधित गाइड' : 'Related Guides'}>
        <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-4">
          {isHi ? 'संबंधित गाइड और योजनाएं' : 'Related Nashik Kumbh Guides'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {relatedLinks.map((lnk) => (
            <Link
              key={lnk.to}
              to={localizeKumbhPath(lnk.to, isHi)}
              className="rounded-2xl border border-border bg-card p-4 hover:border-[#0F766E] transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="font-semibold text-sm text-foreground">{lnk.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{lnk.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] dark:text-teal-400 mt-3">
                <span>{isHi ? 'पढ़ें' : 'Read guide'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="my-10 rounded-3xl border border-[#0F766E]/30 bg-[#0F766E]/5 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground">
            {isHi ? 'अपनी नासिक कुंभ यात्रा की योजना बनाएं' : 'Plan Your Nashik Simhastha 2027 Yatra'}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            {isHi
              ? 'रायपुर, भिलाई, दुर्ग और बिलासपुर से रेल, ठहराव व परिवार-अनुकूल सहायता।'
              : 'Dedicated rail, stay, and family planning support from Bhilai, Raipur, Durg & Bilaspur.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={waHref(`Hi Rudraksh Safar, I am reading ${h1} and want help planning Nashik Kumbh 2027.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{isHi ? 'व्हाट्सएप पूछताछ' : 'WhatsApp Enquiry'}</span>
          </a>
          <a
            href={telHref(CONTACT.phoneE164)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-background hover:border-[#0F766E] text-foreground font-semibold text-xs sm:text-sm transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>{CONTACT.phoneDisplay}</span>
          </a>
        </div>
      </section>

      <div className="space-y-3 my-8">
        <NashikDisclaimer lang={lang} />
        <p className="text-xs text-muted-foreground">
          {isHi
            ? 'आपातकालीन सहायता (पुलिस / एम्बुलेंस / मेला हेल्पलाइन): 112'
            : 'Emergency helpline across Maharashtra during the Mela: 112.'}
        </p>
      </div>
    </KumbhLayout>
  );
};
