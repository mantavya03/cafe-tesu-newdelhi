import type { ReactNode } from 'react';
import { motion } from 'motion/react';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function StaggerHeadline({
  text,
  as = 'h2',
  className = '',
  delayBase = 0,
}: {
  text: string;
  as?: 'h1' | 'h2';
  className?: string;
  delayBase?: number;
}) {
  const words = text.split(' ');
  const Tag = as === 'h1' ? motion.h1 : motion.h2;

  return (
    <Tag
      aria-label={text}
      className={`tesu-display-heading ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} aria-hidden="true">
          <span className="inline-block overflow-hidden align-top mr-[0.26em]">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '105%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: {
                    duration: 0.72,
                    delay: delayBase + idx * 0.055,
                    ease: EASE_OUT_EXPO,
                  },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

export function EditorialFade({
  children,
  className = '',
  delay = 0.08,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}
