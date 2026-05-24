
import React, { useEffect, useState, Suspense } from 'react';
import { motion, useInView } from 'framer-motion';
import dynamic from 'next/dynamic';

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
  FaShieldAlt,
  FaCheckCircle,
  FaReact,
  FaMobileAlt,
  FaBriefcase,
  FaUsers,
  FaUser,
  FaBuilding,
  FaCheck,
} from 'react-icons/fa';
import servicesMetricsData from '@/data/services.json';

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties; className?: string }>> = {
  FaShieldAlt: FaShieldAlt,
  FaCheckCircle: FaCheckCircle,
  FaReact: FaReact,
  FaMobileAlt: FaMobileAlt,
  FaBriefcase: FaBriefcase,
  FaUsers: FaUsers,
  FaUser: FaUser,
  FaBuilding: FaBuilding,
  FaCheck: FaCheck,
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
    <motion.div
      className="h-full flex flex-col fm-motion"
      initial={{ opacity: 0, y: 40 }}
      animate={isGridInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div className='h-full group fm-hover'  whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}>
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
                <motion.div
                  className="mb-1 fm-motion"
                  initial={{ opacity: 0, scale: 0.3 }}
                  animate={isGridInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: delay + 0.2 }}
                >
                  <IconComponent size={32} style={{ color }} />
                </motion.div>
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
                  <motion.span
                    key={i}
                    className="px-2 py-1 text-xs font-medium rounded-full border"
                    style={{ backgroundColor: `${color}20`, borderColor: `${color}40`, color }}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={isGridInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: delay + 0.3 + i * 0.04 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            )}
          </div>
        </BorderGlow>
      </motion.div>
    </motion.div>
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
    <motion.div
      className="h-full fm-motion"
      initial={{ opacity: 0, y: 30 }}
      animate={isGridInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div className="fm-hover" whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}>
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
          <div className="flex items-center justify-between p-6 h-full">
            <div className="h-full">
              <motion.p
                className="text-3xl font-bold mb-2 tabular-nums"
                style={{ color }}
                initial={{ opacity: 0 }}
                animate={isGridInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: delay + 0.1 }}
              >
                {displayValue}
              </motion.p>
              <p className="text-gray-300 text-md mb-2">
                <ScrollReveal delay={0.25}>{label}</ScrollReveal>
              </p>
            </div>
            {IconComponent && (
              <motion.div
                className="ml-4 flex justify-center fm-motion"
                initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
                animate={isGridInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{ duration: 0.5, delay: delay + 0.15, type: 'spring', stiffness: 200 }}
              >
                <IconComponent size={32} style={{ color }} />
              </motion.div>
            )}
          </div>
        </BorderGlow>
      </motion.div>
    </motion.div>
  );
};

export const ServicesAndMetrics: React.FC = () => {
  const { services, metrics } = servicesMetricsData;

  const servicesGridRef = React.useRef(null);
  const metricsGridRef = React.useRef(null);
  const isServicesInView = useInView(servicesGridRef, { once: false, amount: 0.1 });
  const isMetricsInView = useInView(metricsGridRef, { once: false, amount: 0.1 });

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

        {/* Services Section */}
        <div className="mb-20">
          <motion.div
            className="text-start mb-12 flex flex-col justify-center items-start"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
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
          </motion.div>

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

        {/* Metrics Section */}
        <div>
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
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
          </motion.div>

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
