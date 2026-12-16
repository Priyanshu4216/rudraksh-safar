// Privacy-safe analytics helper for Destination Events
// Tracks form submissions, WhatsApp clicks, and phone clicks by page.
// Never sends user names, phone numbers, or message text to analytics.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export type TrackEventName =
  | 'de_form_submit'
  | 'de_whatsapp_click'
  | 'de_phone_click';

export function trackDestinationEvent(
  eventName: TrackEventName,
  pagePath: string,
  extra?: Record<string, string>
): void {
  const payload = {
    event: eventName,
    page_path: pagePath,
    ...extra,
  };

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        page_path: pagePath,
        ...extra,
      });
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(payload);
    }
  } catch {
    // Non-blocking analytics
  }
}
