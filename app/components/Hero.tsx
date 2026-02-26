"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

interface HeroProps {
  name: string;
  title: string;
  tagline: string;
  location: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
}

export default function Hero({
  name,
  title,
  tagline,
  location,
  ctaPrimary,
  ctaSecondary,
}: HeroProps) {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-6 pt-20 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <motion.div
        className="relative z-10 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Location badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 mb-6 rounded-full border border-gray-700 bg-gray-800/50 text-sm text-gray-400">
          <MapPin size={14} className="text-blue-400" />
          {location}
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-gray-50 mb-4">
          {name}
        </h1>
        <p className="text-xl md:text-2xl font-semibold text-blue-400 mb-6">
          {title}
        </p>
        <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto mb-10">
          {tagline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={ctaPrimary.href}
            className="px-8 py-4 text-base font-bold rounded-xl bg-blue-500 hover:bg-blue-400 text-white transition-all shadow-lg shadow-blue-500/25"
          >
            {ctaPrimary.label}
          </a>
          <a
            href={ctaSecondary.href}
            className="px-8 py-4 text-base font-semibold rounded-xl border border-gray-700 hover:border-blue-500/50 text-gray-300 hover:text-white transition-all"
          >
            {ctaSecondary.label}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
