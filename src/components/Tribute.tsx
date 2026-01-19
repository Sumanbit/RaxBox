import { Cake, Gift, Star, Heart } from 'lucide-react';

export default function Tribute() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center gap-3 mb-6">
            <Cake className="w-10 h-10 text-amber-400 animate-bounce" strokeWidth={1.5} />
            <Gift className="w-10 h-10 text-amber-400 animate-bounce delay-100" strokeWidth={1.5} />
            <Star className="w-10 h-10 text-amber-400 animate-bounce delay-200" strokeWidth={1.5} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My Wishes for You
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto"></div>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-amber-900/30 to-slate-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-amber-700/30">
            <div className="flex items-start gap-4">
              <Heart className="w-8 h-8 text-amber-400 flex-shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="text-2xl font-semibold text-amber-300 mb-4">
                  On This Special Day
                </h3>
                <p className="text-slate-200 text-lg leading-relaxed mb-4">
                  May this birthday be a moment of reflection on how far you've traveled and how much you've conquered.
                  From village streets to world-class kitchens across continents—your journey is nothing short of extraordinary.
                </p>
                <p className="text-slate-200 text-lg leading-relaxed">
                  You've stood alone in foreign lands, weathered storms that would break most men, and emerged stronger each time.
                  Your story isn't just about success—it's about the unbreakable human spirit.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-amber-900/20">
              <h4 className="text-xl font-semibold text-amber-300 mb-3">
                For Your Career
              </h4>
              <p className="text-slate-300 leading-relaxed">
                May every kitchen you command flourish under your expertise. May your dishes continue to tell stories
                of passion, precision, and excellence. From Italian to French, Arabic to Lebanese—you've mastered them all.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-amber-900/20">
              <h4 className="text-xl font-semibold text-amber-300 mb-3">
                For Your Spirit
              </h4>
              <p className="text-slate-300 leading-relaxed">
                May you find comfort even in isolation, knowing that true strength doesn't require an audience.
                Your resilience has been your greatest recipe—teaching us all how to transform adversity into achievement.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-amber-900/20">
              <h4 className="text-xl font-semibold text-amber-300 mb-3">
                For Your Future
              </h4>
              <p className="text-slate-300 leading-relaxed">
                May the horizons ahead be filled with opportunities that match your ambition. Wales is just another chapter—
                there are many more pages to write in your remarkable story.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-amber-900/20">
              <h4 className="text-xl font-semibold text-amber-300 mb-3">
                For Your Heart
              </h4>
              <p className="text-slate-300 leading-relaxed">
                May you know that though oceans separate us, our pride in you knows no distance.
                Every scar you carry is a medal of honor, every tear a seed that grew into triumph.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-amber-500/30 text-center">
            <p className="text-3xl md:text-4xl font-light text-white leading-relaxed italic mb-6">
              "You learned to fly while drowning—
              <span className="block mt-3 text-amber-300 font-normal">
                and that makes you unstoppable."
              </span>
            </p>
            <div className="h-0.5 w-48 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto my-8"></div>
            <p className="text-2xl text-slate-300 font-light">
              Happy Birthday, Brother
            </p>
            <p className="text-lg text-amber-300 mt-4">
              May this year bring you everything your brave heart deserves
            </p>
          </div>

          <div className="text-center pt-8">
            <p className="text-slate-400 text-lg italic">
              From toxic soil you forged clean fire—
            </p>
            <p className="text-amber-300 text-xl font-semibold mt-2">
              and the world is brighter for it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
