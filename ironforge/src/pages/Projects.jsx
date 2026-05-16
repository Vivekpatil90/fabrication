import { motion } from "framer-motion";
import { PageShell, SectionTitle } from "../components/PageShell.jsx";
import p1 from "../assets/project-1.jpg";
import p2 from "../assets/project-2.jpg";
import p3 from "../assets/project-3.jpg";

const projects = [
  { img: p1, title: "Northpoint Logistics Hub", tag: "Structural Steel", year: "2024", desc: "32,000 sqft warehouse frame — beams, columns, bracing fabricated and erected on schedule." },
  { img: p2, title: "Cascade Brewing Plant", tag: "Stainless Tanks", year: "2024", desc: "Six 40HL fermentation vessels with sanitary welds and food-grade polish." },
  { img: p3, title: "Hillside Residence Stair", tag: "Architectural", year: "2023", desc: "Floating black-steel stringer staircase with white oak treads, custom-tig welded." },
];

export default function Projects() {
  return (
    <PageShell>
      <section className="container mx-auto px-6 py-20">
        <SectionTitle eyebrow="Selected work" title="Steel that earned its place." sub="A small slice of recent projects across industrial, commercial and residential builds." />

        <div className="space-y-20">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }}
              className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="overflow-hidden rounded-xl border border-border shadow-elegant group">
                <img src={p.img} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div>
                <div className="flex items-center gap-3 text-xs font-semibold tracking-widest uppercase text-primary mb-3">
                  <span>{p.tag}</span>
                  <span className="w-8 h-px bg-primary/50" />
                  <span className="text-muted-foreground">{p.year}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold">{p.title}</h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
