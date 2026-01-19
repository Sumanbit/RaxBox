import { BookOpen } from 'lucide-react';

export default function Poem() {
  const poemLines = `From a village where words could wound like stones
where silence learned fear before it learned hope
a boy rose quietly watching
breathing patience like a second lung

Born to Bhabananda Maity
on the edge of winter, 18th January 1992
he arrived with ordinary cries
unaware he would someday season fate itself

School days passed in gentle light
life tasted kind then, almost sweet
but after the final bell faded
reality sharpened its knives
He was no scholar crowned with chalk dust praise
yet life has many classrooms
some teach on blackboards
some teach in fire
He chose the second

He learned that some minds bloom in books
others in bruises and belief
so he began to shape tomorrow
one stubborn step at a time

Twelve passed in 2010
and in 2011 hope packed its bags
B.Sc. in Hotel Management
Chhatrapati Shahu Ji Maharaj University
There fate tested him harshly
a broken hand from a bike accident
a mind slipping into depression
yet he kept moving
flowing with the current
even while imagining wings
as the sea closed over his head

College ended with mixed memories
joy and regret sharing the same room
and the real kitchens opened their doors

Vivanta by Taj Fisherman's Cove Chennai
where discipline first taught him respect
DoubleTree Suites by Hilton Bangalore followed
short but demanding lessons in endurance
Then Taj Club House Chennai
where quality became a promise
and responsibility learned his name

Kolkata called through JW Marriott
a pre opening dream shaped by sleepless nights
HACCP and SFSMS guided daily work
menus planned, recipes standardised
operations managed across every meal
as a Demi Chef de Partie
learning how standards protect integrity

Then the pace quickened
almost unstoppable
Kuwait City welcomed him at Almond and Co
Italian kitchens and foreign nights
Then came lockdown
silence, uncertainty, hunger
one day only mop khichdi on the plate
tears falling into it
there reality spoke without mercy

Still his eyes lifted upward
even hunger could not starve belief
he dreamed of the Qatar World Cup 2022
and belief quietly waited

Doha answered
Vyra Suites brought heat and responsibility
Arabic and Lebanese cuisines
a busy hot kitchen under his command
Chef de Partie once again
Then La Serra at DoubleTree by Hilton Doha
French cuisine, precision and restraint
sauces disciplined
plates carrying pride

Another dream grew quietly
a first world horizon
earned, not gifted
Wales in the United Kingdom
secured through persistence

This long road was built on patience
strong networks
and unbreakable determination
Once his family did not cheer loudly
school marks failed to impress
but time carried him where results never could

Now he stands alone in foreign streets
no childhood friends
no familiar faces
no family to soften difficult nights
work trauma waits silently in such isolation
because strength also needs comfort

Yet he remains
a believer in standards and structure
a team player
a creator of warmth in steel kitchens
From toxic soil he forged clean fire

Some stories remain unknown to many
half known to some
fully known to only a few
But every dish he serves remembers
the boy who chose life's classroom
and learned to fly
while drowning`;

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <BookOpen className="w-12 h-12 text-amber-400" strokeWidth={1.5} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            A Recipe for Sky
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mb-6"></div>
          <p className="text-lg text-slate-400 italic">
            Your story, written in courage and perseverance
          </p>
        </div>

        <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-amber-900/30 shadow-2xl">
          <div className="prose prose-invert prose-lg max-w-none">
            <pre className="whitespace-pre-wrap font-serif text-slate-200 leading-relaxed text-base md:text-lg">
              {poemLines}
            </pre>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-slate-400 italic text-sm md:text-base">
            Every line a chapter, every word a milestone in your extraordinary journey
          </p>
        </div>
      </div>
    </section>
  );
}
