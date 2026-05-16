import { Link } from "react-router-dom";
import { Flame, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 mt-24">
      <div className="container mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <span className="grid place-items-center w-9 h-9 rounded-md bg-gradient-ember">
              <Flame className="w-5 h-5 text-primary-foreground" />
            </span>
            <span className="font-display font-bold text-xl">
              IRON<span className="text-gradient-ember">FORGE</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Precision metal fabrication and structural steel for industrial and architectural projects since 1998.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/projects" className="hover:text-primary">Projects</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Capabilities</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Laser Cutting</li><li>MIG / TIG Welding</li><li>CNC Bending</li><li>Structural Steel</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4">Reach Us</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> 412 Foundry Rd, Detroit MI</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> +1 (313) 555-0142</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> hello@ironforge.co</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} IronForge Fabrication. All rights reserved.
      </div>
    </footer>
  );
}
