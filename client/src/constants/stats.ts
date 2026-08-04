import type { StatId } from "@components/home/StatsIcon";
/**
 * Stat data for the homepage's Stats section. Data only — StatCard
 * renders each entry, mirroring the same data/component split already
 * used by every other homepage section (tools, platforms, Why Choose,
 * How It Works).
 */

export interface StatItem {
  id: StatId;
  value: string;
  label: string;
}

export const STATS: readonly StatItem[] = [
  {
    id: "content-generated",
    value: "10,000+",
    label: "Content Pieces Generated",
  },
  {
    id: "tools-available",
    
    value: "5",
    label: "AI Tools Available",
  },
  {
    id: "login-required",
    
    value: "0",
    label: "Login Required",
  },
  {
    id: "generation-time",
    
    value: "< 5 sec",
    label: "Average Generation Time",
  },
];
