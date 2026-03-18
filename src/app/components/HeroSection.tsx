import { ImageWithFallback } from "./figma/ImageWithFallback";
import heroImg from "figma:asset/c10e45d5d3aab8ed7288049ee047185d4dc6f42a.png";

export function HeroSection() {
  return (
    <section className="relative bg-black text-white overflow-hidden min-h-screen flex flex-col">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src={heroImg}
          alt="Max Velocity Cheer athletes stunting"
          className="w-full h-full object-cover md:object-right object-center opacity-85"
        />
        {/* Gradients to ensure text and logo readability without fully blocking the center/right of the image */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90"></div>
      </div>

      {/* Main Content Area - pushed to the bottom left to avoid covering the image */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 md:pb-32 w-full mt-auto pt-24">
        <div className="max-w-2xl">
          {/* Tagline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 text-white italic drop-shadow-2xl tracking-wider uppercase">
            "CHEER UNTIL <span className="text-[#fb04ca]">IT HURTS</span>"
          </h2>

          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl leading-relaxed drop-shadow-md font-medium">
            Join the elite standard of youth cheerleading and tumbling in Kitsap County. 
            From tiny novices to worlds-level athletes, find your place in our family.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5">
            <button className="bg-[#fb04ca] hover:bg-[#d003a8] text-white px-8 py-4 rounded-lg text-lg font-bold shadow-xl transform transition hover:scale-105 hover:shadow-2xl text-center uppercase tracking-wide">
              Book a Trial Class
            </button>
            <button className="bg-black/50 backdrop-blur-sm border-2 border-[#29c6bc] hover:bg-[#29c6bc] text-white px-8 py-4 rounded-lg text-lg font-bold shadow-xl transform transition hover:scale-105 hover:shadow-2xl text-center uppercase tracking-wide">
              Explore Programs
            </button>
          </div>

          {/* Location Badge */}
          <div className="mt-10 inline-flex items-center gap-2 bg-black/60 backdrop-blur-sm px-6 py-3 rounded-full text-sm md:text-base font-semibold border border-[#fb04ca] shadow-lg">
            <span className="text-xl">📍</span> 
            <span>Kitsap County, Washington</span>
          </div>
        </div>
      </div>

      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12 md:h-24">
          <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}