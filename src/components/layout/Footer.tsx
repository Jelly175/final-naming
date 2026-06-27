import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/constants';
import { MessageCircle, Mail, Share2 } from 'lucide-react';

const footerLinks = {
  Product: [
    { href: '/assessment', label: 'Start Assessment' },
    { href: '#packages', label: 'Packages' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#faq', label: 'FAQ' },
  ],
  Account: [
    { href: '/login', label: 'Login' },
    { href: '/dashboard', label: 'My Dashboard' },
    { href: '/dashboard/reports', label: 'My Reports' },
    { href: '/dashboard/support', label: 'Support' },
  ],
  Legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/refund', label: 'Refund Policy' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-primary text-white/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <p className="font-heading text-2xl text-white mb-3">
              Find<span className="text-accent">Baby</span>Names
            </p>
            <p className="text-sm leading-relaxed mb-4">
              Personalized baby naming recommendations rooted in Vedic tradition, meaning, and your family&apos;s unique story.
            </p>
            <div className="flex gap-3">
              <a href={`https://wa.me/${SITE_CONFIG.whatsapp}`} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors" aria-label="WhatsApp">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors" aria-label="Email">
                <Mail className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors" aria-label="Social">
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs">&copy; {new Date().getFullYear()} FindBabyNames. All rights reserved.</p>
          <p className="text-xs">Made with love for Indian families</p>
        </div>
      </div>
    </footer>
  );
}
