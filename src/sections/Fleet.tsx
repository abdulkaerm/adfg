import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Gauge, Maximize, Weight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const fleet = [
  {
    id: 1,
    name: 'All-Terrain Mobile Crane',
    model: 'XCMG XCA500',
    capacity: '500 Ton',
    boom: '84m Main Boom',
    image: './images/crane-1.jpg',
    specs: ['Max Load: 500t', 'Boom Length: 84m', 'Jib: 63m', 'Engine: Mercedes-Benz'],
  },
  {
    id: 2,
    name: 'Tower Crane',
    model: 'XCMG XGT8020-25S',
    capacity: '25 Ton',
    boom: '80m Jib Length',
    image: './images/crane-2.jpg',
    specs: ['Max Load: 25t', 'Jib: 80m', 'Tip Load: 2.0t', 'Free Standing: 70m'],
  },
  {
    id: 3,
    name: 'Crawler Crane',
    model: 'SANY SCC8000A',
    capacity: '800 Ton',
    boom: '120m Main Boom',
    image: './images/crane-3.jpg',
    specs: ['Max Load: 800t', 'Boom: 120m', 'Luffing Jib: 108m', 'Track Width: 13.6m'],
  },
  {
    id: 4,
    name: 'Hydraulic Truck Crane',
    model: 'XCMG XCT220',
    capacity: '220 Ton',
    boom: '68m Main Boom',
    image: './images/crane-4.jpg',
    specs: ['Max Load: 220t', 'Boom: 68m', 'Jib: 36m', '5-Axle Carrier'],
  },
];

export default function Fleet() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.fleet-header',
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % fleet.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + fleet.length) % fleet.length);

  const current = fleet[currentSlide];

  return (
    <section
      id="fleet"
      ref={sectionRef}
      className="relative w-full py-32 bg-void overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-accent-yellow/5 to-transparent pointer-events-none" />

      <div className="relative w-full px-6 lg:px-12">
        {/* Section Header */}
        <div className="fleet-header flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-px bg-accent-orange" />
              <span className="caption text-accent-orange">03 / Our Fleet</span>
            </div>
            <h2 className="display-large text-text-primary">
              Heavy <span className="text-accent-yellow">Equipment</span>
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-4 mt-6 lg:mt-0">
            <button
              onClick={prevSlide}
              className="p-4 border border-text-muted/30 text-text-primary hover:border-accent-orange hover:text-accent-orange transition-all duration-300"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="p-4 border border-text-muted/30 text-text-primary hover:border-accent-orange hover:text-accent-orange transition-all duration-300"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Fleet Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-text-muted/20">
          {/* Image */}
          <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden bg-surface">
            <img
              src={current.image}
              alt={current.name}
              className="w-full h-full object-cover transition-opacity duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />

            {/* Slide counter */}
            <div className="absolute bottom-6 left-6 flex items-center gap-4">
              <span className="font-archivo text-6xl font-black text-text-primary/20">
                {String(currentSlide + 1).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="p-8 lg:p-12 bg-surface flex flex-col justify-between">
            <div>
              <h3 className="font-archivo text-3xl lg:text-4xl font-black text-text-primary uppercase tracking-tight mb-2">
                {current.name}
              </h3>
              <p className="caption text-accent-orange mb-8">{current.model}</p>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-void border border-text-muted/20 text-center">
                  <Weight className="w-6 h-6 text-accent-orange mx-auto mb-2" />
                  <div className="font-archivo text-lg font-bold text-text-primary">
                    {current.capacity}
                  </div>
                  <div className="caption text-text-secondary">Capacity</div>
                </div>
                <div className="p-4 bg-void border border-text-muted/20 text-center">
                  <Maximize className="w-6 h-6 text-accent-orange mx-auto mb-2" />
                  <div className="font-archivo text-lg font-bold text-text-primary">
                    {current.boom}
                  </div>
                  <div className="caption text-text-secondary">Reach</div>
                </div>
                <div className="p-4 bg-void border border-text-muted/20 text-center">
                  <Gauge className="w-6 h-6 text-accent-orange mx-auto mb-2" />
                  <div className="font-archivo text-lg font-bold text-text-primary">
                    Premium
                  </div>
                  <div className="caption text-text-secondary">Class</div>
                </div>
              </div>

              {/* Specs */}
              <div className="space-y-3 mb-8">
                {current.specs.map((spec, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 border-b border-text-muted/10"
                  >
                    <span className="text-text-secondary text-sm">{spec}</span>
                    <div className="w-2 h-2 bg-accent-orange" />
                  </div>
                ))}
              </div>
            </div>

            {/* Slide Indicators */}
            <div className="flex items-center gap-2">
              {fleet.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1 transition-all duration-300 ${
                    index === currentSlide
                      ? 'w-12 bg-accent-orange'
                      : 'w-6 bg-text-muted/30 hover:bg-text-muted/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
