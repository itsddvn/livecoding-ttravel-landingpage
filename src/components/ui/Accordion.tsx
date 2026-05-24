import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function Accordion({ items }: { items: Array<{ question: string; answer: string }> }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white shadow-sm">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left font-extrabold text-brand-ink transition hover:bg-brand-cloud focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-2 sm:px-6"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
            >
              <span>{item.question}</span>
              <ChevronDown className={`h-5 w-5 shrink-0 transition duration-200 ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {isOpen && <div className="px-4 pb-5 text-sm font-medium leading-7 text-slate-700 sm:px-6 md:text-base">{item.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}
