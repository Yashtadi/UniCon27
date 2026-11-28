import { Calendar, Users, Award, MapPin } from "lucide-react";
import { siteConfig } from "@/data/config";

const stats = [
  {
    icon: Users,
    value: "6 Chambers",
    label: "Diverse Committees",
  },
  {
    icon: Calendar,
    value: "2 Full Days",
    label: "Multilateral Deliberation",
  },
  {
    icon: Award,
    value: "300+ Delegates",
    label: "Collegiate & School Circuit",
  },
  {
    icon: MapPin,
    value: "PESU ECC",
    label: "Electronic City Campus",
  },
];

export function ConferenceOverview() {
  return (
    <section className="bg-cream-light py-16 px-6 border-b border-charcoal/10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="bg-cream-paper p-6 rounded-2xl border border-charcoal/10 flex flex-col items-center text-center shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest mb-3">
                  <Icon size={20} />
                </div>
                <span className="font-display text-2xl sm:text-3xl font-semibold text-forest-dark block">
                  {stat.value}
                </span>
                <span className="font-mono text-[11px] text-charcoal-muted uppercase tracking-wider mt-1">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
