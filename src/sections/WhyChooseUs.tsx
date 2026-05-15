import { useEffect, useRef } from 'react';
import { Shield, Clock, Award, Headphones, Zap, Globe } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Zero-compromise safety protocols with full insurance coverage and regular safety audits.',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Round-the-clock operations and emergency response team always ready for urgent projects.',
  },
  {
    icon: Award,
    title: 'Certified Excellence',
    description: 'All operators are internationally certified with continuous training programs.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'Personal project manager assigned to ensure seamless communication and execution.',
  },
  {
    icon: Zap,
    title: 'Modern Fleet',
    description: 'Latest equipment from leading Chinese manufacturers with advanced technology.',
  },
  {
    icon: Globe,
    title: 'Nationwide Coverage',
    description: 'Full operational capability across all regions of Saudi Arabia.',
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-header',
        { y: 60, opacity: 0 },
        {
          y: 0,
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
        '.why-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 bg-void overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-gradient-to-b from-accent-orange/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full px-6 lg:px-12">
        {/* Section Header */}
        <div className="why-header text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-accent-orange" />
            <span className="caption text-accent-orange">05 / Why Us</span>
            <div className="w-12 h-px bg-accent-orange" />
          </div>
          <h2 className="display-large text-text-primary mb-6">
            Why <span className="text-accent-yellow">Choose Us</span>
          </h2>
          <p className="body-large text-text-secondary max-w-2xl mx-auto">
            We combine cutting-edge equipment, expert personnel, and unwavering commitment 
            to deliver results that exceed expectations on every project.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="why-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="why-card group relative p-8 bg-surface border border-text-muted/20 hover:border-accent-orange/40 transition-all duration-500"
            >
              {/* Number */}
              <div className="absolute top-4 right-4 font-archivo text-6xl font-black text-text-muted/10 group-hover:text-accent-orange/10 transition-colors duration-500">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Icon */}
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-void border border-text-muted/20 flex items-center justify-center group-hover:border-accent-orange/40 transition-colors duration-300">
                  <reason.icon className="w-8 h-8 text-accent-orange group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>

              {/* Content */}
              <h3 className="font-archivo text-xl font-bold text-text-primary uppercase tracking-wide mb-4 group-hover:text-accent-orange transition-colors duration-300">
                {reason.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
