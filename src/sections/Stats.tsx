import { useEffect, useRef, useState } from 'react';
import { Construction, Award, Users, Building2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    icon: Construction,
    value: 150,
    suffix: '+',
    label: 'Cranes in Fleet',
  },
  {
    icon: Building2,
    value: 350,
    suffix: '+',
    label: 'Projects Completed',
  },
  {
    icon: Award,
    value: 15,
    suffix: '+',
    label: 'Years Experience',
  },
  {
    icon: Users,
    value: 500,
    suffix: '+',
    label: 'Expert Operators',
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: value,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => setCount(Math.round(obj.val)),
        });
      },
    });

    return () => trigger.kill();
  }, [value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stat-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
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
      className="relative w-full py-24 bg-void"
    >
      <div className="w-full px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card group relative p-8 lg:p-10 bg-surface border border-text-muted/20 hover:border-accent-orange/40 transition-all duration-500"
            >
              {/* Accent corner */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-accent-orange/0 group-hover:border-accent-orange/60 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-accent-orange/0 group-hover:border-accent-orange/60 transition-all duration-500" />

              <stat.icon className="w-8 h-8 text-accent-orange mb-6 group-hover:scale-110 transition-transform duration-300" />

              <div className="font-archivo text-4xl lg:text-5xl font-black text-text-primary mb-2 tracking-tight">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>

              <p className="caption text-text-secondary">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
