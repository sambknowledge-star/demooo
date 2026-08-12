import { Search, Mail, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-noir-950 text-parchment-300 border-t border-leather-800">
      {/* Newsletter band */}
      <div className="border-b border-noir-800">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="evidence-label text-noir-200 mb-2">Join the Watchlist</div>
              <h3 className="font-display text-2xl md:text-3xl text-parchment-100 glow-text">
                Be first on the scene when a new case opens.
              </h3>
              <p className="mt-2 text-parchment-300/50 text-sm">
                New editions, restocked archives, and sealed-file alerts. No noise.
              </p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                placeholder="your@email.com"
                className="flex-1 bg-noir-800 border border-noir-600 px-4 py-3 text-sm font-mono text-parchment-200 placeholder:text-noir-300 focus:outline-none focus:border-brass-500 rounded-sm"
              />
              <button
                type="submit"
                className="bg-leather-700 text-parchment-100 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] hover:bg-leather-600 transition-colors border border-brass-500/30"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-leather-700 flex items-center justify-center border border-brass-500/30">
                <Search className="w-4 h-4 text-parchment-200" />
              </div>
              <div>
                <div className="font-display text-base text-parchment-100 glow-text">Cold Case Prints</div>
                <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-parchment-300/50">
                  Evidence-File Art Prints
                </div>
              </div>
            </div>
            <p className="text-parchment-300/50 text-sm leading-relaxed max-w-sm">
              Limited-edition prints inspired by unsolved files, forgotten evidence, and the quiet
              unease of things half-observed. Hand-numbered, archival, and shipped like evidence.
            </p>
            <div className="flex gap-3 mt-5">
              {[Instagram, Twitter, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 border border-noir-700 flex items-center justify-center text-parchment-300/60 hover:bg-leather-700 hover:text-parchment-100 transition-colors"
                  aria-label="Social link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-noir-200 mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Case Files', href: '#collection' },
                { label: 'The Evidence', href: '#concept' },
                { label: 'Field Notes', href: '#field-notes' },
                { label: 'Contact', href: '#contact' },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-parchment-300/60 hover:text-brass-400 transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-noir-200 mb-4">
              Policies
            </h4>
            <ul className="space-y-2.5">
              {['Shipping', 'Returns', 'Privacy', 'Terms'].map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-parchment-300/60 hover:text-brass-400 transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-noir-800 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-noir-300">
            \u00a9 2026 Cold Case Prints \u2014 All files confidential
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-noir-300">
            Ref: CCP-2026 / Archive v1.0
          </p>
        </div>
      </div>
    </footer>
  );
}
