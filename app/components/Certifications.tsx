import { Award } from "lucide-react";

interface Certification {
  name: string;
  issuer: string;
  issued: string;
  credentialId: string;
}

const CERTS: Certification[] = [
  {
    name: "Search Engine Optimization (SEO) with Squarespace",
    issuer: "Coursera Project Network",
    issued: "Jul 2025",
    credentialId: "N5YEL32OX8V3",
  },
  {
    name: "Technical Support Fundamentals",
    issuer: "Google",
    issued: "Jun 2020",
    credentialId: "EMKSHLFBBEPJ",
  },
];

export default function Certifications() {
  return (
    <section className="py-24 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-50 mb-12">
          Certifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTS.map((cert) => (
            <div
              key={cert.credentialId}
              className="flex gap-4 p-6 rounded-2xl border border-gray-700 bg-gray-800"
            >
              <div className="shrink-0">
                <Award size={32} className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-50 mb-1">
                  {cert.name}
                </h3>
                <p className="text-sm text-blue-400 mb-1">{cert.issuer}</p>
                <p className="text-xs text-gray-500 mb-2">Issued {cert.issued}</p>
                <p className="text-xs font-mono text-gray-500 bg-gray-900 px-2 py-1 rounded inline-block">
                  ID: {cert.credentialId}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
