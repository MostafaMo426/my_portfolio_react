import React from 'react';
import { LucideIcon } from 'lucide-react';

interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  id,
  children,
  className = '',
  innerClassName = '',
}) => {
  return (
    <section id={id} className={`w-full ${className}`}>
      <div
        className={`mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-12 lg:px-20 ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
};

interface SectionLabelProps {
  text: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({ text }) => {
  return (
    <span className="inline-block rounded-full bg-primary-gradient px-4 py-1.5 text-xs font-bold tracking-[1.5px] text-white shadow-blue-glow">
      {text}
    </span>
  );
};

interface SectionHeadingProps {
  text: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  text,
  align = 'left',
}) => {
  const isCenter = align === 'center';
  return (
    <div className={`flex flex-col ${isCenter ? 'items-center text-center' : 'items-start text-left'}`}>
      <h2 className="text-[30px] font-bold tracking-[-1px] text-text-primary sm:text-[36px]">
        {text}
      </h2>
      <div className="mt-3 h-1 w-[60px] rounded-sm bg-primary-gradient" />
    </div>
  );
};

interface GradientButtonProps {
  label: string;
  icon?: LucideIcon;
  outlined?: boolean;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
}

export const GradientButton: React.FC<GradientButtonProps> = ({
  label,
  icon: Icon,
  outlined = false,
  href,
  onClick,
  target,
  rel,
}) => {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-[15px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flutter-blue-light focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer';

  const variantClasses = outlined
    ? 'border-[1.5px] border-border bg-transparent text-text-secondary hover:border-flutter-blue-light hover:bg-flutter-blue-light/10 hover:text-flutter-blue-light'
    : 'bg-primary-gradient text-white hover:shadow-blue-glow hover:brightness-105';

  const content = (
    <>
      {Icon && <Icon className="h-[18px] w-[18px]" aria-hidden="true" />}
      <span>{label}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={`${baseClasses} ${variantClasses}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseClasses} ${variantClasses}`}
    >
      {content}
    </button>
  );
};
