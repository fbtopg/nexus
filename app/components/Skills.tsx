interface SkillGroup {
  category: string;
  skills: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Marketing & Growth",
    skills: [
      "Marketing Strategy",
      "Product Marketing",
      "Lead Generation",
      "MMP",
      "SEO",
      "Digital Marketing",
      "Social Media Marketing",
      "Content Marketing",
    ],
  },
  {
    category: "Analytics & Data",
    skills: ["Data Analytics", "Analytical Skills"],
  },
  {
    category: "Community & Web3",
    skills: ["Community Building", "Web3", "Blockchain", "DeFi"],
  },
  {
    category: "Operations",
    skills: ["Service Development"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-50 mb-12">
          Skills &amp; Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-blue-400 mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-full border border-gray-700 bg-gray-800 text-gray-300 hover:border-blue-500/50 hover:text-blue-300 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
