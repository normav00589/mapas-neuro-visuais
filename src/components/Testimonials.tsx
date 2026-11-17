import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const rows = [
  [
    ["laura", "Laura"], ["marina", "Marina"], ["isa", "Isa"],
    ["julia-fluoxetina", "Júlia"], ["carol", "Carol"], ["patricia", "Patrícia"],
  ],
  [
    ["beatriz", "Beatriz"], ["juliana-tdah", "Juliana"], ["ju", "Ju"],
    ["nath", "Nath"], ["juliana-isrs", "Juliana"], ["julia-ansioliticos", "Júlia"],
  ],
] as const;

const imageUrl = (id: string, width: number) => `/depoimentos/2026-10/${id}-${width}.webp`;

export function Testimonials() {
  const section = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<readonly [string, string] | null>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) { setReady(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setReady(true); observer.disconnect(); }
    }, { rootMargin: "200px" });
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => { document.body.style.overflow = previous; };
  }, [selected]);

  return (
    <section ref={section} className="sales-section theme-dark" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" className="text-center text-2xl font-bold uppercase">
        Veja quem comprou e o que está <span className="text-gradient">achando</span>
      </h2>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        Depoimentos reais de quem já está estudando com o material
      </p>
      <div className="mt-5 space-y-3">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="testimonial-window relative -mx-4 overflow-hidden py-1">
            <div className="marquee-track testimonial-track" style={{ animationDirection: rowIndex === 0 ? "reverse" : "normal" }}>
              {[0, 1].map((copy) => (
                <div key={copy} className="testimonial-group" aria-hidden={copy === 1 ? true : undefined}>
                  {row.map(([id, name]) => (
                    <button key={id} type="button" className="testimonial-card" tabIndex={copy === 1 ? -1 : 0}
                      aria-label={`Ampliar depoimento de ${name}`} onClick={() => setSelected([id, name])}>
                      {ready && <img src={imageUrl(id, 480)} alt={`Depoimento de ${name} sobre o Psicofármacos por Dentro`}
                        width={480} height={853} loading="lazy" decoding="async" fetchPriority="low" />}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <dialog ref={dialog} className="testimonial-dialog" aria-label={selected ? `Depoimento de ${selected[1]}` : "Depoimento"}
        onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <button type="button" className="testimonial-close" aria-label="Fechar depoimento" title="Fechar depoimento" onClick={() => dialog.current?.close()}>
          <X size={22} aria-hidden="true" />
        </button>
        {selected && <img src={imageUrl(selected[0], 940)} alt={`Depoimento completo de ${selected[1]}`} width={940} height={1672} decoding="async" />}
      </dialog>
    </section>
  );
}
