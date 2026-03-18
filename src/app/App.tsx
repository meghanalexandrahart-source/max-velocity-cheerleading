import { HeroSection } from "./components/HeroSection";
import { ClassFinderSection } from "./components/ClassFinderSection";
import { WeeklyScheduleSection } from "./components/WeeklyScheduleSection";
import { CoachesSection } from "./components/CoachesSection";
import { CompetitiveTeamsSection } from "./components/CompetitiveTeamsSection";
import { CommunitySection } from "./components/CommunitySection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FinalCTASection } from "./components/FinalCTASection";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import logoImg from "figma:asset/adea34142c996f32916d7c6f760c050c22e08ae4.png";
import { Menu, X, Facebook, Instagram, Youtube } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <nav className="bg-black shadow-lg sticky top-0 z-50 border-b-4 border-[#29c6bc]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <ImageWithFallback
                src={logoImg}
                alt="Max Velocity Cheer Logo"
                className="h-16 md:h-20 w-auto object-contain hover:scale-105 transition-transform"
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-6 items-center">
              <button className="text-white hover:text-[#29c6bc] font-semibold transition">Classes</button>
              <button className="text-white hover:text-[#29c6bc] font-semibold transition">Schedule</button>
              <button className="text-white hover:text-[#29c6bc] font-semibold transition">Coaches</button>
              <button className="text-white hover:text-[#29c6bc] font-semibold transition">Teams</button>
              <button className="text-white hover:text-[#29c6bc] font-semibold transition">Contact</button>
              <button className="bg-[#fb04ca] hover:bg-[#d003a8] text-white px-6 py-2 rounded-lg font-bold transition shadow-md">
                Book Trial
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-3">
              <button className="text-white hover:text-[#29c6bc] font-semibold text-left">Classes</button>
              <button className="text-white hover:text-[#29c6bc] font-semibold text-left">Schedule</button>
              <button className="text-white hover:text-[#29c6bc] font-semibold text-left">Coaches</button>
              <button className="text-white hover:text-[#29c6bc] font-semibold text-left">Teams</button>
              <button className="text-white hover:text-[#29c6bc] font-semibold text-left">Contact</button>
              <button className="bg-[#fb04ca] hover:bg-[#d003a8] text-white px-6 py-2 rounded-lg font-bold">
                Book Trial
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Homepage Sections */}
      <HeroSection />
      <ClassFinderSection />
      <WeeklyScheduleSection />
      <CoachesSection />
      <CompetitiveTeamsSection />
      <CommunitySection />
      <TestimonialsSection />
      <FinalCTASection />

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Column 1 - Brand */}
            <div>
              <div className="text-2xl font-extrabold mb-4">
                <span className="text-[#29c6bc]">MAX VELOCITY</span>
                <br />
                <span className="text-[#fb04ca]">CHEER</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Kitsap County's premier cheerleading and tumbling gym, building champions since 2015.
              </p>
            </div>

            {/* Column 2 - Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-[#29c6bc]">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white cursor-pointer transition">About Us</li>
                <li className="hover:text-white cursor-pointer transition">Class Schedule</li>
                <li className="hover:text-white cursor-pointer transition">Pricing</li>
                <li className="hover:text-white cursor-pointer transition">Registration</li>
              </ul>
            </div>

            {/* Column 3 - Programs */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-[#29c6bc]">Programs</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white cursor-pointer transition">Recreational Classes</li>
                <li className="hover:text-white cursor-pointer transition">Competitive Teams</li>
                <li className="hover:text-white cursor-pointer transition">Private Lessons</li>
                <li className="hover:text-white cursor-pointer transition">Summer Camps</li>
              </ul>
            </div>

            {/* Column 4 - Contact */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-[#29c6bc]">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Phone: (555) 123-4567</li>
                <li>Email: info@maxvelocity.com</li>
                <li>Location: Kitsap County, WA</li>
              </ul>
              
              {/* Social Media */}
              <div className="mt-6">
                <h5 className="font-bold mb-3 text-[#29c6bc]">Follow Us</h5>
                <div className="flex gap-3">
                  <button className="bg-[#29c6bc] hover:bg-[#20a89d] p-2 rounded-full transition">
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button className="bg-[#fb04ca] hover:bg-[#d003a8] p-2 rounded-full transition">
                    <Instagram className="w-5 h-5" />
                  </button>
                  <button className="bg-[#fb04ca] hover:bg-[#d003a8] p-2 rounded-full transition">
                    <Youtube className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
            <p>© 2026 Max Velocity Cheer | Kitsap County, Washington | All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}