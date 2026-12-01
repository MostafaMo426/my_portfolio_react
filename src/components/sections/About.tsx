import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Bluetooth,
  Brain,
  Code2,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  MapPin,
  Smartphone,
  X,
  LucideIcon,
} from 'lucide-react';
import {
  SectionHeading,
  SectionLabel,
  SectionWrapper,
} from '../ui/SectionWrapper';

interface SkillBarData {
  name: string;
  level: number;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

const SKILLS: SkillBarData[] = [
  { name: 'Flutter & Cross-Platform (iOS/Android)', level: 0.95, color: '#54C5F8' },
  { name: 'Dart & TypeScript', level: 0.93, color: '#0175C2' },
  { name: 'Next.js, React & Tailwind CSS', level: 0.9, color: '#00B4AB' },
  { name: 'Supabase, PostgreSQL & RLS/RBAC', level: 0.9, color: '#2EA043' },
  { name: 'BLE, Nearby Connections & Wi-Fi Direct', level: 0.88, color: '#6E40C9' },
  { name: 'TCP Sockets & Offline P2P Protocols', level: 0.88, color: '#512BD4' },
  { name: 'REST APIs & .NET Backend', level: 0.86, color: '#F57C00' },
  { name: 'Modern Tools', level: 0.92, color: '#F05133' },
];

const CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    icon: Code2,
    skills: ['Dart', 'TypeScript', 'JavaScript', 'Python'],
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    skills: [
      'Flutter',
      'Cross-Platform iOS & Android',
      'Provider',
      'Dio',
      'Clean Architecture',
    ],
  },
  {
    title: 'Web',
    icon: Globe,
    skills: [
      'Next.js',
      'React',
      'Tailwind CSS',
      'shadcn/ui',
      'Framer Motion',
      'Zod',
      'React Hook Form',
      'i18n (AR/EN)',
    ],
  },
  {
    title: 'Backend & Databases',
    icon: Database,
    skills: [
      'Supabase',
      'PostgreSQL',
      'Row-Level Security',
      'Firebase',
      'REST APIs',
      '.NET REST API',
      'JWT',
      'Docker',
    ],
  },
  {
    title: 'Hardware & IoT',
    icon: Cpu,
    skills: [
      'BLE',
      'Google Nearby Connections API',
      'Wi-Fi Direct',
      'TCP Sockets',
      'Arduino',
      'TinyML',
    ],
  },
  {
    title: 'Tools',
    icon: Brain,
    skills: ['Git', 'GitHub', 'Vercel', 'Google Gemini API'],
  },
];

const DETAIL_CHIPS: { icon: LucideIcon; label: string }[] = [
  { icon: MapPin, label: 'Egypt' },
  { icon: Code2, label: 'Full-Stack & Mobile' },
  { icon: Bluetooth, label: 'Specializing in BLE' },
  { icon: Cpu, label: 'IoT & Hardware' },
];

function isSkillHighlighted(skillName: string, selectedChip: string | null): boolean {
  if (!selectedChip) return false;
  const chip = selectedChip.toLowerCase();
  const skill = skillName.toLowerCase();

  if (chip === 'dart' || chip === 'typescript' || chip === 'javascript' || chip === 'python') {
    return skill.includes('dart') || skill.includes('typescript');
  }
  if (
    chip === 'flutter' ||
    chip.includes('cross-platform') ||
    chip === 'provider' ||
    chip === 'dio' ||
    chip.includes('clean architecture')
  ) {
    return skill.includes('flutter') || skill.includes('cross-platform');
  }
  if (
    chip.includes('next.js') ||
    chip === 'react' ||
    chip.includes('tailwind') ||
    chip.includes('shadcn') ||
    chip.includes('framer') ||
    chip === 'zod' ||
    chip.includes('hook form') ||
    chip.includes('i18n')
  ) {
    return skill.includes('next.js') || skill.includes('react');
  }
  if (
    chip.includes('supabase') ||
    chip.includes('postgresql') ||
    chip.includes('security') ||
    chip === 'firebase' ||
    chip.includes('rest') ||
    chip === 'jwt' ||
    chip === 'docker'
  ) {
    return (
      skill.includes('supabase') ||
      skill.includes('postgresql') ||
      skill.includes('rest')
    );
  }
  if (
    chip === 'ble' ||
    chip.includes('nearby') ||
    chip.includes('wi-fi') ||
    chip.includes('arduino') ||
    chip.includes('tinyml')
  ) {
    return skill.includes('ble') || skill.includes('nearby');
  }
  if (chip.includes('tcp') || chip.includes('sockets')) {
    return skill.includes('tcp') || skill.includes('p2p');
  }
  if (
    chip === 'git' ||
    chip === 'github' ||
    chip === 'vercel' ||
    chip.includes('gemini')
  ) {
    return skill.includes('tools') || skill.includes('ai');
  }

  return skill.includes(chip);
}

