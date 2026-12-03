/**
 * Single source of truth for all Rudraksh Safar contact, WhatsApp, email, and address values.
 * Every tel: link, wa.me link, mailto: link, schema telephone, and displayed contact detail
 * must be derived from this module.
 */

const getEnvVar = (key: string, fallback: string): string => {
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
    return import.meta.env[key] as string;
  }
  return fallback;
};

export const CONTACT = {
  brandName: 'Rudraksh Safar',
  brandNameHi: 'रुद्राक्ष सफ़र',
  domain: 'https://rudrakshsafar.com',

  // Primary office & WhatsApp number (used everywhere)
  phoneE164: getEnvVar('VITE_PHONE_NUMBER', '+919203650311'),
  phoneDisplay: '+91 92036 50311',
  phoneDigits: '919203650311',
  phoneLocalDigits: '9203650311',
  whatsappDigits: getEnvVar('VITE_WHATSAPP_NUMBER', '919203650311'),

  // Secondary desk numbers (Footer only)
  secondaryPhoneE164: '+919713057086',
  secondaryPhoneDisplay: '+91 97130 57086',
  secondaryPhoneCompact: '+919713057086',
  hotlinePhoneE164: '+919229150311',
  hotlinePhoneDisplay: '+91 92291 50311',

  // Emails
  email: 'rudrakshsafar@gmail.com',
  supportEmail: 'info@rudrakshsafar.com',

  // Head Office
  headOffice: {
    line1: 'Shop No. 106, Satya Shanti Complex',
    line2: 'Near Amantran Hotel, Supela',
    city: 'Bhilai',
    state: 'Chhattisgarh',
    postalCode: '490023',
    country: 'India',
    address: 'Shop No. 106, Satya Shanti Complex, Near Amantran Hotel, Supela, Bhilai, Chhattisgarh 490023',
    addressHi: 'दुकान नं. 106, सत्य शांति कॉम्प्लेक्स, आमंत्रण होटल के पास, सुपेला, भिलाई, छत्तीसगढ़ 490023',
  },

  sameAs: [
    'https://www.facebook.com/rudrakshsafar',
    'https://www.instagram.com/rudrakshsafar',
    'https://www.youtube.com/@rudrakshsafar',
  ],
} as const;

export function telHref(phoneE164: string = CONTACT.phoneE164): string {
  return `tel:${phoneE164}`;
}

export const GENERIC_WHATSAPP_MESSAGE = `Hi Rudraksh Safar, I would like to inquire about a trip.

Destination / Package: 
Travel Dates: 
No. of Travelers: 
Departure City: `;

export function waHref(message?: string, digits: string = CONTACT.whatsappDigits): string {
  if (!message) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function waGenericHref(digits: string = CONTACT.whatsappDigits): string {
  return `https://wa.me/${digits}?text=${encodeURIComponent(GENERIC_WHATSAPP_MESSAGE)}`;
}

export function mailtoHref(email: string = CONTACT.email): string {
  return `mailto:${email}`;
}
