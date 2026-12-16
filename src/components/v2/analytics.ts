import { readStoredConsent, hasGpcOptOut } from '@/lib/consent';
// No names, contact details, project descriptions, ZIP codes or other PII.
export function trackV2(event: 'v2_estimate_start'|'v2_estimate_step'|'v2_estimate_error'|'generate_lead'|'v2_phone_click'|'v2_booking_click', step?: number) {
 if(typeof window==='undefined'||hasGpcOptOut()||!readStoredConsent()?.analytics)return;
 window.gtag?.('event',event,{page_variant:'v2',...(step?{step}:{}),...(event==='generate_lead'?{method:'estimate_form'}:{})});
}
