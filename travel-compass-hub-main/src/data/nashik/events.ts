import type { NashikEvent, SourcedFact } from './types';

export const NTKMA_PORTAL_URL = 'https://simhasthamahakumbh.maharashtra.gov.in';
export const NASHIK_DATA_VERIFIED_ON = '2026-11-30';

export const NASHIK_CONFIRMED_EVENTS: NashikEvent[] = [
  {
    id: 'dhwajarohan',
    nameEn: 'Dhwajarohan (Flag Hoisting)',
    nameHi: 'ध्वजारोहण',
    dateISO: '2026-10-31T12:02:00+05:30',
    displayDateEn: '31 Oct 2026, 12:02 PM',
    displayDateHi: '31 अक्टूबर 2026, दोपहर 12:02 बजे',
    timeNoteEn: '12:02 PM IST — Start of Simhastha Mahakumbh',
    timeNoteHi: 'दोपहर 12:02 बजे — सिंहस्थ महाकुंभ का शुभारंभ',
    locationEn: 'Nashik & Trimbakeshwar',
    locationHi: 'नासिक एवं त्र्यंबकेश्वर',
    tradition: 'Both',
    isAmrutSnan: false,
    status: 'confirmed',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  {
    id: 'major-mela-begins',
    nameEn: 'Major Mela Period Begins',
    nameHi: 'मुख्य मेला अवधि प्रारंभ',
    dateISO: '2027-06-15T00:00:00+05:30',
    displayDateEn: '15 Jun 2027',
    displayDateHi: '15 जून 2027',
    timeNoteEn: 'All day',
    timeNoteHi: 'पूरे दिन',
    locationEn: 'Nashik & Trimbakeshwar Mela Area',
    locationHi: 'नासिक एवं त्र्यंबकेश्वर मेला क्षेत्र',
    tradition: 'Both',
    isAmrutSnan: false,
    status: 'confirmed',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  {
    id: 'nagar-pradakshina',
    nameEn: 'Nagar Pradakshina',
    nameHi: 'नगर प्रदक्षिणा',
    dateISO: '2027-07-29T00:00:00+05:30',
    displayDateEn: '29 Jul 2027',
    displayDateHi: '29 जुलाई 2027',
    timeNoteEn: 'Time to be notified',
    timeNoteHi: 'समय की घोषणा होना शेष',
    locationEn: 'Nashik',
    locationHi: 'नासिक',
    tradition: 'Vaishnava',
    isAmrutSnan: false,
    status: 'confirmed',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  {
    id: 'first-amrut-snan',
    nameEn: 'First Amrut Snan',
    nameHi: 'प्रथम अमृत स्नान',
    dateISO: '2027-08-02T00:00:00+05:30',
    displayDateEn: '2 Aug 2027 (Monday)',
    displayDateHi: '2 अगस्त 2027 (सोमवार)',
    timeNoteEn: 'All day',
    timeNoteHi: 'पूरे दिन',
    locationEn: 'Ramtirth (Nashik) & Kushavarta Tirth (Trimbakeshwar)',
    locationHi: 'रामतीर्थ (नासिक) एवं कुशावर्त तीर्थ (त्र्यंबकेश्वर)',
    tradition: 'Both',
    isAmrutSnan: true,
    status: 'confirmed',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  {
    id: 'second-amrut-snan',
    nameEn: 'Second Amrut Snan',
    nameHi: 'द्वितीय अमृत स्नान',
    dateISO: '2027-08-31T00:00:00+05:30',
    displayDateEn: '31 Aug 2027 (Tuesday)',
    displayDateHi: '31 अगस्त 2027 (मंगलवार)',
    timeNoteEn: 'All day',
    timeNoteHi: 'पूरे दिन',
    locationEn: 'Ramtirth (Nashik) & Kushavarta Tirth (Trimbakeshwar)',
    locationHi: 'रामतीर्थ (नासिक) एवं कुशावर्त तीर्थ (त्र्यंबकेश्वर)',
    tradition: 'Both',
    isAmrutSnan: true,
    status: 'confirmed',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  {
    id: 'third-amrut-snan-nashik',
    nameEn: 'Third Amrut Snan, Nashik',
    nameHi: 'तृतीय अमृत स्नान, नासिक',
    dateISO: '2027-09-11T00:00:00+05:30',
    displayDateEn: '11 Sep 2027 (Saturday)',
    displayDateHi: '11 सितंबर 2027 (शनिवार)',
    timeNoteEn: 'All day — Ramtirth, Nashik',
    timeNoteHi: 'पूरे दिन — रामतीर्थ, नासिक',
    locationEn: 'Ramtirth, Panchavati, Nashik',
    locationHi: 'रामतीर्थ, पंचवटी, नासिक',
    tradition: 'Vaishnava',
    isAmrutSnan: true,
    status: 'confirmed',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  {
    id: 'third-amrut-snan-trimbakeshwar',
    nameEn: 'Third Amrut Snan, Trimbakeshwar',
    nameHi: 'तृतीय अमृत स्नान, त्र्यंबकेश्वर',
    dateISO: '2027-09-12T00:00:00+05:30',
    displayDateEn: '12 Sep 2027 (Sunday)',
    displayDateHi: '12 सितंबर 2027 (रविवार)',
    timeNoteEn: 'All day — Kushavarta Tirth, Trimbakeshwar',
    timeNoteHi: 'पूरे दिन — कुशावर्त तीर्थ, त्र्यंबकेश्वर',
    locationEn: 'Kushavarta Tirth, Trimbakeshwar',
    locationHi: 'कुशावर्त तीर्थ, त्र्यंबकेश्वर',
    tradition: 'Shaiva',
    isAmrutSnan: true,
    status: 'confirmed',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  {
    id: 'dhwajavatarana',
    nameEn: 'Dhwajavatarana (Flag Lowering)',
    nameHi: 'ध्वजावतरण',
    dateISO: '2028-07-24T15:36:00+05:30',
    displayDateEn: '24 Jul 2028, 3:36 PM',
    displayDateHi: '24 जुलाई 2028, दोपहर 3:36 बजे',
    timeNoteEn: '3:36 PM IST — End of Simhastha',
    timeNoteHi: 'दोपहर 3:36 बजे — सिंहस्थ महाकुंभ का समापन',
    locationEn: 'Nashik & Trimbakeshwar',
    locationHi: 'नासिक एवं त्र्यंबकेश्वर',
    tradition: 'Both',
    isAmrutSnan: false,
    status: 'confirmed',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
];

export const TENTATIVE_LABEL_EN = 'Tentative: confirm with the Mela Authority';
export const TENTATIVE_LABEL_HI = 'अस्थायी: मेला प्राधिकरण से पुष्टि करें';

/**
 * Parva snan and festival dates not listed on the NTKMA Amrut Snan / Snan Calendar
 * as of 30 Nov 2026. Kept strictly separate from confirmed portal dates.
 */
export const tentativeDates: NashikEvent[] = [
  {
    id: 'tentative-maha-shivratri-2028',
    nameEn: 'Maha Shivratri Parva Snan (date disputed across third-party almanacs)',
    nameHi: 'महाशिवरात्रि पर्व स्नान (अन्य पंचांगों में तिथि भिन्न)',
    dateISO: '2028-02-23T00:00:00+05:30',
    displayDateEn: '23 or 27 Feb 2028 (Unconfirmed on NTKMA portal)',
    displayDateHi: '23 या 27 फरवरी 2028 (आधिकारिक पोर्टल पर अपुष्ट)',
    timeNoteEn: TENTATIVE_LABEL_EN,
    timeNoteHi: TENTATIVE_LABEL_HI,
    locationEn: 'Trimbakeshwar & Nashik',
    locationHi: 'त्र्यंबकेश्वर एवं नासिक',
    tradition: 'Both',
    isAmrutSnan: false,
    status: 'tentative',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
];

/**
 * Returns the next upcoming confirmed Nashik Simhastha event relative to `now` in IST (+05:30).
 */
export function getNextEvent(now: Date = new Date()): NashikEvent | null {
  const nowMs = now.getTime();
  const upcoming = NASHIK_CONFIRMED_EVENTS
    .map((event) => ({ event, ms: Date.parse(event.dateISO) }))
    .filter(({ ms }) => !Number.isNaN(ms) && ms > nowMs)
    .sort((a, b) => a.ms - b.ms);

  return upcoming.length > 0 ? upcoming[0].event : null;
}

export const NASHIK_GEOGRAPHY_FACTS: {
  distanceBetweenSitesKm: SourcedFact<number>;
  ramtirth: SourcedFact<{ name: string; area: string; tradition: string; note: string }>;
  kushavarta: SourcedFact<{ name: string; area: string; tradition: string; note: string }>;
  astronomicalBasis: SourcedFact<string>;
} = {
  distanceBetweenSitesKm: {
    value: 28,
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  ramtirth: {
    value: {
      name: 'Ramtirth',
      area: 'Panchavati, Nashik',
      tradition: 'Vaishnava tradition',
      note: 'Linked to Lord Rama; host site for Nashik Amrut Snan.',
    },
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  kushavarta: {
    value: {
      name: 'Kushavarta Tirth',
      area: 'Trimbakeshwar',
      tradition: 'Shaiva tradition',
      note: 'Sacred kund associated with the source of the Godavari river.',
    },
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  astronomicalBasis: {
    value: 'Jupiter entering Leo (Simha Rashi) defines the Simhastha Kumbh, which recurs approximately every 12 years.',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
};

export const NASHIK_LOGISTICS_REFERENCE: {
  roadCorridors: SourcedFact<string[]>;
  railStations: SourcedFact<string[]>;
  parkingCapacity: SourcedFact<null>;
  shuttleTimings: SourcedFact<null>;
} = {
  roadCorridors: {
    value: [
      'Mumbai Road',
      'Pune Road',
      'Dhule Road',
      'Chh. Sambhajinagar Road',
      'Peth Road',
      'Dindori Road',
      'Gangapur Road',
    ],
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  railStations: {
    value: [
      'Nashik Road',
      'Deolali',
      'Odha',
      'Kherwadi',
      'Kasbe Sukene',
    ],
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  // TODO(owner): Populate only when NTKMA publishes verified parking capacities
  parkingCapacity: {
    value: null,
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  // TODO(owner): Populate only when NTKMA publishes verified shuttle timings
  shuttleTimings: {
    value: null,
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
};
