import { pageSchema, jsonLdScript } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { InternalLinks } from "@/components/site/internal-links";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MessageCircle, MapPin, Clock, Send, Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { toast } from "sonner";
import { Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { company } from "@/lib/site-data";


export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { name: "twitter:title", content: "Contact Concept Crew Agency" },
      { name: "twitter:description", content: "Contact Concept Crew Agency by email, phone or WhatsApp to discuss SEO, advertising, content and website services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Contact Concept Crew Agency — Book a Free Consultation" },
      { name: "description", content: "Contact Concept Crew Agency by email, phone or WhatsApp to discuss SEO, advertising, content and website services." },
      { property: "og:title", content: "Contact Concept Crew Agency" },
      { property: "og:description", content: "Contact Concept Crew Agency by email, phone or WhatsApp to discuss SEO, advertising, content and website services." },
      { property: "og:url", content: "https://conceptcrewagency.com/contact" },
    ],
    scripts: [jsonLdScript(pageSchema("/contact", "Contact Concept Crew Agency", "Contact Concept Crew Agency by email, phone or WhatsApp to discuss SEO, advertising, content and website services.", "ContactPage"))],
    links: [{ rel: "canonical", href: "https://conceptcrewagency.com/contact" }],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  email: z.string().trim().email("Valid email required").max(160),
  company: z.string().trim().max(120).optional(),
  service: z.string().max(80).optional(),
  message: z.string().trim().min(10, "Please add a few details").max(2000),
});

function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parse = schema.safeParse(Object.fromEntries(fd));
    if (!parse.success) {
      toast.error(parse.error.issues[0]?.message ?? "Please review the form");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Thanks! We'll be in touch within 4 business hours.");
      (e.target as HTMLFormElement).reset();
    }, 700);
  };

  return (
    <>
      <Toaster richColors position="top-right" />
      <section className="py-20 md:py-24 bg-[color:var(--surface)]">
        <div className="container-x max-w-4xl">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">Contact</span>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold font-display leading-tight">Let's build your <span className="text-gradient-brand">growth engine.</span></h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">Book a free consultation. Get a free SEO audit. Or just say hi. We reply within 4 business hours.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid lg:grid-cols-[1.2fr_1fr] gap-10">
          <div className="rounded-3xl border bg-card p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl font-bold font-display">Send us a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">Tell us a bit about your business — we'll follow up with next steps.</p>
            <form className="mt-8 grid gap-5" onSubmit={onSubmit}>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="name">Full name *</Label>
                  <Input id="name" name="name" required maxLength={80} placeholder="Jane Cooper" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="email">Work email *</Label>
                  <Input id="email" name="email" type="email" required maxLength={160} placeholder="jane@company.com" className="mt-2" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" name="company" maxLength={120} placeholder="Acme Inc." className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="service">Service of interest</Label>
                  <select id="service" name="service" className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    <option value="">Select…</option>
                    <option>SEO</option>
                    <option>Local SEO</option>
                    <option>PPC Advertising</option>
                    <option>Social Media</option>
                    <option>Website Development</option>
                    <option>Performance Marketing</option>
                    <option>Content Marketing</option>
                    <option>Full-service</option>
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="message">How can we help? *</Label>
                <Textarea id="message" name="message" required maxLength={2000} rows={5} placeholder="Tell us about your goals, current performance and biggest challenges…" className="mt-2" />
              </div>
              <Button type="submit" size="lg" disabled={loading} className="bg-cta hover:bg-cta/90 text-cta-foreground rounded-full w-full md:w-auto">
                {loading ? "Sending…" : <>Send message <Send className="ml-2 h-4 w-4" /></>}
              </Button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border bg-card p-6">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-brand" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
                  <a href={`mailto:${company.email}`} className="font-semibold">{company.email}</a>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border bg-card p-6">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-brand" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Phone</div>
                  <a href={company.phoneHref} className="font-semibold">{company.phone}</a>
                  <div className="text-sm"><a href={company.phoneAltHref} className="hover:underline">{company.phoneAlt}</a></div>
                </div>
              </div>
            </div>
            <a href={company.whatsapp} target="_blank" rel="noreferrer" className="block rounded-2xl border bg-card p-6 hover:shadow-lg transition">
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-[#25D366]" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</div>
                  <div className="font-semibold">Chat with us on WhatsApp</div>
                </div>
              </div>
            </a>
            <div className="rounded-2xl border bg-card p-6">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-brand mt-0.5" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Office</div>
                  <p className="text-sm">{company.address}</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border bg-card p-6">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-brand mt-0.5" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Business hours</div>
                  <p className="text-sm">{company.hours}</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border bg-card p-6">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Follow us</div>
              <div className="mt-3 flex items-center gap-3">
                {[
                  { Icon: Facebook, href: company.social.facebook, label: "Facebook" },
                  { Icon: Instagram, href: company.social.instagram, label: "Instagram" },
                  { Icon: Linkedin, href: company.social.linkedin, label: "LinkedIn" },
                  { Icon: Twitter, href: company.social.twitter, label: "Twitter" },
                  { Icon: Youtube, href: company.social.youtube, label: "YouTube" },
                ].map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Concept Crew Agency on ${label}`} className="h-9 w-9 grid place-items-center rounded-full border bg-background transition hover:bg-brand hover:text-white">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-2xl gradient-brand p-6 text-white">
              <div className="text-xs uppercase tracking-widest text-white/70">Prefer to skip the form?</div>
              <p className="mt-2 font-semibold">Book a 30-min consultation directly on our calendar.</p>
              <a href="#" className="mt-4 inline-flex items-center rounded-full bg-cta text-white font-semibold px-5 py-2.5 hover:brightness-110">
                Book on Calendly
              </a>
            </div>
          </div>
        </div>
      </section>
          <InternalLinks keys={["services","pricing","caseStudies","industries","audit","about"]} title="Before you reach out" subtitle="Useful pages to review ahead of your consultation." />
</>
  );
}
