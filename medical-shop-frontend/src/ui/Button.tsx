import { ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

export const Button = ({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className={cn('rounded-2xl border border-cyanGlow/60 bg-cyanGlow/20 px-5 py-3 font-medium shadow-glow transition', className)} {...props} />
);
