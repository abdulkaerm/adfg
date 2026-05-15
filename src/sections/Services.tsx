import { useEffect, useRef } from 'react';
import { Construction, Truck, HardHat, Ship, Clock, Shield, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Construction,
    title: 'Crane Operation',
    description:
      'Expert crane operation services with certified operators for all types of heavy lifting projects. Our fleet includes mobile cranes, tower cranes, and crawler cranes up to 1,200 ton capacity.',
    features: ['Mobile Cranes', 'Tower Cranes', 'Crawler Cranes'],
  },
  {
    icon: Truck,
    title: 'Heavy Equipment Rental',
    description:
      'Comprehensive rental solutions for heavy machinery and equipment. Flexible rental terms with full maintenance and operator support included.',
    features: ['Short-term Rental', 'Long-term Contracts', 'Full Maintenance'],
  },
  {
    icon: HardHat,
    title: 'Contracting Services',
    description:
      'End-to-end contracting solutions for construction projects. From planning to execution, we deliver projects on time and within budget.',
    features: ['Project Management', 'Site Preparation', 'Structural Work'],
  },
  {
    icon: Ship,
    title: 'Heavy Transport',
    description:
      'Specialized heavy transport services for oversized and overweight cargo. Route planning, permits, and escort vehicles included.',
    features: ['Oversized Cargo', 'Route Planning', 'Permit Handling'],
  },
  {
    icon: Clock,
    title: 'Equipment Import',
    description:
      'Direct import of premium cranes and heavy equipment from leading Chinese manufacturers. Quality assured with full documentation and warranty.',
    features: ['Direct from China', 'Quality Assurance', 'Full Documentation'],
  },
  {
    icon: Shield,
    title: 'Safety & Compliance',
    description:
      'Industry-leading safety standards and regulatory compliance. All operations follow international safety protocols with comprehensive insurance coverage.',
    features: ['Safety Training', 'Risk Assessment', 'Full Insurance'],
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-card',
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full py-32 bg-surface overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #FDFDFD 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative w-full px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-accent-orange" />
            <span className="caption text-accent-orange">02 / Services</span>
            <div className="w-12 h-px bg-accent-orange" />
          </div>
          <h2 className="display-large text-text-primary mb-6">
            Our <span className="text-accent-yellow">Capabilities</span>
          </h2>
          <p className="body-large text-text-secondary max-w-2xl mx-auto">
            Comprehensive heavy lifting and construction solutions tailored to meet the demands 
            of Saudi Arabia's most ambitious projects.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group relative p-8 bg-void border border-text-muted/20 hover:border-accent-orange/40 transition-all duration-500"
            >
              {/* Hover accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-accent-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              {/* Icon */}
              <div className="mb-6 p-4 bg-surface border border-text-muted/20 inline-block group-hover:border-accent-orange/40 transition-colors duration-300">
                <service.icon className="w-8 h-8 text-accent-orange group-hover:scale-110 transition-transform duration-300" />
              </div>

              {/* Title */}
              <h3 className="font-archivo text-xl font-bold text-text-primary uppercase tracking-wide mb-4 group-hover:text-accent-orange transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-text-secondary leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, fIndex) => (
                  <li
                    key={fIndex}
                    className="flex items-center gap-2 text-sm text-text-secondary"
                  >
                    <div className="w-1.5 h-1.5 bg-accent-orange flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Link */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-accent-orange font-archivo font-semibold text-sm uppercase tracking-wider group-hover:gap-4 transition-all duration-300"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
