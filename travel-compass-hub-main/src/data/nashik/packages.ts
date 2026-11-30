import type { NashikPackage } from './types';
import { NTKMA_PORTAL_URL, NASHIK_DATA_VERIFIED_ON } from './events';

/**
 * Nashik-Trimbakeshwar Simhastha Kumbh 2027 packages.
 * TODO(owner): Confirm per-person prices, hotel names, inclusions/exclusions, and PDF itinerary URLs.
 * Until confirmed, `priceInr` and `pdfUrl` remain `null` and the UI displays 'Confirmed on enquiry'.
 */
export const NASHIK_PACKAGES: NashikPackage[] = [
  {
    id: 'nashik-ramtirth-darshan-2n-3d',
    slug: 'nashik-ramtirth-darshan-2n-3d',
    titleEn: 'Nashik Panchavati & Ramtirth Snan Yatra (2N / 3D)',
    titleHi: 'नासिक पंचवटी एवं रामतीर्थ स्नान यात्रा (2 रात / 3 दिन)',
    duration: '2 Nights / 3 Days',
    routeEn: 'Nashik Road / Panchavati / Ramtirth',
    routeHi: 'नासिक रोड / पंचवटी / रामतीर्थ',
    // TODO(owner): Set confirmed per-person starting price in INR
    priceInr: null,
    priceNoteEn: 'Confirmed on enquiry',
    priceNoteHi: 'पूछताछ पर पुष्टि',
    hotelCategoryEn: 'Confirmed on enquiry (near Panchavati / Nashik Road)',
    hotelCategoryHi: 'पूछताछ पर पुष्टि (पंचवटी / नासिक रोड के पास)',
    mealsEn: 'Pure Veg / Sattvic meals (as per plan)',
    mealsHi: 'शुद्ध शाकाहारी / सात्विक भोजन (योजना के अनुसार)',
    inclusionsEn: [
      'Local ground assistance in Nashik',
      'Accommodation arranged as per confirmed category',
      'Guidance for Ramtirth & Panchavati darshan',
    ],
    inclusionsHi: [
      'नासिक में स्थानीय ग्राउंड सहायता',
      'पुष्टि की गई श्रेणी के अनुसार आवास व्यवस्था',
      'रामतीर्थ एवं पंचवटी दर्शन मार्गदर्शन',
    ],
    exclusionsEn: [
      'Train / Flight tickets (available as add-on from Chhattisgarh & Central India)',
      'Personal expenses and temple donations',
      'Any authority-mandated special shuttle or pass fees',
    ],
    exclusionsHi: [
      'ट्रेन / फ्लाइट टिकट (छत्तीसगढ़ व मध्य भारत से अतिरिक्त विकल्प उपलब्ध)',
      'व्यक्तिगत खर्च और मंदिर दान',
      'प्रशासन द्वारा निर्धारित कोई भी विशेष शटल या पास शुल्क',
    ],
    // TODO(owner): Add PDF itinerary URL when ready
    pdfUrl: null,
    imageUrl: '/assets/kumbh-hero-placeholder.webp',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  {
    id: 'nashik-trimbakeshwar-twin-3n-4d',
    slug: 'nashik-trimbakeshwar-twin-3n-4d',
    titleEn: 'Nashik & Trimbakeshwar Twin Tirth Yatra (3N / 4D)',
    titleHi: 'नासिक एवं त्र्यंबकेश्वर युगल तीर्थ यात्रा (3 रात / 4 दिन)',
    duration: '3 Nights / 4 Days',
    routeEn: 'Nashik (Ramtirth) – Trimbakeshwar (Kushavarta)',
    routeHi: 'नासिक (रामतीर्थ) – त्र्यंबकेश्वर (कुशावर्त)',
    // TODO(owner): Set confirmed per-person starting price in INR
    priceInr: null,
    priceNoteEn: 'Confirmed on enquiry',
    priceNoteHi: 'पूछताछ पर पुष्टि',
    hotelCategoryEn: 'Confirmed on enquiry',
    hotelCategoryHi: 'पूछताछ पर पुष्टि',
    mealsEn: 'Pure Veg / Sattvic meals (as per plan)',
    mealsHi: 'शुद्ध शाकाहारी / सात्विक भोजन (योजना के अनुसार)',
    inclusionsEn: [
      'Transfer planning between Nashik and Trimbakeshwar (~28 km corridor, subject to Mela traffic rules)',
      'Accommodation arranged as per confirmed category',
      'Guided orientation for Ramtirth and Kushavarta Tirth',
    ],
    inclusionsHi: [
      'नासिक और त्र्यंबकेश्वर के बीच आवागमन योजना (~28 किमी, मेला यातायात नियमों के अधीन)',
      'पुष्टि की गई श्रेणी के अनुसार आवास व्यवस्था',
      'रामतीर्थ एवं कुशावर्त तीर्थ मार्गदर्शन',
    ],
    exclusionsEn: [
      'Train / Flight tickets',
      'Personal expenses and temple donations',
      'Authority-regulated park-and-ride shuttle fares if applicable',
    ],
    exclusionsHi: [
      'ट्रेन / फ्लाइट टिकट',
      'व्यक्तिगत खर्च और मंदिर दान',
      'प्रशासन द्वारा संचालित पार्क-एंड-राइड शटल किराया (यदि लागू हो)',
    ],
    // TODO(owner): Add PDF itinerary URL when ready
    pdfUrl: null,
    imageUrl: '/assets/kumbh-hero-placeholder.webp',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
  {
    id: 'nashik-senior-family-comfort-3n-4d',
    slug: 'nashik-senior-family-comfort-3n-4d',
    titleEn: 'Senior & Family Comfort Simhastha Plan (3N / 4D)',
    titleHi: 'वरिष्ठ नागरिक एवं परिवार सहज सिंहस्थ योजना (3 रात / 4 दिन)',
    duration: '3 Nights / 4 Days',
    routeEn: 'Nashik / Trimbakeshwar (Non-Amrut Snan or Paced Dates)',
    routeHi: 'नासिक / त्र्यंबकेश्वर (सुगम तिथियों के लिए)',
    // TODO(owner): Set confirmed per-person starting price in INR
    priceInr: null,
    priceNoteEn: 'Confirmed on enquiry',
    priceNoteHi: 'पूछताछ पर पुष्टि',
    hotelCategoryEn: 'Confirmed on enquiry (ground-floor / lift priority)',
    hotelCategoryHi: 'पूछताछ पर पुष्टि (ग्राउंड फ्लोर / लिफ्ट प्राथमिकता)',
    mealsEn: 'Sattvic / low-spice meals on request',
    mealsHi: 'अनुरोध पर सात्विक / कम मसालेदार भोजन',
    inclusionsEn: [
      'Paced schedule avoiding peak Amrut Snan bottlenecks where preferred',
      'Ground-floor or lift-accessible room preference',
      'Dedicated family coordinator contact',
    ],
    inclusionsHi: [
      'भीड़ से बचने हेतु सुगम तिथि एवं धीमी गति का कार्यक्रम',
      'ग्राउंड फ्लोर या लिफ्ट वाले कमरे की प्राथमिकता',
      'समर्पित परिवार समन्वयक संपर्क',
    ],
    exclusionsEn: [
      'Train / Flight tickets',
      'Wheelchair / porter charges on site',
      'Medical or personal expenses',
    ],
    exclusionsHi: [
      'ट्रेन / फ्लाइट टिकट',
      'व्हीलचेयर / कुली शुल्क',
      'चिकित्सा या व्यक्तिगत खर्च',
    ],
    // TODO(owner): Add PDF itinerary URL when ready
    pdfUrl: null,
    imageUrl: '/assets/kumbh-hero-placeholder.webp',
    source: NTKMA_PORTAL_URL,
    verifiedOn: NASHIK_DATA_VERIFIED_ON,
  },
];
