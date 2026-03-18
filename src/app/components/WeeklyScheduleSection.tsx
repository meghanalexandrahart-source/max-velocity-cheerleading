import { Calendar, Clock, MapPin } from "lucide-react";
import { useState } from "react";

export function WeeklyScheduleSection() {
  const [activeDay, setActiveDay] = useState("Monday");

  const schedule = {
    Monday: [
      { time: "4:00 PM - 5:00 PM", class: "Tiny Tumblers", coach: "Coach Sarah", age: "Ages 3-5", color: "bg-[#29c6bc]/20 border-[#29c6bc]" },
      { time: "5:00 PM - 6:00 PM", class: "Beginner Tumbling", coach: "Coach Mike", age: "Ages 6-8", color: "bg-[#fb04ca]/20 border-[#fb04ca]" },
      { time: "6:00 PM - 7:30 PM", class: "Advanced Cheer", coach: "Coach Jessica", age: "Ages 13+", color: "bg-gray-200 border-gray-400" },
    ],
    Tuesday: [
      { time: "4:00 PM - 5:00 PM", class: "Cheer Fundamentals", coach: "Coach Emily", age: "Ages 9-12", color: "bg-[#29c6bc]/20 border-[#29c6bc]" },
      { time: "5:30 PM - 7:30 PM", class: "Team Practice", coach: "Coach David", age: "Competitive", color: "bg-[#fb04ca]/20 border-[#fb04ca]" },
    ],
    Wednesday: [
      { time: "4:00 PM - 5:00 PM", class: "Tiny Tumblers", coach: "Coach Sarah", age: "Ages 3-5", color: "bg-[#29c6bc]/20 border-[#29c6bc]" },
      { time: "5:30 PM - 6:30 PM", class: "Back Handspring Class (BHS)", coach: "Max Velocity Gym", age: "Tumbling", color: "bg-[#fb04ca]/20 border-[#fb04ca]", isFeatured: true },
      { time: "6:30 PM - 8:30 PM", class: "Elite Team", coach: "Coach Jessica", age: "Senior", color: "bg-gray-200 border-gray-400" },
    ],
    Thursday: [
      { time: "4:00 PM - 5:00 PM", class: "Beginner Tumbling", coach: "Coach Emily", age: "Ages 6-8", color: "bg-[#29c6bc]/20 border-[#29c6bc]" },
      { time: "5:00 PM - 6:30 PM", class: "Cheer Fundamentals", coach: "Coach David", age: "Ages 9-12", color: "bg-[#fb04ca]/20 border-[#fb04ca]" },
      { time: "7:30 PM - 8:30 PM", class: "Back Handspring Class (BHS)", coach: "Max Velocity Gym", age: "Tumbling", color: "bg-black text-white border-[#29c6bc]", isFeatured: true },
    ],
  };

  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calendar className="w-10 h-10 text-[#29c6bc]" />
            <h2 className="text-4xl md:text-5xl font-extrabold text-black uppercase">
              Practices & Classes
            </h2>
          </div>
          <p className="text-xl text-gray-700">
            Featuring our highly requested Back Handspring (BHS) clinics this month!
          </p>
        </div>

        <div className="pb-4">
          {/* Mobile Tabs */}
          <div className="flex md:hidden overflow-x-auto gap-2 mb-6 snap-x snap-mandatory pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {Object.keys(schedule).map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`flex-shrink-0 px-6 py-3 rounded-full font-bold uppercase tracking-wide text-sm snap-center transition-all ${
                  activeDay === day 
                    ? "bg-black text-white shadow-lg scale-105" 
                    : "bg-white text-gray-600 border border-gray-200"
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(schedule).map(([day, classes]) => (
              <div 
                key={day} 
                className={`${activeDay === day ? 'block' : 'hidden'} md:block bg-white rounded-xl shadow-lg overflow-hidden border-2 border-gray-200`}
              >
                {/* Day Header */}
                <div className="bg-black text-white p-4 text-center">
                  <h3 className="font-bold text-xl uppercase tracking-wide">{day}</h3>
                </div>
                
                {/* Classes */}
                <div className="p-4 space-y-4">
                  {classes.map((item, index) => (
                    <div 
                      key={index} 
                      className={`${item.color} border-2 rounded-lg p-4 hover:shadow-md transition transform hover:-translate-y-1 ${item.isFeatured ? 'shadow-lg border-opacity-100 ring-2 ring-[#29c6bc] ring-offset-2' : ''}`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className={`w-4 h-4 ${item.isFeatured && item.color.includes('text-white') ? 'text-[#29c6bc]' : 'text-gray-800'}`} />
                        <p className={`font-bold text-sm ${item.isFeatured && item.color.includes('text-white') ? 'text-[#29c6bc]' : 'text-black'}`}>{item.time}</p>
                      </div>
                      <p className={`font-bold text-lg mb-1 leading-tight ${item.isFeatured && item.color.includes('text-white') ? 'text-white' : 'text-black'}`}>{item.class}</p>
                      
                      <div className="flex items-center gap-1 mb-2 mt-2">
                        <MapPin className={`w-3 h-3 ${item.isFeatured && item.color.includes('text-white') ? 'text-gray-400' : 'text-gray-600'}`} />
                        <p className={`text-sm ${item.isFeatured && item.color.includes('text-white') ? 'text-gray-300' : 'text-gray-700'}`}>{item.coach}</p>
                      </div>

                      <span className={`inline-block px-3 py-1 rounded text-xs font-bold uppercase tracking-wider ${item.isFeatured && item.color.includes('text-white') ? 'bg-[#fb04ca] text-white border-none' : 'bg-white border border-gray-400 text-black'}`}>
                        {item.age}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Upcoming Practices Banner */}
        <div className="mt-12 bg-white rounded-xl shadow-md border border-gray-200 p-6 flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <h4 className="text-xl font-bold text-black mb-1">Upcoming BHS Dates:</h4>
            <p className="text-gray-600">March 11th, 12th, 18th, 19th, 25th, & 26th</p>
          </div>
          <button className="bg-[#29c6bc] hover:bg-[#20a89d] text-white px-8 py-3 rounded-lg font-bold shadow-lg transform transition hover:scale-105 uppercase tracking-wide">
            REGISTER FOR BHS
          </button>
        </div>
      </div>
    </section>
  );
}