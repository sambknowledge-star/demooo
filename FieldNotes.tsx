import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const NOTES = [
  {
    q: 'How are the prints packaged?',
    a: 'Every print ships flat in a rigid kraft mailer sealed with red evidence tape. Inside, the print is protected by a glassine sheet and includes a hand-stamped investigator\u2019s note card describing the case.',
  },
  {
    q: 'What paper and inks do you use?',
    a: 'We print on Hahnem\u00fchle 308gsm matte fine-art paper using archival pigment inks. Under normal display conditions the prints are rated to remain fade-free for over 100 years.',
  },
  {
    q: 'Are these real case files?',
    a: 'No. Every case file, investigator\u2019s note, and piece of evidence is an original work of fiction created exclusively for Cold Case Prints. The mysteries are imagined \u2014 the quality is real.',
  },
  {
    q: 'Will sold-out editions be reprinted?',
    a: 'Never. Each edition is fixed in size and hand-numbered. When the last print ships, the case is marked Closed and the file is sealed permanently.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept Cash on Delivery (COD) across Pakistan and credit/debit cards for online payment. All transactions are processed securely.',
  },
  {
    q: 'How long does shipping take?',
    a: 'Prints are made to order and dispatched within 3\u20135 business days. Domestic orders arrive in 2\u20134 days after dispatch.',
  },
];

export function FieldNotes() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="field-notes" className="py-16 md:py-24 bg-noir-900">
      <div className="absolute inset-0 bg-grid-faint bg-grid-sm opacity-20 pointer-events-none" />
      <div className="relative max-w-3xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="evidence-label mb-3 text-noir-200">Section 03 \u2014 Field Notes</div>
          <h2 className="font-display text-3xl md:text-5xl text-parchment-100 glow-text">Questions from the Field</h2>
          <p className="mt-3 text-parchment-300/50 text-sm md:text-base">
            Answers to the most frequently submitted inquiries.
          </p>
        </div>

        <div className="space-y-3">
          {NOTES.map((note, i) => (
            <div
              key={i}
              className="noir-card border border-noir-600 overflow-hidden transition-colors hover:border-leather-600"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-4 md:p-5 text-left"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-brass-400">
                    Q{String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-sm md:text-base text-parchment-100">{note.q}</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-noir-300 shrink-0 transition-transform duration-300 ${
                    open === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-4 md:px-5 pb-4 md:pb-5 pl-12 text-sm text-parchment-300/60 leading-relaxed font-mono">
                    {note.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
