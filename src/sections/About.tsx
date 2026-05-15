import { useEffect, useRef } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  'Modern crane fleet up to 1,200 ton capacity',
  'Certified operators and rigging specialists',
  'Complete heavy transport solutions',
  'Equipment import from leading Chinese manufacturers',
  '24/7 emergency lifting services',
  'Full insurance and safety compliance',
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { x: -80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        '.about-text',
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-32 bg-void overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent-orange/5 to-transparent pointer-events-none" />

      <div className="w-full px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Column */}
          <div ref={imageRef} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src="./images/crane-1.jpg"
                alt="Heavy crane operation"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />
              {/* Accent border */}
              <div className="absolute inset-0 border border-text-muted/20" />
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-accent-orange/30 -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent-orange/10 -z-10" />

            {/* Experience badge */}
            <div className="absolute bottom-8 left-8 bg-void/90 border border-accent-orange/40 p-6">
              <div className="font-archivo text-5xl font-black text-accent-orange">15+</div>
              <div className="caption text-text-secondary mt-1">Years of Excellence</div>
            </div>
          </div>

          {/* Content Column */}
          <div ref={contentRef} className="space-y-8">
            <div className="about-text">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-px bg-accent-orange" />
                <span className="caption text-accent-orange">01 / About Us</span>
              </div>
            </div>

            <h2 className="about-text display-large text-text-primary">
              We Engineer
              <br />
              <span className="text-accent-yellow">The Impossible</span>
            </h2>

            <p className="about-text body-large text-text-secondary leading-relaxed">
              Modern Cranes Contracting Co. is a leading provider of heavy lifting solutions 
              in the Kingdom of Saudi Arabia. With over 15 years of industry experience, we 
              specialize in importing modern cranes and heavy equipment from China and operating 
              them with unmatched precision across the Kingdom's most challenging construction sites.
            </p>

            <p className="about-text text-text-secondary leading-relaxed">
              From mega infrastructure projects to precision industrial installations, our fleet 
              of over 150 cranes and 500 certified operators delivers excellence on every lift. 
              We combine cutting-edge equipment with decades of expertise to provide safe, efficient, 
              and reliable heavy lifting services.
            </p>

            {/* Capabilities List */}
            <div className="about-text space-y-3 pt-4">
              {capabilities.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 group"
                >
                  <Check className="w-5 h-5 text-accent-orange flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-text-primary/80 group-hover:text-text-primary transition-colors duration-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="about-text pt-6">
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-accent-orange text-white font-archivo font-bold text-sm uppercase tracking-wider hover:bg-accent-yellow hover:text-void transition-all duration-300 shadow-glow"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
