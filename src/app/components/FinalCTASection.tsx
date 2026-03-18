import { Phone, Mail, MapPin } from "lucide-react";

export function FinalCTASection() {
  return (
    <section className="relative bg-black text-white py-20 md:py-32 overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-[#29c6bc]/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#fb04ca]/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
          Join the Max Velocity Cheer Family
        </h2>

        <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-300 leading-relaxed">
          Start your journey with Kitsap County's premier cheerleading and tumbling gym. 
          Book your trial class today and experience the difference!
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <button className="bg-[#fb04ca] hover:bg-[#d003a8] text-white px-12 py-5 rounded-xl text-xl font-bold shadow-2xl transform transition hover:scale-105">
            BOOK A TRIAL CLASS
          </button>
          <button className="bg-[#29c6bc] hover:bg-[#20a89d] text-white px-12 py-5 rounded-xl text-xl font-bold shadow-2xl transform transition hover:scale-105">
            CONTACT THE GYM
          </button>
        </div>

        {/* Contact Info Block */}
        <div className="bg-gray-900/60 backdrop-blur-lg border-2 border-[#29c6bc] rounded-2xl p-8 inline-block shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="flex items-start gap-4">
              <div className="bg-[#29c6bc] p-3 rounded-lg">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold mb-1 text-lg">LOCATION</p>
                <p className="text-gray-300">Kitsap County, Washington</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-[#fb04ca] p-3 rounded-lg">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold mb-1 text-lg">PHONE</p>
                <p className="text-gray-300">(555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-[#29c6bc] p-3 rounded-lg">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold mb-1 text-lg">EMAIL</p>
                <p className="text-gray-300">info@maxvelocitycheer.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}