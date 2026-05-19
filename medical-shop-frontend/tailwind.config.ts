import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { midnight:'#020617', ink:'#071129', panel:'#0F172A', cyanGlow:'#06B6D4', blueGlow:'#3B82F6', emeraldGlow:'#10B981' },
      boxShadow: { glow:'0 0 40px rgba(6,182,212,.35)', glass:'0 12px 36px rgba(15,23,42,.45)' },
      backgroundImage: { aurora:'radial-gradient(circle at 20% 20%, rgba(6,182,212,.28), transparent 45%), radial-gradient(circle at 80% 0%, rgba(59,130,246,.25), transparent 40%)' },
      animation: { float:'float 6s ease-in-out infinite', pulseGlow:'pulseGlow 2.2s ease infinite' },
      keyframes: { float:{'0%,100%':{transform:'translateY(0)'},'50%':{transform:'translateY(-12px)'}}, pulseGlow:{'0%,100%':{boxShadow:'0 0 0 rgba(6,182,212,.0)'},'50%':{boxShadow:'0 0 26px rgba(6,182,212,.65)'}} }
    }
  },
  plugins: []
} satisfies Config;
