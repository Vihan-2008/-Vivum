"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Heart, Trophy, Users, Target } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: Heart,
      title: "Charity Focus",
      description: "Every event and activity is designed to raise funds and awareness for meaningful causes.",
    },
    {
      icon: Trophy,
      title: "Competitive Spirit",
      description: "Exciting sports and cultural competitions that bring out the best in every participant.",
    },
    {
      icon: Users,
      title: "Community Building",
      description: "Bringing together students, families, and the broader community for a common purpose.",
    },
    {
      icon: Target,
      title: "Impact Driven",
      description: "Making a real difference through organized events and dedicated fundraising efforts.",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-vivum-lightBrown to-vivum-mediumBrown">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">About Vivum 2025</h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
            VIVUM is more than just a festival - it's a movement. Started by passionate students who believe in the
            power of community action, VIVUM has grown to become one of India's most impactful student-led charity
            initiatives.
          </p>
          <div className="mt-6 text-xl font-bold text-vivum-tan">August 13th & 14th, 2025</div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-lg transition-shadow duration-300 bg-vivum-darkBrown/90 border-vivum-tan"
            >
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-vivum-tan/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-vivum-tan" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-vivum-tan">{feature.title}</h3>
                <p className="text-white/80">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-vivum-darkBrown/90 rounded-2xl p-8 lg:p-12 shadow-xl border border-vivum-tan/20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-vivum-tan">Our Mission</h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                To create a platform where young minds can channel their energy, creativity, and passion into meaningful
                action that benefits society. Through sports, arts, and cultural activities, we aim to raise both funds
                and awareness for causes that matter.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-vivum-tan mb-2">2 Days</div>
                  <div className="text-sm text-white/70">of Impact</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-vivum-amber mb-2">Aug 13-14</div>
                  <div className="text-sm text-white/70">2025</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-vivum-mediumBrown to-vivum-darkGreen rounded-xl flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-6xl mb-4">🐻</div>
                  <div className="text-xl font-semibold">Territory Awaits</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
