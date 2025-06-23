"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Users } from "lucide-react"

interface EventsSectionProps {
  type: "sports" | "cultural"
}

export function EventsSection({ type }: EventsSectionProps) {
  const sportsEvents = [
    {
      name: "Football Championship",
      date: "August 13-14, 2025",
      venue: "Main Ground",
      participants: "16 Teams",
      description: "Inter-school football tournament with teams from across Bangalore.",
      registrationLink: "https://forms.google.com/football-registration", // Update with actual link
    },
    {
      name: "Basketball 3v3",
      date: "August 14, 2025",
      venue: "Basketball Court",
      participants: "32 Teams",
      description: "Fast-paced 3v3 basketball matches for all age groups.",
      registrationLink: "https://forms.google.com/basketball-registration", // Update with actual link
    },
    {
      name: "Swimming Gala",
      date: "August 13-14, 2025",
      venue: "Aquatic Center",
      participants: "200+ Athletes",
      description: "Individual and relay swimming competitions across multiple categories.",
      registrationLink: "https://forms.google.com/swimming-registration", // Update with actual link
    },
    {
      name: "Track & Field",
      date: "August 13-14, 2025",
      venue: "Athletics Track",
      participants: "300+ Athletes",
      description: "Complete athletics meet with running, jumping, and throwing events.",
      registrationLink: "https://forms.google.com/athletics-registration", // Update with actual link
    },
  ]

  const culturalEvents = [
    {
      name: "Split or Steal",
      date: "Day 1 - August 13, 2025",
      time: "10:45 AM - 11:20 AM",
      venue: "The RadioShack",
      participants: "Teams of 2",
      description:
        "A thrilling game of strategy, trust, and decision-making. Will you split the prize or steal it all?",
      importantInfo: "One person from each pair should sign up. The first 8 entries will be accepted into the event.",
      registrationLink: "https://forms.gle/q7T73tGSm12VXoEB6",
    },
    {
      name: "DJ Wars",
      date: "Day 1 - August 13, 2025",
      time: "11:50 AM - 12:20 PM",
      venue: "The RadioShack",
      participants: "Individual DJs",
      description: "Battle of the beats! DJs compete to create the most electrifying sets and win the crowd.",
      importantInfo:
        "You need to upload video proof of you performing on a DJ set (physical or app) to prove you are eligible. If accepted, a link will be sent to submit your track.",
      registrationLink: "https://forms.gle/Gm2jqrf9xCjAw41HA",
    },
    {
      name: "The Wonder Women / Iron Man Challenge",
      date: "Day 1 - August 13, 2025",
      time: "2:10 PM - 2:30 PM",
      venue: "The RadioShack",
      participants: "Individual",
      description: "Test your superhero skills in this ultimate challenge of strength, wit, and determination.",
      importantInfo: "Ensure that you are dressed appropriately with your costume, including proper footwear.",
      registrationLink: "https://forms.gle/KFWnkUpKwnq3Uosf9",
    },
    {
      name: "We Bear Bears Challenge",
      date: "Day 2 - August 14, 2025",
      time: "10:45 AM - 11:20 AM",
      venue: "The RadioShack",
      participants: "Teams of 3",
      description:
        "Channel your inner bear spirit in this fun team challenge inspired by everyone's favorite bear trio!",
      importantInfo: "One person from each group of 3 should sign up.",
      registrationLink: "https://forms.gle/S2rk9cJZVPsrmpgC7",
    },
    {
      name: "Rap Battle",
      date: "Day 2 - August 14, 2025",
      time: "11:50 AM - 12:20 PM",
      venue: "The RadioShack",
      participants: "Individual Rappers",
      description: "Spit fire with your rhymes! The ultimate lyrical showdown where words become weapons.",
      importantInfo: "Individual competition - bring your best bars and freestyle skills.",
      registrationLink: "https://forms.gle/HyVaK4CYLsGdvDVh8",
    },
  ]

  const events = type === "sports" ? sportsEvents : culturalEvents
  const title = type === "sports" ? "Sports Events" : "Cultural Events"
  const subtitle = type === "sports" ? "Compete, Excel, and Make a Difference" : "Express, Create, and Inspire Change"

  return (
    <section className="py-20 bg-gradient-to-br from-vivum-darkGreen to-vivum-lightGreen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">{title}</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">{subtitle}</p>
          <div className="mt-4 text-xl font-semibold text-vivum-tan">August 13th & 14th, 2025</div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-vivum-tan bg-vivum-darkBrown/90"
            >
              <CardHeader>
                <CardTitle className="text-xl text-vivum-tan">{event.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80 mb-4">{event.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-white/70">
                    <Calendar className="w-4 h-4 mr-2" />
                    {event.date}
                  </div>
                  <div className="flex items-center text-sm text-white/70">
                    <Clock className="w-4 h-4 mr-2" />
                    {event.time}
                  </div>
                  <div className="flex items-center text-sm text-white/70">
                    <MapPin className="w-4 h-4 mr-2" />
                    {event.venue}
                  </div>
                  <div className="flex items-center text-sm text-white/70">
                    <Users className="w-4 h-4 mr-2" />
                    {event.participants}
                  </div>
                </div>

                {/* Important Information Box */}
                <div className="bg-vivum-mediumBrown/50 border border-vivum-tan/30 rounded-lg p-3 mb-4">
                  <h4 className="text-sm font-semibold text-vivum-tan mb-1">⚠️ Important Information:</h4>
                  <p className="text-xs text-white/80">{event.importantInfo}</p>
                </div>

                <Button
                  className="w-full bg-vivum-tan hover:bg-vivum-amber text-vivum-darkBrown font-semibold"
                  onClick={() => window.open(event.registrationLink, "_blank")}
                >
                  Register Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
