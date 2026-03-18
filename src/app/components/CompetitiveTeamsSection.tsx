import { Trophy, Medal, Award, Star, Zap, Flame, Upload, Edit2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import teamPhotoImg from "figma:asset/a00a574ef317c0f7e072415f02722b5b5b4a481f.png";
import { useState } from "react";

export function CompetitiveTeamsSection() {
  const [isEditing, setIsEditing] = useState(false);
  const [currentImage, setCurrentImage] = useState(teamPhotoImg);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
        setCurrentImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const teams = [
    {
      name: "Mel's Bells",
      level: "Tiny/Mini Novice",
      highlights: "Regional Champions 2025",
      wins: "Undefeated Season",
      icon: Award,
      color: "from-[#fb04ca] to-[#d003a8]",
      image: "figma:asset/34ce06a5faf6121a6f5b26454638cdc250f30386.png"
    },
    {
      name: "Twilight",
      level: "Youth Prep",
      highlights: "State Championship Finalists",
      wins: "3 First Place Finishes",
      icon: Star,
      color: "from-[#29c6bc] to-[#20a89d]",
      image: "figma:asset/4e317485f950831424f3e419e2e1d199e9925639.png"
    },
    {
      name: "Mocking Jay",
      level: "Junior Elite",
      highlights: "National Qualifiers",
      wins: "5 Competition Wins",
      icon: Medal,
      color: "from-[#fb04ca] to-[#d003a8]",
      image: "figma:asset/c10e45d5d3aab8ed7288049ee047185d4dc6f42a.png"
    },
    {
      name: "Divergent",
      level: "Senior Level 3",
      highlights: "Summit Contenders",
      wins: "Grand Champions",
      icon: Zap,
      color: "from-[#29c6bc] to-[#20a89d]",
      image: "figma:asset/a00a574ef317c0f7e072415f02722b5b5b4a481f.png"
    },
    {
      name: "Phoenix Rising",
      level: "Senior Level 4",
      highlights: "NCA All-Star Nationals",
      wins: "Best Choreography Award",
      icon: Flame,
      color: "from-[#fb04ca] to-[#d003a8]",
      image: "figma:asset/34ce06a5faf6121a6f5b26454638cdc250f30386.png"
    },
    {
      name: "Onyx Storm",
      level: "Senior Coed Level 5",
      highlights: "Worlds Team",
      wins: "Multiple Grand Champion Titles",
      icon: Trophy,
      color: "from-[#29c6bc] to-[#20a89d]",
      image: "figma:asset/4e317485f950831424f3e419e2e1d199e9925639.png"
    },
  ];

  return (
    <section className="bg-black text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Competitive Cheer Teams
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Elite athletes competing at the highest levels
          </p>
        </div>

        {/* Full Image Showcase */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-12 group">
          <ImageWithFallback
            src={currentImage}
            alt="Competitive cheer team"
            className="w-full h-auto object-contain grayscale"
          />
          
          {/* Edit Button */}
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="absolute top-4 right-4 bg-[#fb04ca] hover:bg-[#d003a8] text-white px-4 py-2 rounded-lg font-bold shadow-lg transform transition hover:scale-105 flex items-center gap-2 opacity-0 group-hover:opacity-100"
          >
            <Edit2 className="w-4 h-4" />
            {isEditing ? "Cancel" : "Edit Image"}
          </button>

          {isEditing && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
              <label className="bg-[#fb04ca] hover:bg-[#d003a8] text-white px-12 py-6 rounded-lg text-xl font-bold shadow-xl transform transition hover:scale-105 cursor-pointer flex items-center gap-3">
                <Upload className="w-6 h-6" />
                Upload New Image
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
            </div>
          )}
        </div>

        {/* Description Text Block */}
        <div className="bg-gray-900 rounded-xl p-8 mb-16 border-2 border-[#29c6bc]">
          <h3 className="text-3xl font-bold mb-4 text-center">Elite Competition Program</h3>
          <p className="text-lg leading-relaxed text-gray-200">
            Our competitive cheer teams represent the pinnacle of athletic excellence at Max Velocity Cheer. 
            Athletes train year-round to compete at regional, state, and national competitions. Our teams have 
            consistently earned top placements and championship titles across multiple divisions. Join a legacy 
            of champions and take your skills to the next level. Building champions through dedication, teamwork, and excellence.
          </p>
        </div>

        {/* Team Cards */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 overflow-x-auto pb-8 -mx-6 px-6 md:mx-0 md:px-0 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {teams.map((team, index) => {
            const Icon = team.icon;
            return (
              <div 
                key={index} 
                className="bg-white text-black rounded-xl shadow-xl overflow-hidden transform transition hover:scale-105 hover:shadow-2xl border-2 border-gray-700 flex flex-col min-w-[85vw] sm:min-w-[350px] md:min-w-0 snap-center"
              >
                {/* Team Badge/Icon */}
                <div className={`bg-gradient-to-r ${team.color} text-white p-6 text-center relative`}>
                  <Icon className="w-12 h-12 mx-auto mb-2" />
                  <h3 className="text-2xl font-black uppercase tracking-wide">{team.name}</h3>
                  <span className="inline-block mt-2 bg-black/30 px-3 py-1 rounded-full text-sm font-semibold">
                    {team.level}
                  </span>
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  {/* Highlights */}
                  <div className="mb-4">
                    <p className="text-sm font-bold text-gray-600 mb-1">Competition Highlights:</p>
                    <p className="text-base font-semibold text-black">{team.highlights}</p>
                  </div>

                  {/* Championship Wins */}
                  <div className="mb-6">
                    <p className="text-sm font-bold text-gray-600 mb-1">Recent Achievements:</p>
                    <p className="text-base font-semibold text-black">{team.wins}</p>
                  </div>

                  {/* Team Photo Placeholder */}
                  <div className="relative h-48 mt-auto rounded-lg overflow-hidden border border-gray-200 group">
                    <ImageWithFallback
                      src={team.image}
                      alt={team.name}
                      className="w-full h-full object-cover grayscale transition duration-500 group-hover:grayscale-0"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button className="bg-[#fb04ca] hover:bg-[#d003a8] text-white px-12 py-4 rounded-lg text-xl font-bold shadow-xl transform transition hover:scale-105">
            LEARN ABOUT TEAMS
          </button>
        </div>
      </div>
    </section>
  );
}