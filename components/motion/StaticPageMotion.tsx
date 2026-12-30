"use client";

import { createContext, useContext, type ReactNode } from "react";

/** Scope: only pages explicitly choosing static, nonessential motion. */
const StaticMotionContext = createContext(false);
export function useStaticPageMotion() { return useContext(StaticMotionContext); }
export default function StaticPageMotion({ children }: { children: ReactNode }) {
  return <StaticMotionContext.Provider value={true}>{children}</StaticMotionContext.Provider>;
}
