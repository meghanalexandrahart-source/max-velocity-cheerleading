import { useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: "My daughter gained confidence and amazing tumbling skills! The coaches are incredibly supportive and the gym feels like a second family.",
      parent: "Jennifer S.",
      rating: 5,
      location: "Bremerton, WA"
    },
    {
      quote: "Max Velocity transformed my son's athletic abilities. The competitive team program is outstanding and the sense of community is wonderful.",
      parent: "Michael T.",
      rating: 5,
      location: "Silverdale, WA"
    },
    {
      quote: "Best decision we ever made! Our kids love coming to practice and have made lifelong friends. The coaching staff truly cares about each athlete.",
      parent: "Amanda R.",
      rating: 5,
      location: "Port Orchard, WA"
    },
    {
      quote: "Exceptional gym with world-class coaching. Our daughter went from beginner to competitive team in just two years. Highly recommend!",
      parent: "David and Lisa M.",
      rating: 5,
      location: "Poulsbo, WA"
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-4">
            What Parents Say
          </h2>
          <p className="text-xl text-gray-700">
            Hear from the Max Velocity family
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-2xl shadow-2xl p-8 md:p-12 relative border-2 border-gray-200">
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 opacity-10">
              <Quote className="w-20 h-20 text-[#29c6bc]" />
            </div>

            {/* Star Rating */}
            <div className="flex justify-center mb-6">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="w-8 h-8 fill-[#fb04ca] text-[#fb04ca]" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-xl md:text-2xl text-center mb-6 text-black italic leading-relaxed relative z-10">
              "{currentTestimonial.quote}"
            </blockquote>

            {/* Parent Name & Location */}
            <div className="text-center">
              <p className="font-bold text-lg text-black">{currentTestimonial.parent}</p>
              <p className="text-gray-600">{currentTestimonial.location}</p>
            </div>
          </div>

          {/* Slider Controls */}
          <div className="flex justify-center items-center gap-6 mt-8">
            <button
              onClick={prevTestimonial}
              className="bg-[#29c6bc] hover:bg-[#20a89d] text-white p-3 rounded-full shadow-lg transform transition hover:scale-110"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-3 rounded-full transition ${
                    index === currentIndex ? "bg-[#fb04ca] w-8" : "bg-gray-300 w-3"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="bg-[#29c6bc] hover:bg-[#20a89d] text-white p-3 rounded-full shadow-lg transform transition hover:scale-110"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}