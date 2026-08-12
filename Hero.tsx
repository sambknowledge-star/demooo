import { Search, ChevronDown, Fingerprint } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-noir-900">
      {/* Faint grid background */}
      <div className="absolute inset-0 bg-grid-faint bg-grid-sm opacity-40" />
      {/* Paper texture overlay */}
      <div className="absolute inset-0 bg-kraft-texture opacity-30 pointer-events-none" />
      {/* Vignette */}
      <div className="absolute inset-0 bg-evidence-vignette pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 pt-12 pb-20 md:pt-20 md:pb-32">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: copy */}
          <div className="animate-fadeUp">
            {/* Case file tab */}
            <div className="inline-flex items-center gap-2 bg-leather-800 text-parchment-200 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] mb-6 border border-leather-600">
              <Fingerprint className="w-3 h-3 text-brass-400" />
              Confidential Case File
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-parchment-100 leading-[1.05] text-balance glow-text">
              Every print <br />
              <span className="text-evidence-500">is a mystery</span> <br />
              left unsolved.
            </h1>

            <p className="mt-6 text-base md:text-lg text-parchment-300/80 leading-relaxed max-w-md">
              Cold Case Prints produces limited-edition art prints inspired by unsolved files,
              forgotten evidence, and the quiet unease of things half-observed. Each piece is
              hand-numbered, archival, and shipped like it was seized from a locked drawer.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#collection"
                className="inline-flex items-center justify-center gap-2 bg-leather-700 text-parchment-100 px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] hover:bg-leather-600 transition-colors border border-brass-500/30 group"
              >
                <Search className="w-4 h-4" />
                Open the Case Files
              </a>
              <a
                href="#concept"
                className="inline-flex items-center justify-center gap-2 border border-noir-400 text-parchment-300/80 px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] hover:bg-noir-700 hover:text-parchment-100 transition-colors"
              >
                Read the Brief
              </a>
            </div>

            {/* Stats row */}
            <div className="mt-12 grid grid-cols-3 gap-4 max-w-md">
              {[
                { num: '6', label: 'Open Cases' },
                { num: '400', label: 'Prints in Circulation' },
                { num: '100%', label: 'Archival Grade' },
              ].map((s) => (
                <div key={s.label} className="border-l-2 border-leather-600 pl-3">
                  <div className="font-display text-2xl text-parchment-100">{s.num}</div>
                  <div className="evidence-label mt-1 text-noir-200">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: evidence board mockup */}
          <div className="relative hidden lg:block animate-fadeUp" style={{ animationDelay: '0.15s' }}>
            <EvidenceBoard />
          </div>
        </div>

        {/* Scroll cue */}
        <div className="mt-16 flex justify-center">
          <a
            href="#collection"
            className="flex flex-col items-center gap-2 text-noir-300 hover:text-parchment-300 transition-colors"
          >
            <span className="evidence-label">Scroll to investigate</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

function EvidenceBoard() {
  return (
    <div className="relative leather-bg rounded-sm p-6 shadow-2xl shadow-black/50 border border-leather-700 rotate-1">
      {/* Red tape */}
      <div className="red-tape absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 opacity-80" />

      {/* Board header */}
      <div className="flex items-center justify-between mb-5 pb-3 border-b border-leather-600/50">
        <span className="font-display text-sm text-parchment-200">EVIDENCE BOARD</span>
        <span className="evidence-label text-noir-200">Case \u2116CCP-001</span>
      </div>

      {/* Photos with pins */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { src: 'https://images.pexels.com/photos/8382287/pexels-photo-8382287.jpeg?auto=compress&cs=tinysrgb&h=400&w=280', label: 'Exhibit A', rot: '-3deg' },
          { src: 'https://images.pexels.com/photos/7319084/pexels-photo-7319084.jpeg?auto=compress&cs=tinysrgb&h=400&w=280', label: 'Exhibit B', rot: '2deg' },
          { src: 'https://images.pexels.com/photos/6858063/pexels-photo-6858063.jpeg?auto=compress&cs=tinysrgb&h=400&w=280', label: 'Exhibit C', rot: '-1deg' },
          { src: 'https://images.pexels.com/photos/29547573/pexels-photo-29547573.jpeg?auto=compress&cs=tinysrgb&h=400&w=280', label: 'Exhibit D', rot: '3deg' },
        ].map((photo) => (
          <div
            key={photo.label}
            className="relative parchment-card p-2 shadow-lg"
            style={{ transform: `rotate(${photo.rot})` }}
          >
            <div className="push-pin" />
            <img
              src={photo.src}
              alt={photo.label}
              className="w-full h-36 object-cover grayscale-[0.4] contrast-[1.1] sepia-[0.15]"
              loading="lazy"
            />
            <div className="evidence-label mt-1.5 text-center text-leather-700">{photo.label}</div>
          </div>
        ))}
      </div>

      {/* String connection decoration */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        <line x1="25%" y1="30%" x2="75%" y2="70%" stroke="#a4332b" strokeWidth="1" opacity="0.3" />
        <line x1="75%" y1="30%" x2="25%" y2="70%" stroke="#a4332b" strokeWidth="1" opacity="0.3" />
      </svg>

      {/* Stamp */}
      <div className="absolute -bottom-3 -right-3 z-10">
        <div className="case-stamp text-xs px-3 py-1.5 bg-noir-900/80" style={{ transform: 'rotate(-15deg)' }}>
          Top Secret
        </div>
      </div>
    </div>
  );
}
