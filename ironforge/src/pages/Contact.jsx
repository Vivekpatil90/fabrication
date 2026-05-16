import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { PageShell, SectionTitle } from "../components/PageShell.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Quote request:", form);
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", company: "", message: "" });
    }, 3500);
  };

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <PageShell>
      <section className="container mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <SectionTitle eyebrow="Get in touch" title="Tell us about your project." sub="Send us drawings, specs, or a rough description. You'll hear back from a real engineer within 24 hours." />

          <div className="space-y-6 mt-8">
            <a href="mailto:hello@ironforge.co" className="flex items-start gap-4 group">
              <span className="w-11 h-11 grid place-items-center rounded-md bg-gradient-ember shadow-ember"><Mail className="w-5 h-5 text-primary-foreground" /></span>
              <div>
                <div className="text-sm text-muted-foreground">Email</div>
                <div className="font-semibold group-hover:text-primary transition-colors">hello@ironforge.co</div>
              </div>
            </a>
            <a href="tel:+13135550142" className="flex items-start gap-4 group">
              <span className="w-11 h-11 grid place-items-center rounded-md bg-gradient-ember shadow-ember"><Phone className="w-5 h-5 text-primary-foreground" /></span>
              <div>
                <div className="text-sm text-muted-foreground">Phone</div>
                <div className="font-semibold group-hover:text-primary transition-colors">+1 (313) 555-0142</div>
              </div>
            </a>
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 grid place-items-center rounded-md bg-gradient-ember shadow-ember"><MapPin className="w-5 h-5 text-primary-foreground" /></span>
              <div>
                <div className="text-sm text-muted-foreground">Workshop</div>
                <div className="font-semibold">412 Foundry Rd, Detroit MI 48201</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-card p-8 shadow-elegant space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Full name" value={form.name} onChange={onChange("name")} required />
            <Field label="Email" type="email" value={form.email} onChange={onChange("email")} required />
          </div>
          <Field label="Company" value={form.company} onChange={onChange("company")} />
          <div>
            <label className="block text-sm font-medium mb-2">Project details</label>
            <textarea
              required rows={5} value={form.message} onChange={onChange("message")}
              className="w-full px-4 py-3 rounded-md bg-muted/40 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition resize-none"
              placeholder="Tell us about quantities, materials, deadlines…"
            />
          </div>
          <button type="submit" disabled={sent} className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-gradient-ember text-primary-foreground font-semibold shadow-ember hover:scale-[1.02] transition-transform disabled:opacity-80">
            {sent ? (<><CheckCircle2 className="w-5 h-5" /> Sent — we'll be in touch</>) : (<><Send className="w-4 h-4" /> Send Quote Request</>)}
          </button>
        </motion.form>
      </section>
    </PageShell>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">{label}</label>
      <input {...props} className="w-full px-4 py-3 rounded-md bg-muted/40 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition" />
    </div>
  );
}
