import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Code2,
  MessageCircle,
  LucideIcon,
} from 'lucide-react';
import {
  SectionHeading,
  SectionLabel,
  SectionWrapper,
} from '../ui/SectionWrapper';

interface LinkData {
  label: string;
  handle: string;
  description: string;
  url: string;
  gradientColors: [string, string];
  icon: LucideIcon;
}

const LINKS: LinkData[] = [
  {
    label: 'GitHub',
    handle: '@MostafaMo426',
    description: 'Explore my open-source projects',
    url: 'https://github.com/MostafaMo426',
    gradientColors: ['#EA6045', '#F78166'],
    icon: Code2,
  },
  {
    label: 'LinkedIn',
    handle: 'mostafa-mohamed-00435b332',
    description: 'Connect professionally',
    url: 'https://www.linkedin.com/in/mostafa-mohamed-00435b332/',
    gradientColors: ['#0A66C2', '#378FE9'],
    icon: Briefcase,
  },
  {
    label: 'WhatsApp',
    handle: '+20 120 485 2902',
    description: 'Message me directly',
    url: 'https://wa.me/201204852902',
    gradientColors: ['#128C7E', '#25D366'],
    icon: MessageCircle,
  },
];

export const Connect: React.FC = () => {
  return (
    <SectionWrapper id="connect" className="bg-surface">
      <div className="flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel text="CONNECT" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5"
        >
          <SectionHeading text="Let's work together" align="center" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-3 text-[15px] leading-[1.7] text-text-secondary"
        >
          Whether you have a project in mind, want to collaborate,
          <br className="hidden sm:inline" /> or just want to say hello — reach
          out!
        </motion.p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {LINKS.map((link, index) => (
          <LinkCard key={link.label} data={link} delay={0.2 + index * 0.1} />
        ))}
      </div>
    </SectionWrapper>
  );
};

interface LinkCardProps {
  data: LinkData;
  delay: number;
}

const LinkCard: React.FC<LinkCardProps> = ({ data, delay }) => {
  const [hovered, setHovered] = useState(false);
  const Icon = data.icon;
  const [primaryColor, secondaryColor] = data.gradientColors;

  return (
    <motion.a
      href={data.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col items-center rounded-[20px] p-7 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flutter-blue-light"
      style={{
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        background: hovered
          ? `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`
          : 'linear-gradient(135deg, #161B22 0%, #1C2128 100%)',
        border: `1.5px solid ${hovered ? `${primaryColor}99` : '#30363D'}`,
        boxShadow: hovered
          ? `0 0 32px 2px ${primaryColor}66`
          : '0 8px 24px rgba(0, 0, 0, 0.4), 0 16px 48px rgba(1, 117, 194, 0.08)',
      }}
    >
      <div
        className="flex h-[60px] w-[60px] items-center justify-center rounded-2xl border transition-colors duration-200"
        style={{
          backgroundColor: hovered ? 'rgba(255, 255, 255, 0.2)' : '#1C2128',
          borderColor: hovered ? 'rgba(255, 255, 255, 0.3)' : '#30363D',
        }}
      >
        <Icon
          className="h-7 w-7 transition-colors duration-200"
          style={{ color: hovered ? '#FFFFFF' : primaryColor }}
          aria-hidden="true"
        />
      </div>

      <h3
        className={`mt-5 text-lg font-bold transition-colors duration-200 ${
          hovered ? 'text-white' : 'text-text-primary'
        }`}
      >
        {data.label}
      </h3>

      <p
        className="mt-1.5 text-xs font-medium transition-colors duration-200"
        style={{
          color: hovered ? 'rgba(255, 255, 255, 0.8)' : primaryColor,
        }}
      >
        {data.handle}
      </p>

      <p
        className={`mt-3 text-[13px] leading-[1.5] transition-colors duration-200 ${
          hovered ? 'text-white/75' : 'text-text-secondary'
        }`}
      >
        {data.description}
      </p>

      <span
        className="mt-5 inline-flex items-center gap-1.5 rounded-lg border px-5 py-2 text-[13px] font-semibold transition-colors duration-200"
        style={{
          backgroundColor: hovered
            ? 'rgba(255, 255, 255, 0.2)'
            : `${primaryColor}1A`,
          borderColor: hovered
            ? 'rgba(255, 255, 255, 0.4)'
            : `${primaryColor}4D`,
          color: hovered ? '#FFFFFF' : primaryColor,
        }}
      >
        <span>Visit</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </motion.a>
  );
};
