import { motion } from "framer-motion";
import { Award, Users, Factory, Leaf } from "lucide-react";
import { PageShell, SectionTitle } from "../components/PageShell.jsx";

const values = [
  { icon: Award, title: "Craftsmanship", desc: "Every weld inspected. Every cut verified. Zero shortcuts." },
  { icon: Users, title: "Partnership", desc: "We work as an extension of your engineering team." },
  { icon: Factory, title: "Capacity", desc: "60,000 sq ft facility with 24/5 production." },
  { icon: Leaf, title: "Responsibility", desc: "98% scrap recycled. Solar-assisted plant since 2021." },
];

export default function About() {
  return (
    <PageShell>
      <section className="container mx-auto px-6 py-20">
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Our Story</span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-4 text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
          Three generations of <span className="text-gradient-ember">metalworkers</span>, one obsession.
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Founded in 1998 in a single bay garage, IronForge now operates one of the most advanced fabrication facilities in the Midwest — but our standard hasn't changed: if it leaves our shop, it's the best piece of steel you'll touch this year.
        </motion.p>
      </section>

      <section className="container mx-auto px-6 pb-24 grid md:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <SectionTitle eyebrow="Mission" title="Bring back the soul of American manufacturing." />
          <p className="text-muted-foreground leading-relaxed">
            We believe great industry deserves great craftsmanship. From bridge components to architectural staircases, our team treats every piece as a signature — because it is. We invest in our people, our machines, and the long arc of getting it right.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
          {values.map((v) => (
            <div key={v.title} className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors">
              <v.icon className="w-7 h-7 text-primary mb-3" />
              <h3 className="font-semibold">{v.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{v.desc}</p>
            </div>
          ))}
        </motion.div>
      </section>
    </PageShell>
  );
}
