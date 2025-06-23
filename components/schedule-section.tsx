"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, MapPin } from "lucide-react"

export function ScheduleSection() {
  const schedule = [
    {
      date: "August 13, 2025",
      day: "Day 1",
      events: [
        { time: "09:00 AM", event: "Registration Opens", venue: "Main Gate", type: "general" },
        { time: "10:00 AM", event: "Opening Ceremony", venue: "Main Auditorium", type: "ceremony" },
        { time: "10:45 AM", event: "Split or Steal", venue: "The RadioShack", type: "cultural" },
        { time: "11:00 AM", event: "Football Championship Begins", venue: "Main Ground", type: "sports" },
        { time: "11:50 AM", event: "DJ Wars", venue: "The RadioShack", type: "cultural" },
        { time: "01:00 PM", event: "Lunch Break", venue: "Main Cafeteria", type: "general" },
        { time: "02:10 PM", event: "The Wonder Women / Iron Man Challenge", venue: "The RadioShack", type: "cultural" },
        { time: "03:00 PM", event: "Swimming Heats", venue: "Aquatic Center", type: "sports" },
        { time: "04:00 PM", event: "Basketball 3v3 Tournament", venue: "Basketball Court", type: "sports" },
        { time: "06:00 PM", event: "Evening Cultural Performances", venue: "Main Stage", type: "cultural" },
      ],
    },
    {
      date: "August 14, 2025",
      day: "Day 2",
      events: [
        { time: "09:00 AM", event: "Day 2 Registration", venue: "Main Gate", type: "general" },
        { time: "10:00 AM", event: "Track & Field Events", venue: "Athletics Track", type: "sports" },
        { time: "10:45 AM", event: "We Bear Bears Challenge", venue: "The RadioShack", type: "cultural" },
        { time: "11:50 AM", event: "Rap Battle", venue: "The RadioShack", type: "cultural" },
        { time: "01:00 PM", event: "Charity Lunch", venue: "Main Cafeteria", type: "charity" },
        { time: "02:30 PM", event: "Football Semi-Finals", venue: "Main Ground", type: "sports" },
        { time: "04:00 PM", event: "Swimming Finals", venue: "Aquatic Center", type: "sports" },
        { time: "05:30 PM", event: "Basketball Finals", venue: "Basketball Court", type: "sports" },
        { time: "07:00 PM", event: "Awards Ceremony", venue: "Main Auditorium", type: "ceremony" },
        { time: "08:00 PM", event: "Closing Celebration", venue: "Main Stage", type: "ceremony" },
      ],
    },
  ]

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "sports":
        return "border-l-vivum-amber bg-vivum-lightBrown/90"
      case "cultural":
        return "border-l-vivum-tan bg-vivum-lightBrown/90"
      case "charity":
        return "border-l-vivum-lightGreen bg-vivum-lightBrown/90"
      case "ceremony":
        return "border-l-vivum-clay bg-vivum-lightBrown/90"
      default:
        return "border-l-vivum-tan bg-vivum-lightBrown/90"
    }
  }

  return (
    <section className="py-20 bg-gradient-to-br from-vivum-lightGreen to-vivum-darkGreen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">Event Schedule</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Plan your Vivum 2025 experience with our comprehensive event schedule. Don't miss out on any of the action!
          </p>
          <div className="mt-6 text-2xl font-bold text-vivum-tan">August 13th & 14th, 2025</div>
        </div>

        <div className="space-y-12">
          {schedule.map((day, dayIndex) => (
            <div key={dayIndex}>
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-white mb-2">{day.day}</h3>
                <div className="flex items-center justify-center text-white/80">
                  <Calendar className="w-5 h-5 mr-2" />
                  {day.date}
                </div>
              </div>

              <div className="grid gap-4 max-w-4xl mx-auto">
                {day.events.map((event, eventIndex) => (
                  <Card
                    key={eventIndex}
                    className={`border-l-4 ${getEventTypeColor(event.type)} hover:shadow-lg transition-shadow`}
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div className="flex-1">
                          <h4 className="text-xl font-semibold text-white mb-2">{event.event}</h4>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-white/70">
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-2" />
                              {event.time}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-2" />
                              {event.venue}
                            </div>
                          </div>
                        </div>
                        <div className="mt-4 md:mt-0">
                          <span className="px-3 py-1 rounded-full text-sm font-medium bg-vivum-tan text-vivum-darkBrown">
                            {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Download Schedule CTA */}
        <div className="text-center mt-16">
          <Card className="max-w-md mx-auto bg-vivum-darkBrown border-vivum-tan/20">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-white mb-4">Download Full Schedule</h3>
              <p className="text-white/80 mb-4">Get the complete event schedule on your device</p>
              <button className="bg-vivum-tan hover:bg-vivum-amber text-vivum-darkBrown px-6 py-2 rounded-lg font-semibold transition-colors">
                Download PDF
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
