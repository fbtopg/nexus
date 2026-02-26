import { Users, TrendingUp, MessageCircle, DollarSign } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Stat {
  value: string;
  label: string;
  icon: LucideIcon;
}

interface StatsProps {
  stats: Stat[];
}

const ICON_MAP: Record<string, LucideIcon> = {
  Users,
  TrendingUp,
  MessageCircle,
  DollarSign,
};

const STATS: Stat[] = [
  { value: "20K", label: "KYC'd Users Acquired", icon: Users },
  { value: "10K", label: "Social Media Growth", icon: TrendingUp },
  { value: "8K", label: "Community Members Built", icon: MessageCircle },
  { value: "$1.50", label: "Cost Per Install (CPI)", icon: DollarSign },
];

export default function Stats() {
  return (
    <section className="py-20 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-50 mb-12">
          Impact by the Numbers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group p-6 rounded-2xl border border-gray-700 bg-gray-800 hover:border-blue-500/50 transition-all"
              >
                <Icon size={28} className="text-blue-400 mb-4" />
                <div className="text-4xl font-black text-gray-50 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
