import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import logoAsset from "@/assets/concept-crew-agency-logo.png.asset.json";
import { company } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t bg-[color:var(--ink)] text-white/80">
      <div className="container-x py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <img src={logoAsset.url} alt="Concept Crew Agency logo" width={1512} height={497} className="h-auto w-64 max-w-full rounded-md bg-background px-2 py-1" />
          <p className="mt-4 max-w-sm text-sm">
            A global digital marketing & growth agency helping businesses rank higher,
            generate leads and scale revenue with data-driven strategies.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { Icon: Facebook, href: company.social.facebook, label: "Facebook" },
              { Icon: Instagram, href: company.social.instagram, label: "Instagram" },
              { Icon: Linkedin, href: company.social.linkedin, label: "LinkedIn" },
              { Icon: Twitter, href: company.social.twitter, label: "Twitter" },
              { Icon: Youtube, href: company.social.youtube, label: "YouTube" },
            ].map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="h-9 w-9 grid place-items-center rounded-full bg-white/10 hover:bg-accent transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/services/$slug" params={{ slug: "seo" }} className="hover:text-white">SEO</Link></li>
            <li><Link to="/services/$slug" params={{ slug: "local-seo" }} className="hover:text-white">Local SEO</Link></li>
            <li><Link to="/services/$slug" params={{ slug: "ppc" }} className="hover:text-white">PPC Ads</Link></li>
            <li><Link to="/services/$slug" params={{ slug: "social-media" }} className="hover:text-white">Social Media</Link></li>
            <li><Link to="/services/$slug" params={{ slug: "website-development" }} className="hover:text-white">Websites</Link></li>
            <li><Link to="/services" className="hover:text-white">All services →</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/case-studies" className="hover:text-white">Case Studies</Link></li>
            <li><Link to="/industries" className="hover:text-white">Industries</Link></li>
            <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link to="/seo-audit" className="hover:text-white">Free SEO Audit Tool</Link></li>
            <li><Link to="/pricing" className="hover:text-white">Pricing</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Get in touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent shrink-0" /> <a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a></li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent shrink-0" /> <a href={company.phoneHref} className="hover:text-white">{company.phone}</a></li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent shrink-0" /> <a href={company.phoneAltHref} className="hover:text-white">{company.phoneAlt}</a></li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent shrink-0" /> {company.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} Concept Crew Agency. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <Link to="/cookies" className="hover:text-white">Cookies</Link>
            <Link to="/refund" className="hover:text-white">Refund</Link>
            <Link to="/disclaimer" className="hover:text-white">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
