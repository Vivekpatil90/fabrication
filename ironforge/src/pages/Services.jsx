import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Hammer, Cog, Wrench, Layers, Boxes } from "lucide-react";
import { PageShell, SectionTitle } from "../components/PageShell.jsx";

const services = [
  { icon: Flame, title: "Laser Cutting", desc: "6kW fiber laser cuts mild, stainless and aluminum up to 25mm with hairline tolerance." },
  { icon: Hammer, title: "MIG / TIG Welding", desc: "AWS-certified welders for structural, sanitary and architectural applications." },
  { icon: Cog, title: "CNC Press Brake", desc: "400-ton bending capacity, 4-meter beds, multi-axis tooling for complex profiles." },
  { icon: Layers, title: "Structural Steel", desc: "Beams, columns, trusses and stair stringers — engineered, fabricated, delivered." },
  { icon: Wrench, title: "Custom Fabrication", desc: "From prototype to production: handrails, frames, enclosures, machine guards." },
  { icon: Boxes, title: "Finishing & Coating", desc: "In-house powder coat, sandblast, hot-dip galv coordination, and stainless polish." },
];

export default function Services() {
  return (
    <PageShell>
      <section className="container mx-auto px-6 py-20">
        <SectionTitle eyebrow="What we do" title="Six disciplines. One responsible team." sub="Every service runs through one project manager — no handoffs, no finger-pointing, no schedule slips." />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.07 }} whileHover={{ y: -4 }}
              className="group p-7 rounded-xl border border-border bg-card hover:border-primary/60 hover:shadow-ember transition-all"
            >
              <div className="w-12 h-12 grid place-items-center rounded-md bg-gradient-ember mb-5 group-hover:scale-110 transition-transform">
                <s.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-md bg-gradient-ember text-primary-foreground font-semibold shadow-ember hover:scale-105 transition-transform">
            Discuss your project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
