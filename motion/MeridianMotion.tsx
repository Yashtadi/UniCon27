"use client";

import { Engine } from "@/engine/next";
import { setupMotion } from "@/motion/setup";

export function MeridianMotion() {
  return <Engine setup={setupMotion} />;
}
