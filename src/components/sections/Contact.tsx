import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  User,
  LucideIcon,
} from 'lucide-react';
import {
  SectionHeading,
  SectionLabel,
  SectionWrapper,
} from '../ui/SectionWrapper';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAILJS_SERVICE_ID = 'service_lvq850c';
const EMAILJS_TEMPLATE_ID = 'template_ms2skan';
const EMAIL_REGEX = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;

export const Contact: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();

    if (!name) {
      nextErrors.name = 'Please enter your name';
    }
    if (!email) {
      nextErrors.email = 'Please enter your email';
    } else if (!EMAIL_REGEX.test(email)) {
      nextErrors.email = 'Please enter a valid email address';
    }
    if (!subject) {
      nextErrors.subject = 'Please enter a subject';
    }
    if (!message) {
      nextErrors.message = 'Please enter a message';
    } else if (message.length < 10) {
      nextErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    setErrorMessage(null);

    try {
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as
        | string
        | undefined;
      if (!publicKey) {
        throw new Error('Missing VITE_EMAILJS_PUBLIC_KEY');
      }

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        },
        { publicKey },
      );

      setStatus('success');
      setValues({ name: '', email: '', subject: '', message: '' });
      setErrors({});

      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setStatus('idle');
      }, 3000);
    } catch {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
    }
  };

  const isLoading = status === 'loading';
  const isSuccess = status === 'success';

  return (
    <SectionWrapper id="contact">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[4fr_6fr] lg:gap-16">
        {/* Left: Info Panel */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel text="CONTACT" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5"
          >
            <SectionHeading text="Say hello 👋" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-[15px] leading-[1.75] text-text-secondary"
          >
            Have a project or an opportunity? I&apos;d love to hear from you.
            Fill out the form and I&apos;ll get back to you as soon as possible.
          </motion.p>

          <div className="mt-8 space-y-4">
            <ContactDetail
              icon={Mail}
              label="EMAIL"
              value="safymo81@gmail.com"
              href="mailto:safymo81@gmail.com"
              delay={0.3}
            />
            <ContactDetail
              icon={MapPin}
              label="LOCATION"
              value="Egypt 🇪🇬"
              delay={0.4}
            />
          </div>
        </div>

        {/* Right: Form Panel */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="rounded-3xl border border-border bg-card-gradient p-5 shadow-card sm:p-9"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <GlowField
              id="contact-name"
              label="Your Name"
              placeholder="Mostafa Mohamed"
              icon={User}
              value={values.name}
              onChange={(v) => handleChange('name', v)}
              error={errors.name}
              delay={0.15}
            />

            <GlowField
              id="contact-email"
              label="Your Email Address"
              placeholder="name@example.com"
              type="email"
              icon={Mail}
              value={values.email}
              onChange={(v) => handleChange('email', v)}
              error={errors.email}
              delay={0.2}
            />

            <GlowField
              id="contact-subject"
              label="Subject"
              placeholder="Project collaboration / Opportunity..."
              icon={FileText}
              value={values.subject}
              onChange={(v) => handleChange('subject', v)}
              error={errors.subject}
              delay={0.25}
            />

            <GlowField
              id="contact-message"
              label="Message"
              placeholder="Tell me about your project..."
              icon={MessageSquare}
              multiline
              rows={5}
              value={values.message}
              onChange={(v) => handleChange('message', v)}
              error={errors.message}
              delay={0.3}
            />

            {errorMessage && status === 'error' && (
              <div
                role="alert"
                className="flex items-center gap-2.5 rounded-[10px] border border-red-400/40 bg-red-400/12 px-4 py-3 text-[13px] font-medium text-red-400"
              >
                <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="pt-2"
            >
              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className="flex h-[52px] w-full items-center justify-center gap-2.5 rounded-xl text-[15px] font-semibold tracking-[0.2px] text-white transition-all duration-250 hover:shadow-blue-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flutter-blue-light disabled:cursor-default"
                style={{
                  background: isSuccess
                    ? 'linear-gradient(90deg, #128C7E 0%, #25D366 100%)'
                    : 'linear-gradient(90deg, #0175C2 0%, #54C5F8 100%)',
                }}
              >
                {isLoading ? (
                  <Loader2
                    className="h-[22px] w-[22px] animate-spin"
                    aria-label="Sending message"
                  />
                ) : isSuccess ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    <span>Message Sent! 🎉</span>
                  </>
                ) : (
                  <>
                    <Send className="h-[18px] w-[18px]" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

interface ContactDetailProps {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  delay: number;
}

const ContactDetail: React.FC<ContactDetailProps> = ({
  icon: Icon,
  label,
  value,
  href,
  delay,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay }}
      className="flex items-center gap-4"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-gradient shadow-blue-glow">
        <Icon className="h-5 w-5 text-white" aria-hidden="true" />
      </div>
      <div>
        <div className="text-[11px] font-semibold tracking-[1px] text-text-muted">
          {label}
        </div>
        {href ? (
          <a
            href={href}
            className="text-sm font-medium text-text-primary transition-colors hover:text-flutter-blue-light focus-visible:outline-none focus-visible:text-flutter-blue-light"
          >
            {value}
          </a>
        ) : (
          <div className="text-sm font-medium text-text-primary">{value}</div>
        )}
      </div>
    </motion.div>
  );
};

interface GlowFieldProps {
  id: string;
  label: string;
  placeholder: string;
  icon: LucideIcon;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  multiline?: boolean;
  rows?: number;
  delay: number;
}

const GlowField: React.FC<GlowFieldProps> = ({
  id,
  label,
  placeholder,
  icon: Icon,
  value,
  onChange,
  error,
  type = 'text',
  multiline = false,
  rows = 1,
  delay,
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay }}
    >
      <label
        htmlFor={id}
        className={`mb-1.5 block text-[13px] font-medium transition-colors ${
          error
            ? 'text-red-400'
            : focused
              ? 'text-flutter-blue-light'
              : 'text-text-muted'
        }`}
      >
        {label}
      </label>

      <div
        className={`relative rounded-xl transition-shadow duration-200 ${
          focused && !error ? 'shadow-blue-glow' : ''
        }`}
      >
        <Icon
          aria-hidden="true"
          className={`pointer-events-none absolute left-3.5 h-[18px] w-[18px] transition-colors ${
            multiline ? 'top-3.5' : 'top-1/2 -translate-y-1/2'
          } ${
            error
              ? 'text-red-400'
              : focused
                ? 'text-flutter-blue-light'
                : 'text-text-muted'
          }`}
        />

        {multiline ? (
          <textarea
            id={id}
            rows={rows}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={`w-full rounded-xl bg-surface-elevated py-3 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:outline-none transition-colors ${
              error
                ? 'border-2 border-red-400'
                : focused
                  ? 'border-2 border-flutter-blue-light'
                  : 'border border-border'
            }`}
          />
        ) : (
          <input
            id={id}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={`w-full rounded-xl bg-surface-elevated py-3 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:outline-none transition-colors ${
              error
                ? 'border-2 border-red-400'
                : focused
                  ? 'border-2 border-flutter-blue-light'
                  : 'border border-border'
            }`}
          />
        )}
      </div>

      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-red-400">
          {error}
        </p>
      )}
    </motion.div>
  );
};
