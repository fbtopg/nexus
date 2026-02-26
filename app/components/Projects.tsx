import { ExternalLink } from "lucide-react";

interface Project {
  name: string;
  period: string;
  description: string;
  url?: string | null;
  tags: string[];
}

const PROJECTS: Project[] = [
  {
    name: "KoreaHomeConnect",
    period: "Mar 2025",
    description:
      "Developed and managed the website, implemented SEO strategies, and handled social media marketing to promote a relocation service for foreigners seeking housing in South Korea.",
    url: "https://koreahomeconnect.net",
    tags: ["SEO", "Web Development", "Social Media"],
  },
  {
    name: "IdoLearn",
    period: "Jan 2025 – Jul 2025",
    description:
      "Web app for learning 20 different languages, based on the keyword learning method — a personal language learning methodology that helped master English.",
    url: null,
    tags: ["EdTech", "Web App", "Language Learning"],
  },
  {
    name: "Hachi",
    period: "2025 – Present",
    description:
      "Multi-agent AI assistant with pipeline skill system, sequential/parallel phase chains, auto-retry, and web scraping capabilities.",
    url: null,
    tags: ["AI", "Automation", "Python"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-50 mb-12">
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <div
              key={project.name}
              className="flex flex-col justify-between p-6 rounded-2xl border border-gray-700 bg-gray-800 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10 hover:scale-[1.02] transition-all"
            >
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-50">{project.name}</h3>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-blue-400 transition-colors ml-2 shrink-0"
                      aria-label={`Visit ${project.name}`}
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
                <p className="text-xs text-gray-500 mb-3">{project.period}</p>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs rounded-full bg-gray-700 text-gray-400 border border-gray-600"
                  >
                    {tag}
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
