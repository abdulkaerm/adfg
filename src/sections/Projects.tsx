import { useEffect, useRef, useState } from 'react';
import { MapPin, Calendar, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'NEOM Infrastructure',
    location: 'NEOM, Saudi Arabia',
    year: '2024',
    category: 'Infrastructure',
    description: 'Large-scale infrastructure development for the NEOM city project, involving 50+ cranes for foundation work and structural lifting.',
    image: './images/project-1.jpg',
    stats: { cranes: 52, tons: 1200, duration: '18 months' },
  },
  {
    id: 2,
    title: 'King Abdullah Stadium',
    location: 'Jeddah, Saudi Arabia',
    year: '2023',
    category: 'Sports Facility',
    description: 'Complete stadium construction with precision steel roof truss lifting using specialized tower crane configurations.',
    image: './images/project-2.jpg',
    stats: { cranes: 24, tons: 800, duration: '24 months' },
  },
  {
    id: 3,
    title: 'Riyadh Metro Extension',
    location: 'Riyadh, Saudi Arabia',
    year: '2023',
    category: 'Transportation',
    description: 'Bridge segment lifting and heavy equipment placement for the Riyadh Metro Line 3 extension project.',
    image: './images/project-3.jpg',
    stats: { cranes: 18, tons: 650, duration: '12 months' },
  },
  {
    id: 4,
    title: 'Al Faisaliah Tower Complex',
    location: 'Riyadh, Saudi Arabia',
    year: '2022',
    category: 'Commercial',
    description: 'High-rise tower construction with glass curtain wall installation and precision material lifting to 300+ meters.',
    image: './images/project-4.jpg',
    stats: { cranes: 8, tons: 400, duration: '30 months' },
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-header',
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
        '.project-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full py-32 bg-surface overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(90deg, #FDFDFD 1px, transparent 1px), linear-gradient(#FDFDFD 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative w-full px-6 lg:px-12">
        {/* Section Header */}
        <div className="project-header mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-px bg-accent-orange" />
            <span className="caption text-accent-orange">04 / Projects</span>
          </div>
          <h2 className="display-large text-text-primary mb-6">
            Featured <span className="text-accent-yellow">Projects</span>
          </h2>
          <p className="body-large text-text-secondary max-w-2xl">
            A selection of our most prestigious projects showcasing our capability to deliver 
            excellence in heavy lifting and construction across Saudi Arabia.
          </p>
        </div>

        {/* Featured Project */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-text-muted/20">
            <div className="relative aspect-video overflow-hidden">
              <img
                src={projects[activeProject].image}
                alt={projects[activeProject].title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-void/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="caption text-accent-orange bg-void/80 px-3 py-1">
                  {projects[activeProject].category}
                </span>
              </div>
            </div>
            <div className="p-8 lg:p-12 bg-void flex flex-col justify-between">
              <div>
                <h3 className="font-archivo text-3xl lg:text-4xl font-black text-text-primary uppercase tracking-tight mb-4">
                  {projects[activeProject].title}
                </h3>

                <div className="flex items-center gap-6 mb-6 text-text-secondary">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent-orange" />
                    {projects[activeProject].location}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-accent-orange" />
                    {projects[activeProject].year}
                  </span>
                </div>

                <p className="text-text-secondary leading-relaxed mb-8">
                  {projects[activeProject].description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-surface border border-text-muted/20">
                    <div className="font-archivo text-2xl font-black text-accent-orange">
                      {projects[activeProject].stats.cranes}
                    </div>
                    <div className="caption text-text-secondary">Cranes</div>
                  </div>
                  <div className="p-4 bg-surface border border-text-muted/20">
                    <div className="font-archivo text-2xl font-black text-accent-orange">
                      {projects[activeProject].stats.tons}t
                    </div>
                    <div className="caption text-text-secondary">Max Lift</div>
                  </div>
                  <div className="p-4 bg-surface border border-text-muted/20">
                    <div className="font-archivo text-2xl font-black text-accent-orange">
                      {projects[activeProject].stats.duration}
                    </div>
                    <div className="caption text-text-secondary">Duration</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Grid */}
        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project, index) => (
            <button
              key={project.id}
              onClick={() => setActiveProject(index)}
              className={`project-card group relative aspect-[4/5] overflow-hidden border transition-all duration-500 text-left ${
                index === activeProject
                  ? 'border-accent-orange'
                  : 'border-text-muted/20 hover:border-accent-orange/40'
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="caption text-accent-orange mb-2 block">{project.category}</span>
                <h4 className="font-archivo text-lg font-bold text-text-primary uppercase tracking-wide mb-1 group-hover:text-accent-yellow transition-colors duration-300">
                  {project.title}
                </h4>
                <span className="flex items-center gap-1 text-text-secondary text-sm">
                  <MapPin className="w-3 h-3" />
                  {project.location}
                </span>
              </div>

              {/* Hover arrow */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-accent-orange flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="w-5 h-5 text-white" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
