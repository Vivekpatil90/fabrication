import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Cog, Hammer, ShieldCheck } from "lucide-react";
import heroImg from "../assets/hero-fabrication.jpg";
import laserImg from "../assets/service-laser.jpg";
import weldImg from "../assets/service-welding.jpg";
import bendImg from "../assets/service-bending.jpg";
import { PageShell, SectionTitle } from "../components/PageShell.jsx";

const stats = [
  { v: "25+", l: "Years experience" },
  { v: "1.2K", l: "Projects delivered" },
  { v: "98%", l: "On-time rate" },
  { v: "ISO", l: "9001 certified" },
];

const services = [
  { img: laserImg, title: "Laser Cutting", desc: "Tolerances within ±0.1mm on plate up to 25mm.", icon: Flame },
  { img: weldImg, title: "MIG / TIG Welding", desc: "Certified welders for stainless, aluminum, mild steel.", icon: Hammer },
  { img: bendImg, title: "CNC Bending", desc: "400-ton press brake for complex multi-axis forms.", icon: Cog },
];

export default function Home() {
  return (
    <PageShell>
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Metal fabrication workshop with sparks" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-background/95 to-background/70" />
          <div className="absolute inset-0 grid-pattern opacity-30" />
        </div>

        <div className="relative container mx-auto px-6 py-24">
          <motion.span
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase"
          >
            <Flame className="w-3.5 h-3.5" /> Forging Since 1998
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 max-w-4xl text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95]"
          >
            Built from <span className="text-gradient-ember">steel</span>.<br />
            Engineered for legacy.
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-6 max-w-xl text-lg text-foreground/80">
            Heavy-duty metal fabrication for industrial plants, architects and engineers
            who refuse to compromise on tolerance, finish, or deadlines.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact" className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-gradient-ember text-primary-foreground font-semibold shadow-ember hover:scale-105 transition-transform">
              Request a Quote <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/projects" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-border bg-background/40 backdrop-blur-md font-semibold hover:border-primary hover:text-primary transition-colors">
              View Our Work
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-border bg-card/50">
        <div className="container mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div key={s.l} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-gradient-ember">{s.v}</div>
              <div className="mt-2 text-sm text-muted-foreground tracking-wider uppercase">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-24">
        <SectionTitle eyebrow="Capabilities" title="Heavy metal, handled with precision." sub="Three core disciplines, one continuous workflow — from raw plate to finished assembly under one roof." />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-elegant"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={s.img} alt={s.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <s.icon className="w-7 h-7 text-primary mb-3" />
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                <Link to="/services" className="mt-4 inline-flex items-center text-sm text-primary font-semibold gap-2 hover:gap-3 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 pb-24">
        <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-10 md:p-16">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <ShieldCheck className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-3xl md:text-4xl font-bold max-w-xl">Have a blueprint? We'll quote it in 24 hours.</h3>
              <p className="mt-3 text-muted-foreground max-w-lg">Send specs, drawings or a rough sketch — our engineers respond within one business day.</p>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-md bg-gradient-ember text-primary-foreground font-semibold shadow-ember hover:scale-105 transition-transform whitespace-nowrap">
              Start a Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
