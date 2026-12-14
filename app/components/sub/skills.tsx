"use client";

import { DEFAULT_SITE_PROFILE } from "@/lib/default-data";
import SkillsSection from "../sections/SkillsSection";

export default function Skills() {
  return <SkillsSection profile={DEFAULT_SITE_PROFILE} />;
}
