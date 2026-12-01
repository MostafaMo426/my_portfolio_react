import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Code2,
  ExternalLink,
  Handshake,
  Home,
  MessageSquare,
  Network,
  Star,
  LucideIcon,
} from 'lucide-react';
import {
  SectionHeading,
  SectionLabel,
  SectionWrapper,
} from '../ui/SectionWrapper';

type ProjectFilter = 'all' | 'mobile' | 'web';

interface ProjectData {
  title: string;
  subtitle: string;
  date: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  gradientColors: [string, string];
  icon: LucideIcon;
  badge?: string;
  category: Exclude<ProjectFilter, 'all'>;
}

const PROJECTS: ProjectData[] = [
  {
    title: 'Weave',
    subtitle: 'Off-Grid P2P Chat App',
    date: 'Nov 2025 – Dec 2025',
    description:
      'Fully offline P2P chat app with a serverless cluster topology and a 2-phase hybrid protocol: BLE for low-power discovery, auto-upgraded to Wi-Fi Direct (SoftAP) for high-speed transfer up to 80m range.',
    techStack: [
      'Flutter',
      'Dart',
      'Google Nearby Connections API',
      'BLE',
      'Wi-Fi Direct',
    ],
    githubUrl: 'https://github.com/MostafaMo426/Weave',
    gradientColors: ['#6E40C9', '#B067F5'],
    icon: Network,
    category: 'mobile',
  },
  {
    title: 'Lanco',
    subtitle: 'LAN Offline Chat Application',
    date: 'Dec 2025 – Jan 2026',
    description:
      '100% offline LAN chat app using raw TCP Sockets with a Host/Client architecture, automatic IP discovery, and a UTF-8 serialization layer supporting bilingual EN/AR (RTL) messaging with live connection status.',
    techStack: [
      'Flutter',
      'Dart',
      'TCP Sockets',
      'LAN',
      'P2P',
      'EN/AR (RTL)',
    ],
    githubUrl: 'https://github.com/MostafaMo426/Lanco',
    gradientColors: ['#0175C2', '#54C5F8'],
    icon: MessageSquare,
    category: 'mobile',
  },
  {
    title: 'EdgeVoice',
    subtitle: 'AI Smart Home App',
    date: 'Feb 2026 – May 2026',
    description:
      'Smart home controller connecting to an Arduino Nano 33 BLE Sense via secure BLE to toggle a 4-relay array with offline TinyML voice recognition, using JWT auth, Dio, and Provider. Graduation project, grade A+.',
    techStack: [
      'Flutter',
      'Dart',
      'BLE',
      '.NET REST API',
      'Provider',
      'TinyML',
      'Dio',
    ],
    githubUrl: 'https://github.com/MostafaMo426/EdgeVoice',
    gradientColors: ['#00B4AB', '#0080FF'],
    icon: Home,
    badge: 'A+',
    category: 'mobile',
  },
  {
    title: 'PetroProf',
    subtitle: 'B2B Rope Access Training & Manpower Platform',
    date: '2026',
    description:
      'B2B SaaS portal for IRATA rope-access training and manpower dispatch with Next.js 14, Tailwind CSS, Supabase auth and middleware, Google Gemini AI integration, Zod-validated forms, and Vercel deployment.',
    techStack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'Tailwind CSS',
      'Gemini AI',
      'Zod',
      'Vercel',
    ],
    liveDemoUrl: 'https://petroprof.vercel.app',
    gradientColors: ['#F57C00', '#FFB74D'],
    icon: Building2,
    category: 'web',
  },
  {
    title: 'RopeLink',
    subtitle: 'Industrial Manpower Marketplace',
    date: '2026',
    description:
      'Bilingual (AR/EN) B2B marketplace with a weighted matching engine, 7-stage mobilization state machine, real-time chat, and RLS/RBAC with audit triggers, verified by 62 automated tests.',
    techStack: [
      'Next.js 16',
      'React 19',
      'Supabase',
      'PostgreSQL',
      'TypeScript',
      'RLS/RBAC',
    ],
    liveDemoUrl: 'https://ropelink.vercel.app',
    gradientColors: ['#059669', '#10B981'],
    icon: Handshake,
    category: 'web',
  },
];

const FILTERS: { key: ProjectFilter; label: string; count: number }[] = [
  { key: 'all', label: 'All', count: PROJECTS.length },
  {
    key: 'mobile',
    label: 'Mobile',
    count: PROJECTS.filter((p) => p.category === 'mobile').length,
  },
  {
    key: 'web',
    label: 'Web',
    count: PROJECTS.filter((p) => p.category === 'web').length,
  },
];

