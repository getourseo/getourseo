import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Section({ eyebrow, title, subtitle, children, className = "", center = false }: { eyebrow?: string; title?: ReactNode; subtitle?: string; children?: ReactNode; className?: string; center?: boolean }) {
  return <section className={`py-20 ${className}`}><div className="container-x">{(eyebrow || title || subtitle) && <div className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>{eyebrow && <span className="section-eyebrow">{eyebrow}</span>}{title && <h2 className="mt-4 text-3xl font-semibold text-foreground md:text-5xl">{title}</h2>}{subtitle && <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{subtitle}</p>}</div>}{children}</div></section>;
}

export function CtaBanner() {
  return <section className="cta-band py-16 md:py-20"><div className="container-x flex flex-col justify-between gap-8 lg:flex-row lg:items-center"><div><span className="section-eyebrow">Your next move</span><h2 className="mt-4 text-4xl font-semibold md:text-5xl">Let's make growth happen.</h2><p className="mt-4 max-w-xl text-muted-foreground">Bring your goals. We'll bring a focused strategy and the crew to deliver it.</p></div><div className="flex flex-wrap gap-3"><Button asChild size="lg"><Link to="/contact">Start a conversation <ArrowUpRight className="ml-3 h-4 w-4" /></Link></Button><Button asChild size="lg" variant="outline"><Link to="/seo-audit">Get a free SEO audit <ArrowUpRight className="ml-3 h-4 w-4" /></Link></Button></div></div></section>;
}
