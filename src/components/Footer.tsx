import { Link } from "react-router-dom";
import { Phone, Mail, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="section-dark">
      <div className="container py-8 md:py-10">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-primary-foreground mb-4">
              ROCKWOOD
            </h3>
            <p className="text-primary-foreground/60 text-sm leading-relaxed max-w-xs">
              Specialized heavy civil construction consulting with over 40 years of experience delivering expert services across Canada.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-widest text-accent mb-6">
              Navigation
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: "Home", path: "/" },
                { label: "About", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Projects", path: "/projects" },
                { label: "Testimonials", path: "/testimonials" },
                { label: "First Nations", path: "/first-nations" },
                { label: "Contact", path: "/contact" },
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-primary-foreground/60 hover:text-accent transition-colors text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-widest text-accent mb-6">
              Get in Touch
            </h4>
            <div className="flex flex-col gap-3 text-sm text-primary-foreground/60">
              <a href="tel:4168067996" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Phone size={14} /> (416) 806-7996
              </a>
              <a href="mailto:john@rcsest.ca" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail size={14} /> john@rcsest.ca
              </a>
              <a
                href="https://www.linkedin.com/in/john-krasko-983a0b51/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/40 text-xs">
            © {new Date().getFullYear()} Rockwood Civil Solutions. All rights reserved.
          </p>
          <p className="text-primary-foreground/40 text-xs">
            Ontario, Canada
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
