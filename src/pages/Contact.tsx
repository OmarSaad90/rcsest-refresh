import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, Linkedin, Send, Loader2, ArrowRight } from "lucide-react";
import { z } from "zod";
import FadeIn from "@/components/FadeIn";
import PageSEO from "@/components/PageSEO";
import { toast } from "sonner";

const serviceOptions = [
  "Detailed Cost Estimates",
  "Cost Control Support",
  "Project Scheduling",
  "Claims Negotiations",
  "First Nations Engagement",
  "Labour Negotiations",
  "P3/DB/DBF/DBFOM Experience",
] as const;

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name must be under 100 characters")
    .regex(/^[a-zA-ZÀ-ÿ\s'\-\.]+$/, "Name contains invalid characters"),
  company: z
    .string()
    .trim()
    .max(100, "Company must be under 100 characters")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email")
    .max(255, "Email must be under 255 characters"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone is required")
    .max(20, "Phone must be under 20 characters")
    .regex(/^[\d\s\-\+\(\)\.]+$/, "Phone contains invalid characters"),
  service: z.string().max(100).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .max(2000, "Message must be under 2000 characters")
    .optional()
    .or(z.literal("")),
});

type ContactForm = z.infer<typeof contactSchema>;
type FormErrors = Partial<Record<keyof ContactForm, string>>;

const Contact = () => {
  const [formData, setFormData] = useState<ContactForm>({
    company: "",
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form data
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof ContactForm;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      // Get access key from environment variable
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

      if (!accessKey) {
        throw new Error("Web3Forms access key not configured");
      }

      // Prepare form data for Web3Forms
      const web3FormsData = {
        access_key: accessKey,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company || "Not provided",
        service: formData.service || "Not specified",
        message: formData.message || "No additional message",
        subject: `New Contact Form Submission from ${formData.name}`,
        from_name: "RCSest Website Contact Form",
        botcheck: "",
      };

      // Submit to Web3Forms API
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(web3FormsData),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        // Reset form
        setFormData({
          company: "",
          name: "",
          phone: "",
          email: "",
          service: "",
          message: "",
        });
      } else {
        throw new Error(data.message || "Failed to send message");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Failed to send message. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: keyof ContactForm, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  const inputClass = (field: keyof ContactForm) =>
    `w-full bg-secondary border-0 px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 transition-shadow ${
      errors[field] ? "ring-2 ring-destructive" : "focus:ring-accent"
    }`;

  if (submitted) {
    return (
      <section className="py-24 md:py-36">
        <div className="container max-w-xl text-center">
          <FadeIn>
            <div className="divider-amber mb-6 mx-auto" />
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Thank You</h1>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              We've received your inquiry and will be in touch shortly.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 font-heading font-semibold text-sm uppercase tracking-wider hover:bg-amber-dark transition-colors"
              >
                Back to Home
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 border border-border text-foreground px-6 py-3 font-heading font-semibold text-sm uppercase tracking-wider hover:border-accent hover:text-accent transition-colors"
              >
                View Our Work <ArrowRight size={16} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageSEO
        title="Contact"
        description="Contact Rockwood Civil Solutions for heavy civil construction consulting. Get expert cost estimation, scheduling & project consulting. Call (416) 806-7996."
        keywords="contact construction consultant, heavy civil consulting inquiry, cost estimation quote, project scheduling consultation, construction consulting Ontario, Toronto, Canada, John Krasko contact"
        canonical="https://rcsest.ca/contact"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "mainEntity": {
            "@type": "Organization",
            "name": "Rockwood Civil Solutions",
            "telephone": "+14168067996",
            "email": "john@rcsest.ca",
            "url": "https://rcsest.ca/contact"
          }
        }}
      />
    <section className="py-16 md:py-24">
      <div className="container max-w-5xl">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Left — info */}
          <FadeIn className="md:col-span-4">
            <div>
              <div className="divider-amber mb-4" />
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4 leading-tight">
                Get in Touch
              </h1>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Reach out to discuss your project requirements and explore how we can help.
              </p>

              <div className="space-y-4">
                <a
                  href="tel:4168067996"
                  className="flex items-center gap-3 text-foreground hover:text-accent transition-colors group"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-secondary group-hover:bg-accent/10 transition-colors">
                    <Phone size={16} className="text-accent" />
                  </div>
                  <span className="font-medium">(416) 806-7996</span>
                </a>
                <a
                  href="mailto:john@rcsest.ca"
                  className="flex items-center gap-3 text-foreground hover:text-accent transition-colors group"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-secondary group-hover:bg-accent/10 transition-colors">
                    <Mail size={16} className="text-accent" />
                  </div>
                  <span className="font-medium">john@rcsest.ca</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/john-krasko-983a0b51/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-foreground hover:text-accent transition-colors group"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-secondary group-hover:bg-accent/10 transition-colors">
                    <Linkedin size={16} className="text-accent" />
                  </div>
                  <span className="font-medium">LinkedIn</span>
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Right — form */}
          <FadeIn className="md:col-span-8" delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-heading uppercase tracking-widest text-muted-foreground mb-1.5 block">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    maxLength={100}
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className={inputClass("name")}
                    placeholder="John Smith"
                  />
                  {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-company" className="text-xs font-heading uppercase tracking-widest text-muted-foreground mb-1.5 block">
                    Company
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    maxLength={100}
                    value={formData.company}
                    onChange={(e) => updateField("company", e.target.value)}
                    className={inputClass("company")}
                    placeholder="Company name"
                  />
                  {errors.company && <p className="text-destructive text-xs mt-1">{errors.company}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-email" className="text-xs font-heading uppercase tracking-widest text-muted-foreground mb-1.5 block">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    maxLength={255}
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className={inputClass("email")}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="contact-phone" className="text-xs font-heading uppercase tracking-widest text-muted-foreground mb-1.5 block">
                    Phone *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    maxLength={20}
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className={inputClass("phone")}
                    placeholder="(416) 000-0000"
                  />
                  {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-service" className="text-xs font-heading uppercase tracking-widest text-muted-foreground mb-1.5 block">
                  Service of Interest
                </label>
                <select
                  id="contact-service"
                  value={formData.service}
                  onChange={(e) => updateField("service", e.target.value)}
                  className={`${inputClass("service")} appearance-none`}
                >
                  <option value="">Select a service...</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="text-xs font-heading uppercase tracking-widest text-muted-foreground mb-1.5 block">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  maxLength={2000}
                  value={formData.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  className={`${inputClass("message")} resize-none`}
                  placeholder="Tell us about your project..."
                />
                {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3.5 font-heading font-semibold text-sm uppercase tracking-wider hover:bg-amber-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send size={15} />
                  </>
                )}
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
    </>
  );
};

export default Contact;
