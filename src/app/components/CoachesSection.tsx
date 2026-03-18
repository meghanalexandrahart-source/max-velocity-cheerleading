import { Award } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function CoachesSection() {
  const coaches = [
    {
      name: "Sarah Mitchell",
      specialty: "Tumbling Director",
      experience: "12 Years",
      image: "figma:asset/34ce06a5faf6121a6f5b26454638cdc250f30386.png"
    },
    {
      name: "Mike Johnson",
      specialty: "Competitive Teams Director",
      experience: "8 Years",
      image: "figma:asset/c10e45d5d3aab8ed7288049ee047185d4dc6f42a.png"
    },
    {
      name: "Jessica Rodriguez",
      specialty: "Head Cheer Coach",
      experience: "10 Years",
      image: "figma:asset/4e317485f950831424f3e419e2e1d199e9925639.png"
    },
    {
      name: "Emily Chen",
      specialty: "Tumbling & Cheer Specialist",
      experience: "6 Years",
      image: "figma:asset/a00a574ef317c0f7e072415f02722b5b5b4a481f.png"
    },
    {
      name: "David Thompson",
      specialty: "Senior Teams Coach",
      experience: "15 Years",
      image: "figma:asset/34ce06a5faf6121a6f5b26454638cdc250f30386.png"
    },
    {
      name: "Rachel Anderson",
      specialty: "Cheer & Stunting Coach",
      experience: "9 Years",
      image: "figma:asset/4e317485f950831424f3e419e2e1d199e9925639.png"
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-4">
            Meet Our Coaches
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            World-class coaches dedicated to developing champions
          </p>
        </div>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 overflow-x-auto pb-8 -mx-6 px-6 md:mx-0 md:px-0 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {coaches.map((coach, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-lg overflow-hidden transform transition md:hover:scale-105 md:hover:shadow-2xl group border-2 border-gray-200 min-w-[85vw] sm:min-w-[350px] md:min-w-0 snap-center flex flex-col"
            >
              {/* Coach Photo */}
              <div className="relative h-72 overflow-hidden">
                <ImageWithFallback
                  src={coach.image}
                  alt={coach.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
              </div>

              <div className="p-6">
                {/* Coach Name */}
                <h3 className="text-2xl font-bold text-black mb-2">{coach.name}</h3>

                {/* Specialty */}
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-[#29c6bc]" />
                  <span className="text-[#29c6bc] font-semibold">{coach.specialty}</span>
                </div>

                {/* Experience */}
                <p className="text-gray-700 mb-4">
                  <span className="font-semibold">{coach.experience}</span> of coaching experience
                </p>

                {/* CTA Button */}
                <button className="w-full bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold transition shadow-md hover:shadow-lg">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}