const GRID_CELLS = Array.from({ length: 64 }, (_, i) => i);

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <SectionWrapper id="projects">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <SectionLabel text="PROJECTS" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-5"
      >
        <SectionHeading text="What I've built" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-3 text-[15px] leading-[1.7] text-text-secondary"
      >
        A selection of projects showcasing cross-platform mobile apps,
        full-stack web platforms, and hardware integrations.
      </motion.p>

      {/* Filter row */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="mt-9 flex flex-wrap gap-3"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {FILTERS.map((f) => {
          const isSelected = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setFilter(f.key)}
              className={`inline-flex items-center gap-2 rounded-xl px-[18px] py-2.5 text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flutter-blue-light ${
                isSelected
                  ? 'border-[1.8px] border-flutter-blue-light bg-flutter-blue-dark/35 font-bold text-flutter-blue-light shadow-[0_0_14px_1px_rgba(84,197,248,0.35)]'
                  : 'border border-border bg-surface-elevated font-medium text-text-primary hover:border-flutter-blue-light/60 hover:bg-flutter-blue-dark/15 hover:text-flutter-blue-light hover:shadow-blue-glow'
              }`}
            >
              {isSelected && (
                <span className="h-1.5 w-1.5 rounded-full bg-flutter-blue-light" />
              )}
              <span>{f.label}</span>
              <span
                className={`rounded-[10px] px-[7px] py-[2px] text-[11px] font-bold ${
                  isSelected
                    ? 'bg-flutter-blue-light/25 text-flutter-blue-light'
                    : 'bg-surface text-text-muted'
                }`}
              >
                {f.count}
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* Cards Grid */}
      <motion.div
        layout
        className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* View All Projects on GitHub */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-12 flex justify-center"
      >
        <a
          href="https://github.com/MostafaMo426"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 rounded-[14px] border-[1.5px] border-border bg-surface-elevated px-9 py-4 text-[15px] font-semibold tracking-[0.2px] text-text-secondary transition-all duration-200 hover:border-flutter-blue-light hover:bg-flutter-blue-dark/15 hover:text-flutter-blue-light hover:shadow-blue-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flutter-blue-light"
        >
          <Code2 className="h-5 w-5" aria-hidden="true" />
          <span>View All Projects on GitHub</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </motion.div>
    </SectionWrapper>
  );
};

interface ProjectCardProps {
  project: ProjectData;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [hovered, setHovered] = useState(false);
  const Icon = project.icon;
  const [primaryColor, secondaryColor] = project.gradientColors;
  const isWeb = project.category === 'web';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col overflow-hidden rounded-[20px] bg-card-gradient transition-all duration-250"
      style={{
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        border: `1.5px solid ${hovered ? `${primaryColor}99` : '#30363D'}`,
        boxShadow: hovered
          ? `0 0 32px 2px ${primaryColor}4D`
          : '0 8px 24px rgba(0, 0, 0, 0.4), 0 16px 48px rgba(1, 117, 194, 0.08)',
      }}
    >
      {/* Card Gradient Header */}
      <div
        className="relative flex h-[180px] items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
        }}
      >
        {/* Background pattern matching Flutter GridView */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-8 opacity-10"
        >
          {GRID_CELLS.map((cell) => (
            <div
              key={cell}
              className="m-[2px] aspect-square rounded-[2px] border border-white"
            />
          ))}
        </div>

        <Icon
          aria-hidden="true"
          className="relative z-10 h-16 w-16 text-white/92 transition-transform duration-250"
          style={{
            transform: hovered ? 'scale(1.12)' : 'scale(1)',
          }}
        />

        {project.badge && (
          <div
            className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-[20px] bg-[#F5A623] px-3 py-1.5 text-xs font-bold text-white"
            style={{ boxShadow: '0 0 10px rgba(245, 166, 35, 0.5)' }}
          >
            <Star className="h-3.5 w-3.5 fill-white" aria-hidden="true" />
            <span>Grade: {project.badge}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[22px] font-bold text-text-primary">
            {project.title}
          </h3>
          <span className="shrink-0 rounded-md border border-border bg-surface-elevated px-2 py-1 text-[11px] font-medium text-text-muted">
            {project.date}
          </span>
        </div>

        <p
          className="mt-1.5 text-[13px] font-semibold"
          style={{ color: primaryColor }}
        >
          {project.subtitle}
        </p>

        <p className="mt-4 flex-1 text-sm leading-[1.7] text-text-secondary">
          {project.description}
        </p>

        {/* Tech Stack Chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md px-2.5 py-1 text-[11px] font-semibold"
              style={{
                backgroundColor: `${primaryColor}1A`,
                border: `1px solid ${primaryColor}4D`,
                color: primaryColor,
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <div className="mt-6">
          {isWeb && project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[10px] px-[18px] py-2.5 text-[13px] font-semibold text-white transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flutter-blue-light"
              style={{
                background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                boxShadow: `0 0 12px ${primaryColor}59`,
              }}
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] px-[18px] py-2.5 text-[13px] font-semibold text-white transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flutter-blue-light"
                style={{
                  background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                  boxShadow: `0 0 12px ${primaryColor}59`,
                }}
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )
          )}
        </div>
      </div>
    </motion.article>
  );
};
