import { motion } from 'framer-motion';
import { meds } from '@/constants/data';
import { Button } from '@/ui/Button';
import { SectionHeader } from '@/ui/SectionHeader';

export const FeaturedMedicines = () => <section className="mx-auto max-w-7xl px-6 py-20"><SectionHeader title="Featured Medicines" subtitle="Clinically trusted & beautifully presented" /><div className="grid gap-6 md:grid-cols-3">{meds.map(m=><motion.article key={m.id} whileHover={{ y: -8, rotateX: 2, rotateY: -2 }} className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur-xl"><div className="mb-4 h-32 rounded-2xl bg-gradient-to-r from-cyanGlow/30 to-blueGlow/30"/><h3 className="font-semibold">{m.name}</h3><p className="text-sm text-slate-300">{m.category} • ⭐ {m.rating}</p><p className="my-3 text-cyanGlow">${m.price}</p><Button className="w-full">Add to Cart</Button></motion.article>)}</div></section>;
