/**
 * Site configuration and publisher entity data for Haridwar Kumbh 2027 Hub.
 */
import { CONTACT } from '@/config/contact';

export const KUMBH_SITE = {
  brandName: CONTACT.brandName,
  brandNameHi: CONTACT.brandNameHi,
  domain: CONTACT.domain,
  canonicalBase: CONTACT.domain,
  whatsappNumber: CONTACT.whatsappDigits,
  phoneNumber: CONTACT.phoneE164,
  displayPhone: CONTACT.phoneDisplay,
  supportEmail: CONTACT.supportEmail,
  headOffice: {
    address: CONTACT.headOffice.address,
    addressHi: CONTACT.headOffice.addressHi,
    city: CONTACT.headOffice.city,
    state: CONTACT.headOffice.state,
    postalCode: CONTACT.headOffice.postalCode,
    country: CONTACT.headOffice.country,
  },
  sameAs: [...CONTACT.sameAs],
  author: {
    name: "Rudraksh Safar Editorial Team",
    nameHi: "रुद्राक्ष सफ़र संपादकीय टीम",
    role: "Pilgrimage Planning Desk",
    verifiedName: "TODO_VERIFY" // To be verified with named ground guide
  },
  reviewer: {
    name: "Pandit & Tradition Research Cell",
    nameHi: "धार्मिक परंपरा एवं पंचांग शोध प्रकोष्ठ",
    verifiedName: "TODO_VERIFY" // To be verified with local scholar
  },
  responseCommitmentMinutes: 30, // Published human response commitment
  flagShowNashikDisambiguation: false // SHOW_NASHIK_DISAMBIGUATION default false as per spec
};
