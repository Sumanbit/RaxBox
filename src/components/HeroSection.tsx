import { ChefHat } from 'lucide-react';
import logo from "../assets/raxbox-logo.png";


export default function HeroSection() {
  return (
    <section className="text-center px-6 py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-red-900 to-red-700 p-6 rounded-full shadow-lg">
            <ChefHat size={48} className="text-amber-100" strokeWidth={1.5} />
          </div>
        </div>

        {/* <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-red-900 mb-4 tracking-tight">
          RaxBox
        </h1> */}
        <div className="flex flex-col items-center justify-center text-center">
  <img
    src={logo}
    alt="RaxBox Logo"
    className="w-64 h-auto mb-6"
  />
</div>

        {/* <img
  src={logo}
  alt="RaxBox Logo"
  className="w-48 md:w-56 lg:w-64 h-auto"
/> */}
         {/* <div className="flex flex-col items-center space-y-4">
  <div className="w-40 md:w-52">
    <img
      src={logo}
      alt="RaxBox Catering Logo"
      className="w-full h-auto object-contain"
    />
  </div> */}


        <p className="text-xl md:text-2xl text-red-800 mb-6 font-light italic">
          Premium Catering for Every Occasion
        </p>

        <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
          From intimate gatherings to grand celebrations, we bring exquisite flavors
          and impeccable service to your special moments. Let us make your event unforgettable.
        </p>
      </div>
    </section>
  );
}
