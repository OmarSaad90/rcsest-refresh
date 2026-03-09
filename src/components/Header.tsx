import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail } from "lucide-react";
import rockwoodLogo from "@/assets/rockwood-logo-full.png";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Testimonials", path: "/testimonials" },
  { label: "First Nations", path: "/first-nations" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Top bar */}
      <div className="section-dark py-2 text-sm hidden md:block">
        <div className="container flex justify-end items-center gap-6">
          <a href="tel:4168067996" className="flex items-center gap-1.5 text-primary-foreground/70 hover:text-accent transition-colors">
            <Phone size={13} />
            (416) 806-7996
          </a>
          <a href="mailto:john@rcsest.ca" className="flex items-center gap-1.5 text-primary-foreground/70 hover:text-accent transition-colors">
            <Mail size={13} />
            john@rcsest.ca
          </a>
        </div>
      </div>

      {/* Main nav */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={rockwoodIcon} alt="Rockwood Civil Solutions" className="h-8 md:h-10 w-auto mix-blend-multiply" />
            <div className="flex flex-col leading-none">
              <span className="font-heading text-lg md:text-xl font-bold tracking-tight text-foreground">
                ROCKWOOD
              </span>
              <span className="hidden sm:inline text-muted-foreground text-[10px] tracking-[0.2em] uppercase">
                Civil Solutions
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-5">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium tracking-wide uppercase transition-colors relative py-1 ${
                  location.pathname === item.path
                    ? "text-accent"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                {location.pathname === item.path && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-accent"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden bg-background border-b border-border"
            >
              <nav className="container py-4 flex flex-col gap-3">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`text-lg font-heading font-medium tracking-wide ${
                      location.pathname === item.path
                        ? "text-accent"
                        : "text-muted-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-3 border-t border-border flex flex-col gap-2 text-sm text-muted-foreground">
                  <a href="tel:4168067996" className="flex items-center gap-2">
                    <Phone size={14} /> (416) 806-7996
                  </a>
                  <a href="mailto:john@rcsest.ca" className="flex items-center gap-2">
                    <Mail size={14} /> john@rcsest.ca
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
