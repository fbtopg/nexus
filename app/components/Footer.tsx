interface FooterProps {
  name: string;
  year: number;
}

export default function Footer({ name, year }: FooterProps) {
  return (
    <footer className="border-t border-gray-800 py-8 px-6 bg-gray-950">
      <div className="max-w-6xl mx-auto text-center text-sm text-gray-600">
        © {year} {name}. Built with Next.js &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
