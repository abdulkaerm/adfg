import { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-info',
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        '.contact-form',
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-32 bg-surface overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-accent-orange/5 to-transparent pointer-events-none" />

      <div className="relative w-full px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-accent-orange" />
            <span className="caption text-accent-orange">06 / Contact</span>
            <div className="w-12 h-px bg-accent-orange" />
          </div>
          <h2 className="display-large text-text-primary mb-6">
            Get In <span className="text-accent-yellow">Touch</span>
          </h2>
          <p className="body-large text-text-secondary max-w-2xl mx-auto">
            Ready to discuss your next heavy lifting project? Contact us today for a 
            comprehensive consultation and competitive quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 max-w-7xl mx-auto border border-text-muted/20">
          {/* Contact Info */}
          <div className="contact-info lg:col-span-2 p-8 lg:p-12 bg-void">
            <h3 className="font-archivo text-2xl font-bold text-text-primary uppercase tracking-wide mb-8">
              Contact Information
            </h3>

            <div className="space-y-6 mb-12">
              <a
                href="tel:+966500000000"
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 bg-surface border border-text-muted/20 flex items-center justify-center flex-shrink-0 group-hover:border-accent-orange/40 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-accent-orange" />
                </div>
                <div>
                  <div className="caption text-text-secondary mb-1">Phone</div>
                  <div className="text-text-primary group-hover:text-accent-orange transition-colors duration-300">
                    +966 50 000 0000
                  </div>
                </div>
              </a>

              <a
                href="mailto:info@moderncranes.sa"
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 bg-surface border border-text-muted/20 flex items-center justify-center flex-shrink-0 group-hover:border-accent-orange/40 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-accent-orange" />
                </div>
                <div>
                  <div className="caption text-text-secondary mb-1">Email</div>
                  <div className="text-text-primary group-hover:text-accent-orange transition-colors duration-300">
                    info@moderncranes.sa
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-surface border border-text-muted/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent-orange" />
                </div>
                <div>
                  <div className="caption text-text-secondary mb-1">Address</div>
                  <div className="text-text-primary">
                    Riyadh, Kingdom of Saudi Arabia
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-surface border border-text-muted/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-accent-orange" />
                </div>
                <div>
                  <div className="caption text-text-secondary mb-1">Working Hours</div>
                  <div className="text-text-primary">
                    24/7 Operations Available
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/966500000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 w-full px-6 py-4 bg-[#25D366] text-white font-archivo font-bold text-sm uppercase tracking-wider hover:bg-[#128C7E] transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <div className="contact-form lg:col-span-3 p-8 lg:p-12 bg-void">
            <h3 className="font-archivo text-2xl font-bold text-text-primary uppercase tracking-wide mb-8">
              Request a Quote
            </h3>

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center h-96 text-center">
                <div className="w-20 h-20 bg-accent-orange/20 flex items-center justify-center mb-6">
                  <Send className="w-10 h-10 text-accent-orange" />
                </div>
                <h4 className="font-archivo text-2xl font-bold text-text-primary uppercase mb-2">
                  Message Sent!
                </h4>
                <p className="text-text-secondary">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="caption text-text-secondary mb-2 block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-surface border border-text-muted/20 text-text-primary placeholder:text-text-muted focus:border-accent-orange focus:outline-none transition-colors duration-300"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="caption text-text-secondary mb-2 block">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-surface border border-text-muted/20 text-text-primary placeholder:text-text-muted focus:border-accent-orange focus:outline-none transition-colors duration-300"
                      placeholder="Company name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="caption text-text-secondary mb-2 block">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-surface border border-text-muted/20 text-text-primary placeholder:text-text-muted focus:border-accent-orange focus:outline-none transition-colors duration-300"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="caption text-text-secondary mb-2 block">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-surface border border-text-muted/20 text-text-primary placeholder:text-text-muted focus:border-accent-orange focus:outline-none transition-colors duration-300"
                      placeholder="+966 50 000 0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="caption text-text-secondary mb-2 block">
                    Service Required *
                  </label>
                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-surface border border-text-muted/20 text-text-primary focus:border-accent-orange focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                  >
                    <option value="">Select a service</option>
                    <option value="crane-operation">Crane Operation</option>
                    <option value="equipment-rental">Equipment Rental</option>
                    <option value="contracting">Contracting Services</option>
                    <option value="heavy-transport">Heavy Transport</option>
                    <option value="equipment-import">Equipment Import</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="caption text-text-secondary mb-2 block">
                    Project Details *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-surface border border-text-muted/20 text-text-primary placeholder:text-text-muted focus:border-accent-orange focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Describe your project requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-accent-orange text-white font-archivo font-bold text-sm uppercase tracking-wider hover:bg-accent-yellow hover:text-void transition-all duration-300 shadow-glow"
                >
                  <Send className="w-5 h-5" />
                  Send Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
