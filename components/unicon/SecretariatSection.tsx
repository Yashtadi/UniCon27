import { secretariatData } from "@/data/secretariat";

export function SecretariatSection() {
  return (
    <section className="py-24 px-6 bg-forest text-cream-light">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-light tracking-[0.4em] font-mono text-xs uppercase block mb-2 font-semibold">
            Conference Organizers
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-light text-cream-light mb-4">
            The Secretariat
          </h2>
          <p className="font-body text-cream-light/90 text-sm sm:text-base leading-relaxed">
            The organizing team coordinating committee agendas, crisis directives, delegate affairs, and operational execution for UniCon 2027.
          </p>
        </div>

        {/* Secretariat Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {secretariatData.map((member) => (
            <div
              key={member.initials}
              className="bg-cream-light rounded-2xl p-6 border border-cream/30 hover:border-gold transition-all duration-300 flex items-center gap-4 shadow-sm"
            >
              {/* Initials Badge */}
              <div className="w-14 h-14 rounded-2xl bg-forest/15 flex items-center justify-center font-display text-lg font-bold text-forest-dark border border-forest/25 shrink-0">
                {member.initials}
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-forest font-semibold block">
                  {member.portfolio}
                </span>
                <h3 className="font-display text-xl font-semibold text-forest-dark mt-0.5">
                  {member.role}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
