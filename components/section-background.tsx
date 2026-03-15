'use client';

import { motion } from 'framer-motion';
import { GridPattern } from '@/components/ui/grid-pattern';

interface SectionBackgroundProps {
  variant?: 'default' | 'hero';
}

export const SectionBackground = ({ variant = 'default' }: SectionBackgroundProps) => {
  if (variant === 'hero') {
    return (
      <>
        <GridPattern
          width={30}
          height={30}
          x={-1}
          y={-1}
          className="opacity-40 [mask-image:radial-gradient(400px_circle_at_center,white,transparent)]"
        />
        <motion.div
          className="absolute inset-0 opacity-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1.2 }}
        >
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.25, 0.35, 0.25],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.05, 1, 1.05],
              opacity: [0.25, 0.35, 0.25],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.3,
            }}
            className="absolute top-40 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"
          />
        </motion.div>
      </>
    );
  }

  return (
    <>
      <GridPattern
        width={40}
        height={40}
        x={-1}
        y={-1}
        className="opacity-35"
      />
      <motion.div
        className="absolute inset-0 opacity-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          animate={{
            scale: [1, 1.02, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-20 -left-32 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.02, 1, 1.02],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.4,
          }}
          className="absolute -bottom-20 -right-32 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"
        />
      </motion.div>
    </>
  );
};
