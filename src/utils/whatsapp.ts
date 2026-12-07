import { BRAND } from '../data/siteData';

export interface InquiryDetails {
  name?: string;
  phone?: string;
  eventType?: string;
  eventDate?: string;
  guestCount?: string;
  timeline?: string;
  setupTitle?: string;
  packageName?: string;
  notes?: string;
}

export function buildWhatsAppUrl(details: InquiryDetails = {}): string {
  const lines = [
    `Namaste *${BRAND.name}* (${BRAND.city})!`,
    `I would like to enquire about an upcoming celebration.`,
  ];

  if (details.setupTitle) {
    lines.push(`• *Interested Setup / Experience:* ${details.setupTitle}`);
  }
  if (details.packageName) {
    lines.push(`• *Selected Package:* ${details.packageName}`);
  }
  if (details.eventType) {
    lines.push(`• *Event Type:* ${details.eventType}`);
  }
  if (details.guestCount) {
    lines.push(`• *Expected Guests:* ${details.guestCount}`);
  }
  if (details.timeline) {
    lines.push(`• *Planning Timeline:* ${details.timeline}`);
  }
  if (details.eventDate) {
    lines.push(`• *Event Date:* ${details.eventDate}`);
  }
  if (details.name) {
    lines.push(`• *Name:* ${details.name}`);
  }
  if (details.phone) {
    lines.push(`• *Contact Number:* ${details.phone}`);
  }
  if (details.notes) {
    lines.push(`• *Notes:* ${details.notes}`);
  }

  lines.push(`\nKindly share availability & consultation slots. Thank you!`);

  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
