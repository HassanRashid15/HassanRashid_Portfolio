
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { ScrollFloatText } from '@/components/ScrollFloatText';
import { ScrollReveal } from '@/components/ScrollReveal';
import BorderGlow from '@/components/BorderGlow';
import { 
  FaShieldAlt, 
  FaCheckCircle, 
  FaReact, 
  FaMobileAlt,
  FaBriefcase,
  FaUsers,
  FaUser,
  FaBuilding,
  FaCheck
} from 'react-icons/fa';
import servicesMetricsData from '@/data/services.json';

interface ServiceCardProps {
    title: string;
    description: string;
    technologies?: string;
    color: string;
    icon?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, technologies, color, icon }) => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    // Map icon names to React Icon components
    const iconMap: { [key: string]: React.ComponentType<{ size?: number; style?: React.CSSProperties; className?: string }> } = {
        'FaShieldAlt': FaShieldAlt,
        'FaCheckCircle': FaCheckCircle,
        'FaReact': FaReact,
        'FaMobileAlt': FaMobileAlt,
        'FaBriefcase': FaBriefcase,
        'FaUser': FaUser,
        'FaBuilding': FaBuilding,
        'FaCheck': FaCheck
    };

    const IconComponent = icon ? iconMap[icon] : null;

    return (
        <motion.div
            ref={ref}
            className="h-full flex flex-col"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
        >
            <motion.div
                whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.3 }
                }}
            >
                <BorderGlow
                    edgeSensitivity={0}
                    glowColor="120 100 40"
                    backgroundColor="#120F17"
                    borderRadius={12}
                    glowRadius={20}
                    glowIntensity={0.8}
                    coneSpread={25}
                    animated={false}
                    colors={['#10b981', '#059669', '#047857']}
                    className="h-full flex flex-col"
                >
                    <div className="p-6 flex-1 flex flex-col">
                        {IconComponent && (
                            <motion.div
                                className="mb-4"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.6 }}
                            >
                                <IconComponent 
                                    size={32} 
                                    style={{ color }} 
                                />
                            </motion.div>
                        )}
                        <h3 className="text-xl font-bold text-white mb-2 mt-4">
                          <ScrollFloatText text={title} />
                        </h3>
                        <div className={`h-1 w-12 rounded-full mb-2 transition-all duration-300 hover:w-16`} style={{ backgroundColor: '#10b981' }}></div>
                        <p className="text-gray-300 text-sm mb-4">{description}</p>
                        {technologies && (
                            <div className="flex flex-wrap gap-1.5 mt-3">
                                {technologies.split(', ').map((tech, index) => (
                                    <span
                                        key={index}
                                        className="px-2 py-1 text-xs font-medium rounded-full border"
                                        style={{
                                            backgroundColor: '#10b98120',
                                            borderColor: '#10b98140',
                                            color: '#10b981'
                                        }}
                                    >
                                        {tech}
                                    </span>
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
}

const Metric: React.FC<MetricProps> = ({ value, label, color, icon }) => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    // Map icon names to React Icon components
    const iconMap: { [key: string]: React.ComponentType<{ size?: number; style?: React.CSSProperties; className?: string }> } = {
        'FaShieldAlt': FaShieldAlt,
        'FaCheckCircle': FaCheckCircle,
        'FaReact': FaReact,
        'FaMobileAlt': FaMobileAlt,
        'FaBriefcase': FaBriefcase,
        'FaUsers': FaUsers,
        'FaUser': FaUser,
        'FaBuilding': FaBuilding,
        'FaCheck': FaCheck
    };

    const IconComponent = icon ? iconMap[icon] : null;

    return (
        <div className="flex items-center justify-between p-6 rounded-xl shadow-lg overflow-hidden backdrop-filter backdrop-blur-sm bg-white/[0.05] group" ref={ref}>
            <div>
                <motion.p
                    className="text-2xl font-bold mb-2"
                    style={{ color }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    {value}
                </motion.p>
                
                <motion.p
                    className="text-gray-300 text-md mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {label}
                </motion.p>
            </div>
            {IconComponent && (
                <motion.div
                    className="ml-4 flex justify-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <IconComponent 
                        size={32} 
                        style={{ color }} 
                    />
                </motion.div>
            )}
        </div>
    );
};

export const ServicesAndMetrics: React.FC = () => {
    const { services, metrics } = servicesMetricsData;

    return (
        <section className="py-24 relative overflow-hidden">
            {/* Diagonal light streak effect */}
            {/* <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-blue-500/10 to-transparent transform rotate-12 scale-150"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-purple-500/10 to-transparent transform -rotate-12 scale-150"></div>
            </div> */}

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
                        <p className="text-white/90 text-xl max-w-2xl">
                            <ScrollReveal delay={0.15}>
                              Comprehensive solutions tailored to transform your business challenges into opportunities
                            </ScrollReveal>
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                        {services.map((service) => (
                            <div key={service.title} className="h-full flex flex-col">
                                <ServiceCard
                                    title={service.title}
                                    description={service.description}
                                    technologies={service.technologies}
                                    color={service.color}
                                    icon={service.icon}
                                />
                            </div>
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
                        <p className="text-white/90 max-w-2xl text-xl">
                            <ScrollReveal delay={0.15}>
                              Quantifiable results that demonstrate expertise and impact
                            </ScrollReveal>
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {metrics.map((metric) => (
                            <Metric
                                key={metric.label}
                                value={metric.value}
                                label={metric.label}
                                color={metric.color}
                                icon={metric.icon}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};