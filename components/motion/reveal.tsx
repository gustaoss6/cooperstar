'use client';

import * as React from 'react';
import { motion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  delay?: number;
  once?: boolean;
  as?: 'div' | 'section' | 'article' | 'header' | 'footer';
}

export function Reveal({
  className,
  delay = 0,
  once = true,
  as = 'div',
  children,
  ...props
}: RevealProps) {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-80px' }}
      variants={variants}
      transition={{ delay }}
      className={cn(className)}
      {...(props as React.ComponentProps<typeof motion.div>)}
    >
      {children}
    </Component>
  );
}

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
export const fadeUp = variants;
