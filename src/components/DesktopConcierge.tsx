import { Phone, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function DesktopConcierge() {
  return (
    <div className="fixed bottom-5 right-5 z-30 hidden items-center gap-2 rounded-xl border border-accent/40 bg-brand-deep/95 p-1.5 shadow-editorial backdrop-blur-md lg:flex">
      <a
        href={BRAND.phoneHref}
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
      >
        <Phone className="h-3.5 w-3.5 text-accent-light" />
        <span>Call Us</span>
      </a>

      <div className="h-4 w-px bg-white/15" />

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-bold text-brand-deep transition-colors hover:bg-accent-light"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        <span>WhatsApp Concierge</span>
      </a>
    </div>
  );
}
