import { useEffect, useRef } from 'react';
import { ArrowDown, Phone } from 'lucide-react';
import gsap from 'gsap';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        overlayRef.current,
        { opacity: 1 },
        { opacity: 0, duration: 1.5 }
      )
        .fromTo(
          titleRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.2 },
          '-=0.8'
        )
        .fromTo(
          subtitleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.4'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="./images/hero-crane.jpg"
          alt="Heavy Crane"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/40 to-void" />
        {/* Radial vignette */}
        <div className="absolute inset-0 bg-gradient-radial-dark" />
      </div>

      {/* Loading overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-void z-10"
      />

      {/* Content */}
      <div className="relative z-20 w-full px-6 lg:px-12 text-center">
        <div className="max-w-6xl mx-auto">
          {/* Caption */}
          <div className="mb-6 overflow-hidden">
            <p className="caption text-accent-orange tracking-[0.3em] animate-fade-in">
              Modern Cranes Contracting Co.
            </p>
          </div>

          {/* Main Title */}
          <div className="overflow-hidden mb-8">
            <h1
              ref={titleRef}
              className="display-massive text-text-primary"
              style={{ fontSize: 'clamp(2.5rem, 12vw, 10rem)' }}
            >
              HEAVY
              <br />
              <span className="text-accent-yellow">LIFT</span>
            </h1>
          </div>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="body-large text-text-secondary max-w-2xl mx-auto mb-12"
          >
            Premium heavy lifting solutions for the most demanding construction
            projects across the Kingdom of Saudi Arabia. We don't just lift — we
            engineer the impossible.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+966500000000"
              className="flex items-center gap-3 px-8 py-4 bg-accent-orange text-white font-archivo font-bold text-sm uppercase tracking-wider hover:bg-accent-yellow hover:text-void transition-all duration-300 shadow-glow"
            >
              <Phone className="w-5 h-5" />
              Get a Quote
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-3 px-8 py-4 border border-text-primary/30 text-text-primary font-archivo font-bold text-sm uppercase tracking-wider hover:border-accent-orange hover:text-accent-orange transition-all duration-300"
            >
              Our Services
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent z-20" />

      {/* Decorative lines */}
      <div className="absolute bottom-20 left-6 lg:left-12 z-20">
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-accent-orange/50 to-accent-orange" />
      </div>
      <div className="absolute bottom-20 right-6 lg:right-12 z-20">
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-accent-orange/50 to-accent-orange" />
      </div>
    </section>
  );
}
