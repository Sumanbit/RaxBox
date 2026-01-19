import { MapPin } from 'lucide-react';

export default function Timeline() {
  const milestones = [
    {
      year: "1992",
      location: "Birth",
      title: "The Beginning",
      description: "Born on January 18th to Bhabananda Maity in a village where dreams were considered luxuries"
    },
    {
      year: "2011",
      location: "Kanpur, India",
      title: "Hotel Management",
      description: "B.Sc. at Chhatrapati Shahu Ji Maharaj University—where resilience was tested through injury and depression"
    },
    {
      year: "2014-2017",
      location: "Chennai & Bangalore",
      title: "Foundation Years",
      description: "Taj Fisherman's Cove, DoubleTree Hilton, Taj Club House—where discipline met dedication"
    },
    {
      year: "2018",
      location: "Kolkata, India",
      title: "JW Marriott",
      description: "Demi Chef de Partie during pre-opening—mastering HACCP standards and menu standardization"
    },
    {
      year: "2019-2020",
      location: "Kuwait City",
      title: "International Leap",
      description: "Almond and Co—Italian cuisine and foreign horizons, then lockdown taught the hardest lessons"
    },
    {
      year: "2021-2023",
      location: "Doha, Qatar",
      title: "World Cup Dreams",
      description: "Vyra Suites and La Serra at DoubleTree—Arabic, Lebanese, and French cuisines as Chef de Partie"
    },
    {
      year: "2024",
      location: "Wales, UK",
      title: "First World Achievement",
      description: "Secured through persistence and determination—a dream earned, not gifted"
    },
    {
      year: "2025",
      location: "Today",
      title: "Your Birthday",
      description: "Celebrating the journey, honoring the strength, and looking forward to the horizons yet to conquer"
    }
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Path of a Champion
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mb-6"></div>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Each step a victory, each destination a testament to your unwavering spirit
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 transform md:-translate-x-1/2"></div>

          {milestones.map((milestone, index) => (
            <div
              key={index}
              className={`relative mb-12 ${
                index % 2 === 0 ? 'md:text-right' : 'md:text-left'
              }`}
            >
              <div className={`flex items-center gap-8 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'
              } flex-row`}>
                <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} pl-20 md:pl-0`}>
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-amber-900/20 hover:border-amber-500/40 transition-all duration-300 hover:transform hover:scale-105">
                    <div className={`flex items-center gap-2 mb-2 ${
                      index % 2 === 0 ? 'md:justify-end' : 'justify-start'
                    } justify-start`}>
                      <MapPin className="w-4 h-4 text-amber-400" />
                      <span className="text-sm text-amber-300">{milestone.location}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center border-4 border-slate-900 shadow-lg">
                    <span className="text-slate-900 font-bold text-sm">
                      {milestone.year}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
