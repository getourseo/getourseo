import type { ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  center = false,
}: {
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <section className={`py-20 ${className}`}>
      <div className="container-x">
        {(eyebrow || title || subtitle) && (
          <div className={`max-w-2xl mb-12 ${center ? "mx-auto text-center" : ""}`}>
            {eyebrow && (
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand-soft px-3 py-1 rounded-full">
                {eyebrow}
              </span>
            )}
            {title && (
              <h2 className="mt-4 text-3xl md:text-5xl font-bold font-display text-foreground">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-base md:text-lg text-muted-foreground">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl gradient-brand p-10 md:p-16 text-white">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-accent/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold font-display">
                Ready to grow? Let's build your pipeline.
              </h3>
              <p className="mt-3 text-white/80 max-w-lg">
                Get a free SEO audit, a growth roadmap, and a no-pressure consultation with our senior strategists.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a href="/contact" className="inline-flex items-center rounded-full bg-cta text-cta-foreground font-semibold px-6 py-3 hover:brightness-110">
                Get Free SEO Audit
              </a>
              <a href="/contact" className="inline-flex items-center rounded-full bg-white/10 border border-white/30 text-white font-semibold px-6 py-3 hover:bg-white/20">
                Book Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
