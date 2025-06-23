"use client"

import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export function SponsorsSection() {
  const sponsors = {
    title: [{ name: "Tech Corp", logo: "/placeholder.svg?height=80&width=200", tier: "Title Sponsor" }],
    platinum: [
      { name: "Global Bank", logo: "/placeholder.svg?height=60&width=150", tier: "Platinum" },
      { name: "Education Plus", logo: "/placeholder.svg?height=60&width=150", tier: "Platinum" },
    ],
    gold: [
      { name: "Sports Gear", logo: "/placeholder.svg?height=50&width=120", tier: "Gold" },
      { name: "Food Chain", logo: "/placeholder.svg?height=50&width=120", tier: "Gold" },
      { name: "Media House", logo: "/placeholder.svg?height=50&width=120", tier: "Gold" },
    ],
    silver: [
      { name: "Local Business 1", logo: "/placeholder.svg?height=40&width=100", tier: "Silver" },
      { name: "Local Business 2", logo: "/placeholder.svg?height=40&width=100", tier: "Silver" },
      { name: "Local Business 3", logo: "/placeholder.svg?height=40&width=100", tier: "Silver" },
      { name: "Local Business 4", logo: "/placeholder.svg?height=40&width=100", tier: "Silver" },
    ],
  }

  return (
    <section className="py-20 bg-gradient-to-br from-vivum-lightGreen to-vivum-darkGreen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">Our Sponsors</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            We're grateful to our amazing sponsors who make Vivum 2025 possible and help us create lasting impact.
          </p>
        </div>

        {/* Title Sponsor */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-semibold mb-6 text-vivum-tan">Title Sponsor</h3>
          <Card className="max-w-md mx-auto bg-vivum-darkBrown/90 border-vivum-tan/20">
            <CardContent className="p-8">
              <Image
                src={sponsors.title[0].logo || "/placeholder.svg"}
                alt={sponsors.title[0].name}
                width={200}
                height={80}
                className="mx-auto"
              />
            </CardContent>
          </Card>
        </div>

        {/* Platinum Sponsors */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6 text-center text-vivum-tan">Platinum Sponsors</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {sponsors.platinum.map((sponsor, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-vivum-darkBrown/90 border-vivum-tan/20">
                <CardContent className="p-6 text-center">
                  <Image
                    src={sponsor.logo || "/placeholder.svg"}
                    alt={sponsor.name}
                    width={150}
                    height={60}
                    className="mx-auto"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Gold Sponsors */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6 text-center text-vivum-tan">Gold Sponsors</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {sponsors.gold.map((sponsor, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-vivum-darkBrown/90 border-vivum-tan/20">
                <CardContent className="p-6 text-center">
                  <Image
                    src={sponsor.logo || "/placeholder.svg"}
                    alt={sponsor.name}
                    width={120}
                    height={50}
                    className="mx-auto"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Silver Sponsors */}
        <div>
          <h3 className="text-xl font-semibold mb-6 text-center text-vivum-tan">Silver Sponsors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {sponsors.silver.map((sponsor, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-vivum-darkBrown/90 border-vivum-tan/20">
                <CardContent className="p-4 text-center">
                  <Image
                    src={sponsor.logo || "/placeholder.svg"}
                    alt={sponsor.name}
                    width={100}
                    height={40}
                    className="mx-auto"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Become a Sponsor CTA */}
        <div className="text-center mt-16">
          <Card className="max-w-2xl mx-auto bg-vivum-darkBrown border-vivum-tan/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Become a Sponsor</h3>
              <p className="text-white/80 mb-6">
                Join us in making a difference! Partner with Vivum 2025 and help us create lasting impact in our
                community.
              </p>
              <button
                className="bg-vivum-tan hover:bg-vivum-amber text-vivum-darkBrown px-8 py-3 rounded-lg font-semibold transition-colors"
                onClick={() => {
                  const contactSection = document.getElementById("contact")
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: "smooth" })
                  }
                }}
              >
                Contact Us
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
