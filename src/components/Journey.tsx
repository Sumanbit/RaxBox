import { Award, Globe, Heart, TrendingUp } from 'lucide-react';

export default function Journey() {
  const qualities = [
    {
      icon: Heart,
      title: "Resilient Spirit",
      description: "Transformed adversity into strength, rising from every setback with unwavering determination"
    },
    {
      icon: TrendingUp,
      title: "Relentless Growth",
      description: "From hotel management student to international chef, constantly evolving and mastering new cuisines"
    },
    {
      icon: Globe,
      title: "Global Explorer",
      description: "Chennai to Bangalore, Kolkata to Kuwait, Doha to Wales—each destination a new chapter of excellence"
    },
    {
      icon: Award,
      title: "Master Craftsman",
      description: "Italian, Arabic, Lebanese, French cuisines—a culinary artist who speaks the universal language of flavor"
    }
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            A Journey of Excellence
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Today we celebrate not just a birthday, but a testament to what the human spirit can achieve
            when fueled by passion, persistence, and an unshakeable belief in tomorrow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {qualities.map((quality, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-amber-900/20 hover:border-amber-500/40 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                    <quality.icon className="w-6 h-6 text-slate-900" strokeWidth={2} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-amber-300 mb-2">
                    {quality.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {quality.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-amber-900/30 to-amber-800/30 rounded-2xl p-8 md:p-12 border border-amber-700/30">
          <p className="text-2xl md:text-3xl text-white font-light text-center leading-relaxed italic">
            "Some minds bloom in books, others in bruises and belief.
            <span className="block mt-4 text-amber-300">
              You chose the fire, and emerged forged in excellence."
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
