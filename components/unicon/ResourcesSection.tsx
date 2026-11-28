import { BookOpen, ShieldCheck, FileText, Download } from "lucide-react";

export function ResourcesSection() {
  return (
    <section className="py-24 px-6 bg-cream-paper border-b border-charcoal/10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-forest font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
            Preparation Material
          </span>
          <h2 className="font-display text-4xl sm:text-6xl text-forest-dark font-light mb-4">
            Delegate Resources
          </h2>
          <p className="font-body text-charcoal-muted text-sm sm:text-base leading-relaxed">
            Essential documentation to guide your committee preparation, speech delivery, and diplomatic decorum.
          </p>
        </div>

        {/* Resources Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {/* Delegate Manual */}
          <div className="bg-cream-light rounded-3xl p-8 border border-charcoal/10 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-forest/10 flex items-center justify-center text-forest mb-4">
                <BookOpen size={24} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-forest-dark mb-2">
                Delegate Manual
              </h3>
              <p className="font-body text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-6">
                Official Rules of Procedure (RoP), motion flowcharts, parliamentary speech conventions, and resolution drafting templates for UniCon 2027.
              </p>
            </div>
            <a
              href="#delegate-manual-download"
              className="inline-flex items-center justify-center gap-2 bg-forest text-cream font-body text-xs font-semibold uppercase tracking-wider py-3.5 px-6 rounded-full hover:bg-forest-dark transition-colors"
            >
              <Download size={14} />
              <span>Download Manual (PDF)</span>
            </a>
          </div>

          {/* Equity Policy */}
          <div className="bg-cream-light rounded-3xl p-8 border border-charcoal/10 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-forest/10 flex items-center justify-center text-forest mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-forest-dark mb-2">
                Equity &amp; Conduct Policy
              </h3>
              <p className="font-body text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-6">
                Our code of conduct ensuring an inclusive, safe, and respectful environment for all delegates, faculty advisors, and members of the Executive Board.
              </p>
            </div>
            <a
              href="#equity-policy-download"
              className="inline-flex items-center justify-center gap-2 border border-forest text-forest font-body text-xs font-semibold uppercase tracking-wider py-3.5 px-6 rounded-full hover:bg-forest/10 transition-colors"
            >
              <Download size={14} />
              <span>Download Equity Policy (PDF)</span>
            </a>
          </div>
        </div>

        {/* Background Guides Notice */}
        <div className="p-6 rounded-2xl bg-cream-light border border-charcoal/10 flex items-center gap-4 text-xs font-body text-charcoal-muted">
          <FileText size={20} className="text-forest shrink-0" />
          <span>
            Detailed study guides for all 6 committees (CCC, UNSC, UNODC, UNHRC, DISEC, AIPPM) will be published here upon portfolio allotment release.
          </span>
        </div>
      </div>
    </section>
  );
}
