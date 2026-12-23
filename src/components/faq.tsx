import { JsonLd } from "./json-ld";

export function Faq({ items, withSchema = true }: { items: { q: string; a: string }[]; withSchema?: boolean }) {
  return (
    <>
      <div className="divide-y divide-line border-y border-line">
        {items.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-6 py-3 font-semibold text-ink underline-offset-[3px] hover:underline active:bg-mist [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="w-4 shrink-0 text-center text-leaf">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>
            <p className="max-w-[65ch] pb-4">{f.a}</p>
          </details>
        ))}
      </div>
      {withSchema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
    </>
  );
}
