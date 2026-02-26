"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  url?: string | null;
  period: string;
  type: string;
  location: string;
  bullets: string[];
  skills: string[];
}

const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Marketing Specialist",
    company: "Gurufin",
    url: "https://gurufin.com",
    period: "Sep 2025 – Present",
    type: "Full-time",
    location: "Seoul, South Korea (On-site)",
    bullets: [
      "20K KYC'd users, 10K social growth, 8K community members, $1.5 CPI",
      "Brand built from zero in two months",
    ],
    skills: ["Marketing Strategy", "Product Marketing", "MMP", "Lead Generation"],
  },
  {
    role: "Chief Executive Officer",
    company: "Topundred Inc.",
    url: "https://topundred.com",
    period: "Jun 2023 – Present",
    type: "Self-employed",
    location: "Seoul, South Korea",
    bullets: [
      "Directed company strategy and secured government funding",
      "Pioneered sustainable urban living project in Indonesia",
      "Leveraged reward-based gamification to drive behavioral shifts toward eco-friendly transportation and infrastructure",
    ],
    skills: ["Service Development", "Marketing Strategy"],
  },
  {
    role: "Marketing Specialist",
    company: "EZtechfin",
    url: null,
    period: "Mar 2023 – May 2023",
    type: "Full-time",
    location: "Seoul, South Korea (On-site)",
    bullets: [
      "Enhanced community engagement for health and gamification mobile service GazaGo",
      "Crafted newsletters to connect with users",
    ],
    skills: ["Marketing Strategy", "Analytical Skills"],
  },
  {
    role: "Project Manager",
    company: "Wemadblock (Wemade)",
    url: null,
    period: "Mar 2022 – Oct 2022",
    type: "Full-time",
    location: "Seoul, South Korea",
    bullets: [
      "Managed community engagement for metaverse platform",
      "Drove product development and led digital marketing efforts via social media",
    ],
    skills: ["Community Management", "Digital Marketing", "Product Development"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-gray-950">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-50 mb-12">
          Work Experience
        </h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-700" />

          <div className="flex flex-col gap-10">
            {EXPERIENCE.map((item, i) => (
              <motion.div
                key={`${item.company}-${item.period}`}
                className="relative pl-14"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.1 }}
              >
                {/* Dot */}
                <div className="absolute left-[13px] top-1.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-gray-950" />

                <div className="p-6 rounded-2xl border border-gray-700 bg-gray-800">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-50">{item.role}</h3>
                      <div className="flex items-center gap-1.5 text-blue-400 font-medium">
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-blue-300 flex items-center gap-1"
                          >
                            {item.company}
                            <ExternalLink size={12} />
                          </a>
                        ) : (
                          <span>{item.company}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-400">{item.period}</div>
                      <div className="text-xs text-gray-500">{item.type} · {item.location}</div>
                    </div>
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-1.5 mb-4">
                    {item.bullets.map((bullet, bi) => (
                      <li key={bi} className="text-sm text-gray-300 flex gap-2">
                        <span className="text-blue-500 mt-1 shrink-0">•</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {/* Skill tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs rounded-full bg-gray-700 text-gray-300 border border-gray-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
