import { Search, Fingerprint, Stamp as StampIcon, FileText } from 'lucide-react';

const PILLARS = [
  {
    icon: Fingerprint,
    title: 'Unique Evidence',
    text: 'Every print begins as an original concept \u2014 no stock imagery, no reprints. Each case file is illustrated and written from scratch.',
  },
  {
    icon: FileText,
    title: 'Case-File Packaging',
    text: 'Prints ship in kraft mailers sealed with red evidence tape, hand-stamped, and accompanied by an investigator\u2019s note card.',
  },
  {
    icon: StampIcon,
    title: 'Limited Editions',
    text: 'Each print is hand-numbered and edition-fixed. When a case closes, the file is sealed \u2014 it is never reprinted.',
  },
];

export function Concept() {
  return (
    <section id="concept" className="relative py-16 md:py-24 leather-bg border-y border-leather-800">
      <div className="absolute inset-0 bg-kraft-texture opacity-40 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: concept copy */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Search className="w-4 h-4 text-brass-400" />
              <span className="evidence-label text-parchment-300/60">Section 02 \u2014 The Concept</span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl text-parchment-100 leading-tight text-balance glow-text">
              An archive of mysteries <br />
              you can hang on your wall.
            </h2>
            <p className="mt-6 text-parchment-300/70 leading-relaxed text-sm md:text-base">
              Cold Case Prints treats every artwork as an unsolved file. We build the narrative \u2014
              the witness statement, the evidence photo, the investigator\u2019s note \u2014 and let you
              decide what happened. The prints are beautiful on their own, but the story is what
              makes them impossible to walk past.
            </p>
            <p className="mt-4 text-parchment-300/70 leading-relaxed text-sm md:text-base">
              Our work is produced in small, hand-numbered editions on archival matte paper, using
              pigment inks rated to last over a century. When an edition sells out, the case is
              closed for good.
            </p>

            {/* Stamp decoration */}
            <div className="mt-8 flex flex-wrap gap-3">
              {['Est. 2026', 'Archival Grade', 'Hand-Stamped'].map((t, i) => (
                <span
                  key={t}
                  className="case-stamp text-[10px] px-2.5 py-1 text-parchment-200 border-parchment-200/40"
                  style={{ transform: `rotate(${[-6, 4, -3][i]}deg)` }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right: pillars */}
          <div className="space-y-5">
            {PILLARS.map((p, i) => (
              <div
                key={p.title}
                className="bg-noir-800/80 border border-noir-600 p-5 md:p-6 flex gap-4 animate-fadeUp relative backdrop-blur-sm"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="shrink-0 w-11 h-11 bg-leather-700 text-brass-400 flex items-center justify-center border border-leather-600">
                  <p.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] text-brass-400">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-base text-parchment-100">{p.title}</h3>
                  </div>
                  <p className="text-sm text-parchment-300/60 leading-relaxed">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
