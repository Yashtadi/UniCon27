"use client";

import { motion } from "framer-motion";
import { secretariatData } from "@/data/secretariat";
import {
  EDITORIAL_EASE,
  StaggeredHeadline,
} from "@/components/motion/MotionPrimitives";

export function SecretariatSection() {
  return (
    <section className="relative py-24 px-6 bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#434A21_55%,_#2C331A_100%)] text-cream overflow-hidden">
      {/* Subtle Tactile Grain matching Hero */}
      <div
        className="absolute inset-0 tactile-grain pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-light tracking-[0.35em] font-mono text-xs uppercase block mb-2 font-semibold">
            Conference Leadership
          </span>
          <StaggeredHeadline
            text="The Secretariat"
            className="font-display text-4xl sm:text-6xl font-light text-cream mb-4"
          />
          <p className="font-body text-cream/90 text-sm sm:text-base leading-relaxed">
            Coordinating agendas, Executive Board appointments, delegate affairs, and conference operations for UniCon 2027.
          </p>
        </div>

        {/* Secretariat Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {secretariatData.map((member, index) => (
            <motion.div
              key={member.initials}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.05, ease: EDITORIAL_EASE }}
              className="bg-cream-light rounded-2xl p-6 border border-cream/30 shadow-[0px_4px_14px_rgba(18,22,9,0.2)] flex items-center gap-4 hover:-translate-y-0.5 transition-transform duration-200"
            >
              {/* Initials Medallion */}
              <div className="w-14 h-14 rounded-2xl bg-forest text-cream font-display text-lg font-bold flex items-center justify-center shrink-0">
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
            </motion.div>
          ))}
        </div>

        {/* Executive Board Status Note */}
        <p className="text-center font-mono text-xs uppercase tracking-[0.22em] text-gold-light/95 mt-12">
          Executive Board &amp; Chair Lineup Releasing Soon
        </p>
      </div>
    </section>
  );
}
