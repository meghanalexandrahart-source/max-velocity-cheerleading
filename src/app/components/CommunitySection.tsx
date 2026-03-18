import {
  Heart,
  Calendar as CalendarIcon,
  TrendingUp,
  Users,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import cheerleaderOfWeekImg from "figma:asset/34ce06a5faf6121a6f5b26454638cdc250f30386.png";

export function CommunitySection() {
  const photoGridItems = [
    {
      title: "Athletes Training",
      image: "figma:asset/c10e45d5d3aab8ed7288049ee047185d4dc6f42a.png",
    },
    {
      title: "Competition Action",
      image: "figma:asset/a00a574ef317c0f7e072415f02722b5b5b4a481f.png",
    },
    {
      title: "Team Celebration",
      image: "figma:asset/4e317485f950831424f3e419e2e1d199e9925639.png",
    },
    {
      title: "Award Ceremony",
      image: "figma:asset/34ce06a5faf6121a6f5b26454638cdc250f30386.png",
    },
    {
      title: "Practice Session",
      image: "figma:asset/c10e45d5d3aab8ed7288049ee047185d4dc6f42a.png",
    },
    {
      title: "Group Photo",
      image: "figma:asset/a00a574ef317c0f7e072415f02722b5b5b4a481f.png",
    },
  ];

  const communityItems = [
    {
      title: "Mentorship Program",
      description:
        "Senior athletes guiding our upcoming stars with care and support.",
      icon: Users,
      color: "from-[#fb04ca] to-[#d003a8]",
    },
    {
      title: "Gym Events",
      description:
        "Team building, showcases, and family nights",
      icon: CalendarIcon,
      color: "from-[#29c6bc] to-[#20a89d]",
    },
    {
      title: "Competition Highlights",
      description: "Regional and national competition coverage",
      icon: TrendingUp,
      color: "from-[#fb04ca] to-[#d003a8]",
    },
  ];

  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-4">
            The Max Velocity Family
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            More than athletes — we're a community of champions
          </p>
        </div>

        {/* Cheerleader of the Week */}
        <div className="mb-20 bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-[#fb04ca] flex flex-col md:flex-row transform transition duration-300 hover:shadow-3xl hover:-translate-y-1">
          <div className="md:w-5/12 relative h-96 md:h-auto">
            <ImageWithFallback
              src={cheerleaderOfWeekImg}
              alt="Cheerleader of the Week"
              className="w-full h-full object-cover grayscale transition duration-500 hover:grayscale-0"
            />
            <div className="absolute top-6 left-6 bg-[#fb04ca] text-white px-5 py-2.5 rounded-full font-bold shadow-lg flex items-center gap-2 text-lg">
              <Heart className="w-6 h-6 fill-current" />
              Cheerleader of the Week
            </div>
          </div>
          <div className="md:w-7/12 p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-white to-gray-50">
            <h3 className="text-4xl md:text-5xl font-extrabold text-black mb-2">
              Sarah J.
            </h3>
            <div className="space-y-6">
              <p className="text-xl font-bold text-[#29c6bc] uppercase tracking-wide">
                Excellence in Teamwork & Self-Love
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                "Sarah always brings an incredible positive
                energy to practice. She doesn't just focus on
                her own tumbling passes or stunts; she goes out
                of her way to uplift everyone around her. She
                reminds us all that true strength comes from
                believing in yourself and supporting your
                teammates."
              </p>
              <div className="pt-6 border-t-2 border-gray-100">
                <p className="font-semibold text-black italic text-lg bg-gray-100 p-6 rounded-xl border-l-4 border-[#fb04ca]">
                  "I love cheering because we win together, we
                  fall together, and we rise together. Believing
                  in myself means I can be a better base for my
                  flyers."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
          {photoGridItems.map((item, index) => (
            <div
              key={index}
              className="relative h-64 rounded-xl overflow-hidden shadow-lg group cursor-pointer border-2 border-gray-200"
            >
              <ImageWithFallback
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300 grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-semibold text-lg">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Community Items */}
        <div className="flex md:grid md:grid-cols-3 gap-6 md:gap-8 overflow-x-auto pb-8 -mx-6 px-6 md:mx-0 md:px-0 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {communityItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 transform transition hover:scale-105 hover:shadow-xl border-2 border-gray-200 min-w-[85vw] sm:min-w-[350px] md:min-w-0 snap-center"
              >
                <div
                  className={`bg-gradient-to-r ${item.color} w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-lg`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}