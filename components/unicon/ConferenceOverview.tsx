"use client";

import { motion } from "framer-motion";
import { Award, Scale, Train, Trophy } from "lucide-react";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

const highlights = [
  {
    icon: Trophy,
    value: "₹1,50,000+",
    label: "Prize Pool",
  },
  {
    icon: Scale,
    value: "6 Committees",
    label: "International & Indian",
  },
  {
    icon: Award,
    value: "Circuit EB",
    label: "Experienced Chairs",
  },
  {
    icon: Train,
    value: "Metro Access",
    label: "Right Outside Campus",
  },
];

export function ConferenceOverview() {
  return (
    <section className="bg-cream py-16 px-6 border-b border-forest/15">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.value}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: EDITORIAL_EASE }}
                className="bg-cream-light p-6 rounded-2xl border border-forest/12 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.08),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.06)] flex flex-col items-center text-center"
              >
                <div className="w-11 h-11 rounded-full bg-forest/12 flex items-center justify-center text-forest-dark mb-3.5">
                  <Icon size={20} />
                </div>
                <span className="font-display text-2xl sm:text-3xl font-semibold text-forest-dark block">
                  {item.value}
                </span>
                <span className="font-mono text-[11px] text-charcoal-muted uppercase tracking-wider mt-1">
                  {item.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
