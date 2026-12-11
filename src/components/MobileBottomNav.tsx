import { Home, LayoutGrid, Images, FileText, PhoneCall } from 'lucide-react';
import { NavSectionId } from './Navbar';
import { scrollToSection } from '../utils/scroll';

interface MobileBottomNavProps {
  activeSection: NavSectionId;
  onNavigateHome: () => void;
}

const MOBILE_TABS: {
  id: NavSectionId;
  label: string;
  href: string;
  icon: typeof Home;
}[] = [
  { id: 'home', label: 'Home', href: '#home', icon: Home },
  { id: 'services', label: 'Services', href: '#services', icon: LayoutGrid },
  { id: 'gallery', label: 'Gallery', href: '#gallery', icon: Images },
  { id: 'brochures', label: 'Brochures', href: '#brochures', icon: FileText },
  { id: 'contact', label: 'Contact', href: '#contact', icon: PhoneCall },
];

export function MobileBottomNav({ activeSection, onNavigateHome }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-brand/15 bg-canvas/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(45,11,20,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="grid h-[68px] grid-cols-5 items-center px-1">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeSection === tab.id;
          const baseClasses = `flex flex-col items-center justify-center gap-1 rounded-lg py-1.5 transition-colors ${
            active ? 'text-brand' : 'text-muted hover:text-brand'
          }`;

          if (tab.id === 'home') {
            return (
              <button
                key={tab.id}
                type="button"
                onClick={onNavigateHome}
                className={baseClasses}
              >
                <span
                  className={`flex h-7 w-10 items-center justify-center rounded-lg transition-colors ${
                    active ? 'bg-brand-tint text-brand' : ''
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-[10px] font-semibold tracking-wide">{tab.label}</span>
              </button>
            );
          }

          return (
            <a
              key={tab.id}
              href={tab.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(tab.id);
              }}
              className={baseClasses}
            >
              <span
                className={`flex h-7 w-10 items-center justify-center rounded-lg transition-colors ${
                  active ? 'bg-brand-tint text-brand' : ''
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-[10px] font-semibold tracking-wide">{tab.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
