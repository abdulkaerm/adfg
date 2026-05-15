import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface border-t border-text-muted/20">
      <div className="w-full px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <img
              src="./images/logo.jpg"
              alt="Modern Cranes Contracting Co."
              className="h-16 w-auto object-contain"
            />
            <p className="text-text-secondary body-large">
              Premium heavy lifting and crane solutions for the most demanding construction projects across the Kingdom of Saudi Arabia.
            </p>
            <div className="flex items-center gap-2 text-accent-orange">
              <div className="w-8 h-px bg-accent-orange" />
              <span className="caption">Est. 2010</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-archivo font-bold text-lg text-text-primary uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '#hero' },
                { label: 'About Us', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Our Fleet', href: '#fleet' },
                { label: 'Projects', href: '#projects' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-text-secondary hover:text-accent-orange transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="font-archivo font-bold text-lg text-text-primary uppercase tracking-wide">
              Our Services
            </h4>
            <ul className="space-y-3 text-text-secondary">
              <li>Crane Operation</li>
              <li>Heavy Equipment Rental</li>
              <li>Contracting Services</li>
              <li>Heavy Transport</li>
              <li>Equipment Import from China</li>
              <li>Project Consultation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="font-archivo font-bold text-lg text-text-primary uppercase tracking-wide">
              Contact Us
            </h4>
            <div className="space-y-4">
              <a
                href="tel:+966500000000"
                className="flex items-center gap-3 text-text-secondary hover:text-accent-orange transition-colors duration-300"
              >
                <Phone className="w-5 h-5 text-accent-orange" />
                +966 50 000 0000
              </a>
              <a
                href="mailto:info@moderncranes.sa"
                className="flex items-center gap-3 text-text-secondary hover:text-accent-orange transition-colors duration-300"
              >
                <Mail className="w-5 h-5 text-accent-orange" />
                info@moderncranes.sa
              </a>
              <div className="flex items-start gap-3 text-text-secondary">
                <MapPin className="w-5 h-5 text-accent-orange flex-shrink-0 mt-1" />
                <span>Riyadh, Kingdom of Saudi Arabia</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-text-muted/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            &copy; {new Date().getFullYear()} Modern Cranes Contracting Co. All Rights Reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-6 py-3 bg-accent-orange text-white font-archivo font-semibold text-sm uppercase tracking-wide hover:bg-accent-yellow hover:text-void transition-all duration-300"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
