import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Download, Mail } from 'lucide-react';
import { ParticleBackground } from '../ui/ParticleBackground';
import { GradientButton } from '../ui/SectionWrapper';

const TITLES = ['Flutter & Full-Stack Developer'];
const CV_URL = 'https://shy-brook-831.linkyhost.page';

interface HeroProps {
  onContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContact }) => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedSubtitle, setDisplayedSubtitle] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const startTimer = window.setTimeout(() => setStarted(true), 600);
    const cursorTimer = window.setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(cursorTimer);
    };
  }, []);

  useEffect(() => {
    if (!started) return;
    const currentTitle = TITLES[titleIndex];
    let timer: number;

    if (!isDeleting) {
      if (charIndex < currentTitle.length) {
        timer = window.setTimeout(() => {
          const next = charIndex + 1;
          setCharIndex(next);
          setDisplayedSubtitle(currentTitle.slice(0, next));
        }, 60);
      } else {
        timer = window.setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (charIndex > 0) {
        timer = window.setTimeout(() => {
          const next = charIndex - 1;
          setCharIndex(next);
          setDisplayedSubtitle(currentTitle.slice(0, next));
        }, 32);
      } else {
        timer = window.setTimeout(() => {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % TITLES.length);
        }, 450);
      }
    }

    return () => window.clearTimeout(timer);
  }, [started, charIndex, isDeleting, titleIndex]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-hero-gradient"
    >
      {/* Radial glow behind name */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[18%] h-[400px] w-[600px] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(1, 117, 194, 0.18) 0%, transparent 70%)',
        }}
      />

      {/* Canvas particles */}
      <ParticleBackground />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 min-[360px]:px-6 md:px-12">
        <div className="flex flex-col items-center pb-14 pt-20 text-center md:items-start md:pb-20 md:pt-24 md:text-left">
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full border border-dart-teal/50 bg-dart-teal/[0.08] px-3.5 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-dart-teal" />
            <span className="text-[11px] min-[360px]:text-xs font-semibold tracking-[0.5px] text-dart-teal">
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-5 text-[32px] min-[360px]:text-[40px] sm:text-[54px] lg:text-[68px] font-extrabold leading-[1.05] tracking-[-1px] sm:tracking-[-2px] text-text-primary"
          >
            Mostafa
            <br />
            Mohamed Elsayed
          </motion.h1>

          {/* Title */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55 }}
            className="mt-3.5 text-[18px] min-[360px]:text-[22px] sm:text-[28px] font-bold tracking-[-0.5px] text-text-primary"
          >
            Computer &amp; Software Engineer
          </motion.p>

          {/* Typewriter subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-3 flex min-h-[28px] sm:min-h-[34px] items-center justify-center md:justify-start"
          >
            <span className="bg-primary-gradient bg-clip-text text-[15px] min-[360px]:text-[18px] sm:text-[24px] font-semibold tracking-[-0.3px] text-transparent">
              {displayedSubtitle}
            </span>
            <span
              aria-hidden="true"
              className={`ml-0.5 inline-block h-5 sm:h-[26px] w-[2px] rounded-sm bg-flutter-blue-light transition-opacity duration-100 ${
                showCursor ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </motion.div>

          {/* Short tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-4 text-[13px] min-[360px]:text-[14px] sm:text-base leading-[1.65] text-text-secondary"
          >
            Building cross-platform experiences — from mobile
            <br className="hidden sm:inline" /> to hardware, BLE to IoT.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 md:justify-start"
          >
            <GradientButton
              label="Download CV"
              icon={Download}
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
            />
            <GradientButton
              label="Contact Me"
              icon={Mail}
              outlined
              onClick={onContact}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="pointer-events-none absolute bottom-8 left-0 right-0 z-10 flex flex-col items-center"
      >
        <span className="text-[11px] tracking-[1.5px] text-text-muted">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-2"
        >
          <ChevronDown className="h-[22px] w-[22px] text-text-muted" aria-hidden="true" />
        </motion.div>
      </motion.div>
    </section>
  );
};
