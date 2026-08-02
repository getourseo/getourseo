import { useEffect, useState } from "react";
import { MessageCircle, ArrowUp } from "lucide-react";
import { company } from "@/lib/site-data";

export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="h-11 w-11 grid place-items-center rounded-full bg-brand text-white shadow-lg hover:scale-105 transition"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      <a
        href={company.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="h-13 w-13 h-14 w-14 grid place-items-center rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105 transition"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
