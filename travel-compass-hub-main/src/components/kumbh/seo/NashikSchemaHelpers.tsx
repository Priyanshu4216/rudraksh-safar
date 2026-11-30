import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CONTACT } from '@/config/contact';
import {
  NASHIK_CONFIRMED_EVENTS,
  NTKMA_PORTAL_URL,
  NASHIK_DATA_VERIFIED_ON,
  NASHIK_PACKAGES,
} from '@/data/nashik';
import type { NashikEvent, NashikPackage } from '@/data/nashik';

interface NashikWebPageSchemaProps {
  type?: 'WebPage' | 'CollectionPage';
  name: string;
  description: string;
  url: string;
  lang?: 'en' | 'hi';
  dateModified?: string;
}

export const NashikWebPageSchema: React.FC<NashikWebPageSchemaProps> = ({
  type = 'WebPage',
  name,
  description,
  url,
  lang = 'en',
  dateModified = NASHIK_DATA_VERIFIED_ON,
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': type,
    name,
    description,
    url,
    inLanguage: lang === 'hi' ? 'hi' : 'en',
    dateModified,
    isPartOf: {
      '@type': 'WebSite',
      name: CONTACT.brandName,
      url: CONTACT.domain,
    },
    publisher: {
      '@id': `${CONTACT.domain}/#organization`,
    },
    citation: NTKMA_PORTAL_URL,
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};

interface NashikAmrutSnanEventsSchemaProps {
  events?: NashikEvent[];
  lang?: 'en' | 'hi';
}

/**
 * Emits Event JSON-LD for confirmed Amrut Snan dates.
 * Per policy, Rudraksh Safar is NOT listed as organizer; NTKMA is cited as source.
 */
export const NashikAmrutSnanEventsSchema: React.FC<NashikAmrutSnanEventsSchemaProps> = ({
  events = NASHIK_CONFIRMED_EVENTS.filter((e) => e.isAmrutSnan),
  lang = 'en',
}) => {
  const isHi = lang === 'hi';
  const eventGraph = events.map((ev) => ({
    '@type': 'Event',
    name: isHi ? ev.nameHi : ev.nameEn,
    startDate: ev.dateISO,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: isHi ? ev.locationHi : ev.locationEn,
      address: {
        '@type': 'PostalAddress',
        addressLocality: ev.locationEn.includes('Trimbakeshwar') ? 'Trimbakeshwar' : 'Nashik',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
    },
    description: isHi ? ev.timeNoteHi : ev.timeNoteEn,
    isBasedOn: ev.source,
    organizer: {
      '@type': 'GovernmentOrganization',
      name: 'Nashik-Trimbakeshwar Kumbh Mela Authority (NTKMA)',
      url: NTKMA_PORTAL_URL,
    },
  }));

  const schema = {
    '@context': 'https://schema.org',
    '@graph': eventGraph,
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};

interface NashikPackageListSchemaProps {
  packages?: NashikPackage[];
  lang?: 'en' | 'hi';
}

/**
 * Emits ItemList + TouristTrip schema for Nashik packages.
 * Offer with price is emitted ONLY when `priceInr !== null` (confirmed pricing).
 */
export const NashikPackageListSchema: React.FC<NashikPackageListSchemaProps> = ({
  packages = NASHIK_PACKAGES,
  lang = 'en',
}) => {
  const isHi = lang === 'hi';
  const prefix = isHi ? '/hi/kumbh-mela-2027/nashik/packages' : '/kumbh-mela-2027/nashik/packages';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: packages.map((pkg, idx) => {
      const trip: Record<string, unknown> = {
        '@type': 'TouristTrip',
        name: isHi ? pkg.titleHi : pkg.titleEn,
        description: isHi ? pkg.routeHi : pkg.routeEn,
        url: `${CONTACT.domain}${prefix}/${pkg.slug}`,
      };

      if (pkg.priceInr !== null) {
        trip.offers = {
          '@type': 'Offer',
          price: String(pkg.priceInr),
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        };
      }

      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: trip,
      };
    }),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};
