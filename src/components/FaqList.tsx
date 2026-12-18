import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqEntry } from "../data/faq";

function FaqItem({ entry }: { entry: FaqEntry }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className={`faq-item${open ? " is-open" : ""}`}>
      <h3>
        <button
          type="button"
          className="faq-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span>{entry.question}</span>
          <ChevronDown size={22} aria-hidden="true" />
        </button>
      </h3>
      <div id={panelId} className="area-panel" role="region">
        <div>
          <p className="faq-answer">{entry.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqList({ items }: { items: FaqEntry[] }) {
  return (
    <div className="faq-list">
      {items.map((entry) => (
        <FaqItem key={entry.question} entry={entry} />
      ))}
    </div>
  );
}
