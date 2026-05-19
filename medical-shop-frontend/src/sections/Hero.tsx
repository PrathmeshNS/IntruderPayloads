import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { HeroScene } from '@/3d/HeroScene';
import { Button } from '@/ui/Button';

export const Hero = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if(titleRef.current) gsap.fromTo(titleRef.current,{textShadow:'0 0 0px #06B6D4'},{textShadow:'0 0 18px #06B6D4',repeat:-1,yoyo:true,duration:1.8}); }, []);
  return (
  <section className="relative h-screen overflow-hidden" aria-label="hero">
    <div className="absolute inset-0"><HeroScene /></div>
    <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center">
      <motion.h1 ref={titleRef} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-black md:text-7xl">Future of <span className="text-cyanGlow">Pharmacy</span></motion.h1>
      <p className="mt-5 max-w-2xl text-slate-300">Immersive healthcare shopping with trusted medicines, intelligent discovery, and luxury UI experiences.</p>
      <div className="mt-8 flex gap-4"><Button>Explore Shop</Button><Button className="bg-transparent">Watch Demo</Button></div>
      <ArrowDown className="mt-12 animate-bounce text-cyanGlow" />
    </div>
  </section>
);
};