export const About: React.FC = () => {
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const toggleChip = (label: string) => {
    setSelectedChip((prev) => (prev === label ? null : label));
  };

  return (
    <SectionWrapper id="about" className="bg-surface">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5 }}
      >
        <SectionLabel text="ABOUT ME" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-5"
      >
        <SectionHeading text="Who am I?" />
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Bio Card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="rounded-[20px] border border-border bg-card-gradient p-5 shadow-card sm:p-8">
            {/* Profile Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <div
                className="h-[120px] w-[120px] overflow-hidden rounded-full border-[3px] border-flutter-blue-light/60"
                style={{
                  boxShadow: '0 0 24px 4px rgba(84, 197, 248, 0.35)',
                }}
              >
                {!imgError ? (
                  <img
                    src="/Me.jpeg"
                    alt="Mostafa Mohamed Elsayed"
                    width={120}
                    height={120}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-primary-gradient text-white">
                    <Code2 className="h-12 w-12" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Bio text */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-[15px] leading-[1.75] text-text-secondary"
            >
              Software Engineer and Computer Engineering graduate building
              cross-platform mobile apps with Flutter and full-stack web
              platforms with Next.js, TypeScript, and Supabase. Experienced in
              BLE and TCP/IP communication, offline peer-to-peer networking,
              secure database design (RLS, RBAC), and AI-assisted development,
              with strong communication skills.
            </motion.p>

            {/* Education & Certification card */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-6 rounded-[14px] border border-border bg-surface-elevated p-4"
            >
              <div className="flex items-start gap-2.5">
                <GraduationCap
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-flutter-blue-light"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-[13px] font-semibold text-text-primary">
                    B.Sc. Computer Engineering (2026)
                  </h3>
                  <p className="mt-0.5 text-xs leading-[1.4] text-text-secondary">
                    Bihira Higher Institute of Engineering and Technology
                    (Graduation Project: A+)
                  </p>
                </div>
              </div>

              <div className="my-2.5 h-px w-full bg-border" />

              <div className="flex items-start gap-2.5">
                <Award
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-dart-teal"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-[13px] font-semibold text-text-primary">
                    Certification
                  </h3>
                  <p className="mt-0.5 text-xs leading-[1.4] text-text-secondary">
                    The Complete Flutter Development Bootcamp with Dart (Udemy)
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Detail chips */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-5 flex flex-wrap gap-2.5"
            >
              {DETAIL_CHIPS.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-flutter-blue-dark/30 bg-flutter-blue-dark/[0.12] px-3 py-1.5 text-xs font-medium text-flutter-blue-light"
                >
                  <Icon className="h-[13px] w-[13px]" aria-hidden="true" />
                  <span>{label}</span>
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Right: Skill Bars + Grouped Chips */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-7"
        >
          {/* Skill Bars Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-text-primary">
              Technical Skills
            </h3>
            {selectedChip && (
              <button
                type="button"
                onClick={() => setSelectedChip(null)}
                className="inline-flex items-center gap-1 rounded-xl border border-flutter-blue-light/40 bg-flutter-blue-dark/20 px-2.5 py-1 text-[11px] font-semibold text-flutter-blue-light transition-colors hover:bg-flutter-blue-dark/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flutter-blue-light"
              >
                <span>Highlighting: {selectedChip}</span>
                <X className="h-[13px] w-[13px]" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Animated Skill Bars */}
          <div className="mt-6 space-y-3.5">
            {SKILLS.map((skill, index) => {
              const highlighted = isSkillHighlighted(skill.name, selectedChip);
              const pct = Math.round(skill.level * 100);

              return (
                <div
                  key={skill.name}
                  className="rounded-[10px] transition-all duration-300"
                  style={{
                    padding: highlighted ? '8px 12px' : '2px 4px',
                    backgroundColor: highlighted
                      ? `${skill.color}1A`
                      : 'transparent',
                    border: highlighted
                      ? `1.5px solid ${skill.color}99`
                      : '1.5px solid transparent',
                    boxShadow: highlighted
                      ? `0 0 18px 1px ${skill.color}47`
                      : 'none',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {highlighted && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: skill.color,
                            boxShadow: `0 0 6px ${skill.color}`,
                          }}
                        />
                      )}
                      <span
                        className={`text-[13px] transition-colors ${
                          highlighted
                            ? 'font-bold tracking-[0.2px] text-white'
                            : 'font-medium text-text-primary'
                        }`}
                      >
                        {skill.name}
                      </span>
                    </div>
                    <span
                      className={`tabular-nums transition-all ${
                        highlighted ? 'text-sm font-extrabold' : 'text-[13px] font-semibold'
                      }`}
                      style={{ color: skill.color }}
                    >
                      {pct}%
                    </span>
                  </div>

                  <div
                    className={`mt-1.5 w-full overflow-hidden rounded bg-border transition-all ${
                      highlighted ? 'h-2' : 'h-1.5'
                    }`}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.15 + index * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full rounded"
                      style={{
                        background: `linear-gradient(90deg, ${skill.color}, ${skill.color}${
                          highlighted ? 'E6' : '99'
                        })`,
                        boxShadow: `0 0 ${highlighted ? '12px 1px' : '6px 0px'} ${skill.color}${
                          highlighted ? 'B3' : '66'
                        }`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Skills & Technologies Grouped Chips */}
          <div className="mt-7 flex items-baseline gap-2.5">
            <h3 className="text-lg font-semibold text-text-primary">
              Skills &amp; Technologies
            </h3>
            <span className="text-xs italic text-text-muted">
              (tap to highlight)
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {CATEGORIES.map((category, catIndex) => {
              const CatIcon = category.icon;
              return (
                <div key={category.title}>
                  <div className="flex items-center gap-2">
                    <CatIcon
                      className="h-3.5 w-3.5 text-flutter-blue-light"
                      aria-hidden="true"
                    />
                    <span className="text-[13px] font-semibold tracking-[0.2px] text-text-primary">
                      {category.title}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {category.skills.map((chipLabel, chipIndex) => {
                      const isSelected = selectedChip === chipLabel;
                      return (
                        <motion.button
                          key={chipLabel}
                          type="button"
                          onClick={() => toggleChip(chipLabel)}
                          initial={{ opacity: 0, scale: 0.85 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.1 }}
                          transition={{
                            duration: 0.4,
                            delay: Math.min(
                              0.5 + catIndex * 0.05 + chipIndex * 0.025,
                              0.95,
                            ),
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-[13px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flutter-blue-light ${
                            isSelected
                              ? 'border-[1.8px] border-flutter-blue-light bg-flutter-blue-dark/35 font-bold tracking-[0.2px] text-flutter-blue-light shadow-[0_0_14px_1px_rgba(84,197,248,0.4)]'
                              : 'border border-border bg-surface-elevated font-medium text-text-secondary hover:border-flutter-blue-light/60 hover:bg-flutter-blue-dark/20 hover:text-flutter-blue-light hover:shadow-blue-glow'
                          }`}
                        >
                          {isSelected && (
                            <span className="h-1.5 w-1.5 rounded-full bg-flutter-blue-light" />
                          )}
                          <span>{chipLabel}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
