import { Trophy, Activity, Tent, Sparkles, UserPlus } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ClassFinderSection() {
  const programs = [
    {
      name: "Competition Cheer Squads",
      subtitle: "TRY OUTS COMING SOON!",
      description: "Ready to take your cheerleading to the next level? Our competition squads are divided by age and skill level for athletes looking to be a part of competitive cheerleading in a fun & safe environment.",
      icon: Trophy,
      color: "from-[#29c6bc] to-[#20a89d]",
      image: "figma:asset/a00a574ef317c0f7e072415f02722b5b5b4a481f.png"
    },
    {
      name: "Classes & Clinics",
      subtitle: "OPEN ENROLLMENT NOW!",
      description: "Focus on specific aspects of cheerleading like mastering jump skills, flexibility, strength, and base/flyer specific training. We also proudly offer our new cheerabilities classes!",
      icon: Sparkles,
      color: "from-[#fb04ca] to-[#d003a8]",
      image: "figma:asset/34ce06a5faf6121a6f5b26454638cdc250f30386.png"
    },
    {
      name: "Cheer Camp",
      subtitle: "SEE YOU NEXT SUMMER!!",
      description: "Join our 3-day Cheer Camp to learn cheers, stunting, and basic movements. A fun-filled experience to learn team building and discover what cheerleading is all about!",
      icon: Tent,
      color: "from-[#29c6bc] to-[#20a89d]",
      image: "figma:asset/4e317485f950831424f3e419e2e1d199e9925639.png"
    },
    {
      name: "Tumbling",
      subtitle: "OPEN FOR PUBLIC TUMBLING!!",
      description: "Trying to make a team or just enjoy tumbling for fun? We offer a variety of tumbling classes for all needs and ability levels. Stop trying to learn off social media and learn to flip safely!",
      icon: Activity,
      color: "from-[#fb04ca] to-[#d003a8]",
      image: "figma:asset/c10e45d5d3aab8ed7288049ee047185d4dc6f42a.png"
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-4 uppercase tracking-wide">
            Our Programs
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Find the perfect fit for your athlete at Max Velocity Cheer.
          </p>
        </div>
        
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 overflow-x-auto pb-8 -mx-6 px-6 md:mx-0 md:px-0 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition md:hover:-translate-y-2 hover:shadow-2xl group border border-gray-100 flex flex-col min-w-[85vw] sm:min-w-[350px] md:min-w-0 snap-center"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <ImageWithFallback
                    src={program.image}
                    alt={program.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700 grayscale"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${program.color} opacity-70 group-hover:opacity-50 transition duration-500`}></div>
                  
                  {/* Floating Icon */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg transform group-hover:rotate-12 transition">
                    <Icon className="w-6 h-6 text-black" />
                  </div>

                  {/* Badges Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="bg-black/90 text-white px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider backdrop-blur-sm shadow-sm inline-block">
                      {program.subtitle}
                    </span>
                  </div>
                </div>
              
                <div className="p-6 flex flex-col flex-grow bg-white relative">
                  {/* Decorative accent bar */}
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${program.color}`}></div>

                  {/* Program Name */}
                  <h3 className="text-2xl font-black text-black mb-4 leading-tight uppercase">{program.name}</h3>
              
                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed flex-grow">
                    {program.description}
                  </p>
              
                  {/* CTA Button */}
                  <button className="w-full bg-gray-50 hover:bg-black text-black hover:text-white border-2 border-gray-200 hover:border-black px-6 py-3 rounded-lg font-bold transition-all duration-300 uppercase tracking-wide text-sm flex items-center justify-center gap-2 group/btn mt-auto">
                    Learn More
                    <UserPlus className="w-4 h-4 opacity-50 group-hover/btn:opacity-100" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-gradient-to-r from-black via-gray-900 to-black rounded-2xl p-8 md:p-12 text-center shadow-2xl border-b-4 border-[#29c6bc]">
          <h3 className="text-3xl font-extrabold text-white mb-4 uppercase">Set up a Tumble Evaluation</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
            Ready to learn how to flip in our safe, fun environment? Email us today to get started.
          </p>
          <a href="mailto:maxvelocitycheer@gmail.com" className="inline-block bg-[#fb04ca] hover:bg-[#d003a8] text-white px-8 py-4 rounded-xl font-bold shadow-xl transform transition hover:scale-105 uppercase tracking-wide text-lg">
            maxvelocitycheer@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}