import React, { useEffect, useState, Suspense, useRef } from 'react';
import './ServicesAndMetrics.css';
import dynamic from 'next/dynamic';
import { useInViewOnce } from '@/hooks/use-in-view-once';

const ScrollFloatText = dynamic(() => import('@/components/ScrollFloatText').then(mod => ({ default: mod.ScrollFloatText })), {
  ssr: false
});

const ScrollReveal = dynamic(() => import('@/components/ScrollReveal').then(mod => ({ default: mod.ScrollReveal })), {
  ssr: false
});

const ScrollRevealBlock = dynamic(() => import('@/components/ScrollReveal').then(mod => ({ default: mod.ScrollRevealBlock })), {
  ssr: false
});

const BorderGlow = dynamic(() => import('@/components/BorderGlow').then(mod => ({ default: mod.default })), {
  ssr: false
});
import {
  Shield,
  CheckCircle,
  Code2,
  Smartphone,
  Briefcase,
  Users,
  User,
  Building2,
  Check,
  type LucideIcon,
} from 'lucide-react';
import servicesMetricsData from '@/data/services.json';

const iconMap: Record<string, LucideIcon> = {
  FaShieldAlt: Shield,
  FaCheckCircle: CheckCircle,
  FaReact: Code2,
  FaMobileAlt: Smartphone,
  FaBriefcase: Briefcase,
  FaUsers: Users,
  FaUser: User,
  FaBuilding: Building2,
  FaCheck: Check,
};

function parseMetricValue(value: string): { num: number; suffix: string } {
  const match = value.match(/^([0-9.]+)(.*)$/);
  if (!match) return { num: 0, suffix: value };
  return { num: parseFloat(match[1]), suffix: match[2] };
}

function useCountUp(target: number, isInView: boolean, duration = 1.6) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isInView) return;
    let startTime: number | null = null;
    const isDecimal = !Number.isInteger(target);
    const raf = requestAnimationFrame(function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      setCount(isDecimal ? Math.round(current * 10) / 10 : Math.round(current));
      if (progress < 1) requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [isInView, target, duration]);
  return count;
}

