export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-slate-700/50">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">
          <p className="text-slate-300 text-lg mb-2">
            January 18, 1992 — January 18, 2025
          </p>
          <p className="text-amber-300 text-xl font-semibold">
            33 Years of Extraordinary Life
          </p>
        </div>

        <div className="h-0.5 w-32 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto my-8"></div>

        <p className="text-slate-400 italic max-w-2xl mx-auto leading-relaxed">
          This tribute is a small reflection of an immense journey. Your story inspires us all
          to believe that no matter where we start, with determination and courage,
          we can reach any destination we dare to dream.
        </p>

        <div className="mt-8">
          <p className="text-slate-500 text-sm">
            © Suman Kr Maity
          </p>
        </div>
      </div>
    </footer>
  );
}
