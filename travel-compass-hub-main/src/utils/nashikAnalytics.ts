export type NashikGa4Event =
  | 'whatsapp_click'
  | 'call_click'
  | 'lead_submit'
  | 'package_view'
  | 'pdf_download';

export interface NashikGa4Params {
  page: string;
  city?: string;
  package?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackNashikEvent(eventName: NashikGa4Event, params: NashikGa4Params): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, {
    hub: 'nashik',
    page: params.page,
    city: params.city || 'unspecified',
    package: params.package || 'none',
  });
}