interface ServiceCardProps {
  title: string;
  description: string;
  technologies?: string;
  color: string;
  icon?: string;
  index: number;
  isGridInView: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, technologies, color, icon, index, isGridInView }) => {
  const IconComponent = icon ? iconMap[icon] : null;
  const delay = index * 0.12;

  return (
    <div
      className={`h-full flex flex-col fm-motion ${isGridInView ? 'fm-motion--in' : ''}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="h-full group fm-hover transition-transform duration-300 hover:scale-105">
        <BorderGlow
          edgeSensitivity={0}
          glowColor="120 100 40"
          backgroundColor="#120F17"
          borderRadius={12}
          glowRadius={20}
          glowIntensity={0.8}
          coneSpread={25}
          animated={false}
          colors={[color, `${color}80`, `${color}40`]}
          className="h-full flex flex-col"
        >
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div className="flex-1 flex flex-col">
              {IconComponent && (
                <div
                  className={`mb-1 fm-motion ${isGridInView ? 'fm-motion--in' : ''}`}
                  style={{ animationDelay: `${delay + 0.2}s` }}
                >
                  <IconComponent size={32} style={{ color }} />
                </div>
              )}
              <h3 className="text-xl font-bold text-white mb-3 mt-3">
                <ScrollFloatText text={title} />
              </h3>
              <div className="h-1 w-8 rounded-full mb-2 transition-all duration-300 group-hover:w-12" style={{ backgroundColor: color }} />
              <ScrollRevealBlock
                delay={0.15}
                className="text-gray-300 text-sm mb-2 flex-grow leading-relaxed"
              >
                {description}
              </ScrollRevealBlock>
            </div>
            {technologies && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {technologies.split(', ').map((tech, i) => (
                  <span
                    key={i}
                    className={`px-2 py-1 text-xs font-medium rounded-full border fm-motion ${isGridInView ? 'fm-motion--in' : ''}`}
                    style={{
                      backgroundColor: `${color}20`,
                      borderColor: `${color}40`,
                      color,
                      animationDelay: `${delay + 0.3 + i * 0.04}s`,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </BorderGlow>
      </div>
    </div>
  );
};

interface MetricProps {
  value: string;
  label: string;
  color: string;
  icon?: string;
  index: number;
  isGridInView: boolean;
}

const Metric: React.FC<MetricProps> = ({ value, label, color, icon, index, isGridInView }) => {
  const IconComponent = icon ? iconMap[icon] : null;
  const { num, suffix } = parseMetricValue(value);
  const count = useCountUp(num, isGridInView);
  const displayValue = `${Number.isInteger(num) ? count : count.toFixed(1)}${suffix}`;
  const delay = index * 0.15;

  return (
    <div
      className={`h-full fm-motion ${isGridInView ? 'fm-motion--in' : ''}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="fm-hover transition-transform duration-300 hover:scale-105">
        <BorderGlow
          edgeSensitivity={0}
          glowColor="120 100 40"
          backgroundColor="#120F17"
          borderRadius={12}
          glowRadius={20}
          glowIntensity={0.8}
          coneSpread={25}
          animated={false}
          colors={[color, `${color}80`, `${color}40`]}
          className="h-full"
        >
          <div className="flex h-full flex-col justify-between p-6">
            {/* Top row: label + icon */}
            <div className="mb-4 flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-gray-300">
                <ScrollReveal delay={0.25}>{label}</ScrollReveal>
              </p>
              {IconComponent && (
                <div
                  className={`ml-2 flex justify-center fm-motion ${isGridInView ? 'fm-motion--in' : ''}`}
                  style={{ animationDelay: `${delay + 0.15}s` }}
                >
                  <IconComponent size={20} style={{ color }} />
                </div>
              )}
            </div>

            {/* Main value */}
            <div className="mt-auto">
              <p
                className={`text-3xl font-bold tabular-nums fm-motion ${isGridInView ? 'fm-motion--in' : ''}`}
                style={{ color, animationDelay: `${delay + 0.1}s` }}
              >
                {displayValue}
              </p>
            </div>
          </div>
        </BorderGlow>
      </div>
    </div>
  );
};

export const ServicesAndMetrics: React.FC = () => {
  const { services, metrics } = servicesMetricsData;

  const servicesGridRef = useRef<HTMLDivElement>(null);
  const metricsGridRef = useRef<HTMLDivElement>(null);
  const isServicesInView = useInViewOnce(servicesGridRef, { amount: 0.1 });
  const isMetricsInView = useInViewOnce(metricsGridRef, { amount: 0.1 });

  return (
    <section className="py-24 relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(900px 300px at 20% 20%, rgba(16,185,129,0.14), transparent 65%), radial-gradient(800px 280px at 80% 75%, rgba(16,185,129,0.12), transparent 68%)',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 relative z-10">

        <div className="mb-20">
          <div className="text-start mb-12 flex flex-col justify-center items-start animate-fade-in [animation-fill-mode:forwards]">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white flex flex-wrap items-center gap-x-2">
              <ScrollFloatText
                segments={[
                  { text: 'My' },
                  { text: 'Services', className: 'text-gradient' },
                  { text: '.', className: 'text-white' },
                ]}
              />
            </h2>
            <p className="text-white/90 text-xl max-w-2xl mt-2">
              <ScrollReveal delay={0.15}>
                Comprehensive solutions tailored to transform your business challenges into opportunities
              </ScrollReveal>
            </p>
          </div>

          <div ref={servicesGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={0.1 + i * 0.1}>
                <div className="h-full flex flex-col">
                  <ServiceCard
                    title={service.title}
                    description={service.description}
                    technologies={service.technologies}
                    color={service.color}
                    icon={service.icon}
                    index={i}
                    isGridInView={isServicesInView}
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <div>
          <div className="text-center mb-12 animate-fade-in [animation-fill-mode:forwards]">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white flex flex-wrap items-start gap-x-2">
              <ScrollFloatText
                segments={[
                  { text: 'Key' },
                  { text: 'Metrics', className: 'text-gradient' },
                  { text: '.', className: 'text-white' },
                ]}
              />
            </h2>
            <p className="text-white/90 max-w-2xl text-xl text-start">
              <ScrollReveal delay={0.15}>
                Quantifiable results that demonstrate expertise and impact
              </ScrollReveal>
            </p>
          </div>

          <div ref={metricsGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {metrics.map((metric, i) => (
              <ScrollReveal key={metric.label} delay={0.1 + i * 0.1}>
                <div className="h-full flex flex-col">
                  <Metric 
                    value={metric.value}
                    label={metric.label}
                    color={metric.color}
                    icon={metric.icon}
                    index={i}
                    isGridInView={isMetricsInView}
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
