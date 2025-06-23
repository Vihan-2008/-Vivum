"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  const handleLearnMoreClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Learn More button clicked!")
    const buttonElement = event.currentTarget
    buttonElement.blur()

    const causeSection =
      document.querySelector('[id="cause"]') ||
      document.getElementById("cause") ||
      document.querySelector('[data-section="cause"]')

    if (causeSection) {
      causeSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      })
    }
  }

  return (
    <section className="min-h-screen vivum-gradient flex items-center justify-center relative overflow-hidden">
      {/* Epic Background Particles */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-2 h-2 bg-vivum-tan rounded-full animate-particle-storm-1"></div>
        <div className="absolute top-40 right-32 w-3 h-3 bg-vivum-amber rounded-full animate-particle-storm-2"></div>
        <div className="absolute bottom-32 left-16 w-2 h-2 bg-vivum-clay rounded-full animate-particle-storm-3"></div>
        <div className="absolute bottom-20 right-20 w-3 h-3 bg-vivum-tan rounded-full animate-particle-storm-1"></div>
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-vivum-lightGreen rounded-full animate-particle-storm-2"></div>
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-vivum-amber rounded-full animate-particle-storm-3"></div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - EPIC Bear Power Animation */}
          <div className="flex justify-center items-center animate-fade-in">
            <div className="relative w-96 h-96 flex items-center justify-center">
              {/* Power Aura Layers */}
              <div className="absolute inset-0 w-full h-full rounded-full animate-power-aura-1"></div>
              <div className="absolute inset-0 w-full h-full rounded-full animate-power-aura-2"></div>
              <div className="absolute inset-0 w-full h-full rounded-full animate-power-aura-3"></div>

              {/* Dominance Wave Effects */}
              <div className="absolute inset-0 w-full h-full rounded-full animate-dominance-wave-1"></div>
              <div className="absolute inset-0 w-full h-full rounded-full animate-dominance-wave-2"></div>
              <div className="absolute inset-0 w-full h-full rounded-full animate-dominance-wave-3"></div>

              {/* Bear Container with Epic Power */}
              <div className="relative w-80 h-80 flex items-center justify-center animate-bear-power z-10">
                {/* Bear Logo */}
                <Image
                  src="/images/bear-logo-fierce.png"
                  alt="Vivum 2025 Bear Mascot - Carve Your Legacy"
                  width={280}
                  height={280}
                  className="object-contain relative z-20"
                />
              </div>

              {/* Enhanced Dark Green Leaf Effects */}
              <div className="absolute top-0 left-0 w-8 h-8 bg-gradient-to-r from-vivum-tan to-vivum-amber rounded-full animate-energy-swirl-1 shadow-lg"></div>
              <div className="absolute top-0 left-0 w-6 h-6 bg-gradient-to-r from-vivum-lightGreen to-vivum-darkGreen rounded-full animate-energy-swirl-2 shadow-lg"></div>
              <div className="absolute top-0 left-0 w-10 h-10 bg-gradient-to-r from-vivum-clay to-vivum-amber rounded-full animate-energy-swirl-3 shadow-lg"></div>
              <div className="absolute top-0 left-0 w-7 h-7 bg-gradient-to-r from-vivum-darkGreen to-vivum-tan rounded-full animate-energy-swirl-4 shadow-lg"></div>

              {/* Floating Dark Green Leaves */}
              <div className="absolute -top-10 -left-10 w-6 h-8 bg-gradient-to-br from-vivum-darkGreen to-vivum-lightGreen rounded-full shadow-lg animate-leaf-float-1 rotate-45"></div>
              <div className="absolute -top-8 -right-12 w-5 h-7 bg-gradient-to-br from-vivum-darkGreen via-vivum-lightGreen to-vivum-darkGreen rounded-full shadow-lg animate-leaf-float-2 rotate-90"></div>
              <div className="absolute -bottom-10 -left-8 w-7 h-9 bg-gradient-to-br from-vivum-lightGreen to-vivum-darkGreen rounded-full shadow-lg animate-leaf-float-3 rotate-135"></div>
              <div className="absolute -bottom-8 -right-10 w-6 h-8 bg-gradient-to-br from-vivum-darkGreen to-vivum-lightGreen rounded-full shadow-lg animate-leaf-float-4 rotate-180"></div>

              {/* Spiraling Dark Green Leaves */}
              <div className="absolute top-0 left-0 w-5 h-7 bg-gradient-to-br from-vivum-darkGreen to-vivum-lightGreen rounded-full shadow-lg animate-leaf-spiral-1"></div>
              <div className="absolute top-0 left-0 w-6 h-8 bg-gradient-to-br from-vivum-lightGreen to-vivum-darkGreen rounded-full shadow-lg animate-leaf-spiral-2"></div>
              <div className="absolute top-0 left-0 w-4 h-6 bg-gradient-to-br from-vivum-darkGreen via-vivum-lightGreen to-vivum-darkGreen rounded-full shadow-lg animate-leaf-spiral-3"></div>

              {/* Dancing Dark Green Leaves */}
              <div className="absolute top-1/4 -left-12 w-5 h-7 bg-gradient-to-br from-vivum-darkGreen to-vivum-lightGreen rounded-full shadow-lg animate-leaf-dance-1 rotate-45"></div>
              <div className="absolute top-3/4 -right-14 w-6 h-8 bg-gradient-to-br from-vivum-lightGreen to-vivum-darkGreen rounded-full shadow-lg animate-leaf-dance-2 rotate-90"></div>
              <div className="absolute bottom-1/3 -left-10 w-4 h-6 bg-gradient-to-br from-vivum-darkGreen to-vivum-lightGreen rounded-full shadow-lg animate-leaf-float-1 rotate-135"></div>
              <div className="absolute top-2/3 -right-8 w-5 h-7 bg-gradient-to-br from-vivum-lightGreen to-vivum-darkGreen rounded-full shadow-lg animate-leaf-float-2 rotate-180"></div>

              {/* Additional Floating Leaves */}
              <div className="absolute top-1/2 -left-16 w-7 h-9 bg-gradient-to-br from-vivum-darkGreen to-vivum-lightGreen rounded-full shadow-lg animate-leaf-float-3 rotate-225"></div>
              <div className="absolute top-1/3 -right-12 w-6 h-8 bg-gradient-to-br from-vivum-lightGreen to-vivum-darkGreen rounded-full shadow-lg animate-leaf-float-4 rotate-270"></div>
              <div className="absolute bottom-1/4 -left-14 w-5 h-7 bg-gradient-to-br from-vivum-darkGreen to-vivum-lightGreen rounded-full shadow-lg animate-leaf-dance-1 rotate-315"></div>

              {/* Drifting Background Leaves */}
              <div className="absolute top-0 left-1/4 w-4 h-6 bg-gradient-to-br from-vivum-darkGreen to-vivum-lightGreen rounded-full animate-leaf-drift-1"></div>
              <div className="absolute top-0 right-1/3 w-3 h-5 bg-gradient-to-br from-vivum-lightGreen to-vivum-darkGreen rounded-full animate-leaf-drift-2"></div>
              <div className="absolute top-0 left-2/3 w-5 h-7 bg-gradient-to-br from-vivum-darkGreen to-vivum-lightGreen rounded-full animate-leaf-drift-3"></div>
              <div className="absolute top-0 right-1/4 w-4 h-6 bg-gradient-to-br from-vivum-lightGreen to-vivum-darkGreen rounded-full animate-leaf-drift-1"></div>
              <div className="absolute top-0 left-1/3 w-6 h-8 bg-gradient-to-br from-vivum-darkGreen to-vivum-lightGreen rounded-full animate-leaf-drift-2"></div>

              {/* Lightning Effects */}
              <div className="absolute top-10 right-10 w-16 h-2 bg-gradient-to-r from-transparent via-vivum-tan to-transparent animate-lightning-1 rounded-full"></div>
              <div className="absolute bottom-10 left-10 w-20 h-2 bg-gradient-to-r from-transparent via-vivum-amber to-transparent animate-lightning-2 rounded-full"></div>
              <div className="absolute top-1/2 right-5 w-12 h-2 bg-gradient-to-r from-transparent via-vivum-lightGreen to-transparent animate-lightning-3 rounded-full"></div>
              <div className="absolute top-1/4 left-5 w-18 h-2 bg-gradient-to-r from-transparent via-vivum-clay to-transparent animate-lightning-1 rounded-full"></div>
              <div className="absolute bottom-1/4 right-8 w-14 h-2 bg-gradient-to-r from-transparent via-vivum-tan to-transparent animate-lightning-2 rounded-full"></div>
            </div>
          </div>

          {/* Right Side - Hero Content */}
          <div className="text-center lg:text-left animate-fade-in-delay-1">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              CARVE
              <br />
              YOUR
              <br />
              <span className="text-vivum-tan animate-gentle-pulse">LEGACY!</span>
            </h1>

            <p className="text-lg lg:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed animate-fade-in-delay-2">
              India's largest and most exciting student-led charity festival! VIVUM '25 is hosted annually by the Grade
              12 Students of The International School Bangalore. This event is a thrilling celebration of sports, arts
              and the power of charity.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-delay-3">
              <Button
                size="lg"
                className="bg-white text-vivum-darkBrown hover:bg-vivum-tan hover:text-vivum-darkBrown font-semibold px-8 py-3 text-lg animate-button-hover"
                onClick={handleLearnMoreClick}
              >
                Learn More
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white bg-black/20 hover:bg-white hover:text-vivum-brown font-semibold px-8 py-3 text-lg backdrop-blur-sm animate-button-hover"
                onClick={() => {
                  const sportsSection = document.getElementById("sports")
                  if (sportsSection) {
                    sportsSection.scrollIntoView({ behavior: "smooth" })
                  }
                }}
              >
                Register Now
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-20 animate-fade-in-delay-3">
          <p className="text-vivum-tan text-xl font-semibold mb-4">Vivum 2025</p>
          <h2 className="text-4xl lg:text-6xl font-bold text-white">
            WHAT IS
            <br />
            <span className="text-vivum-tan">VIVUM</span>
          </h2>
        </div>
      </div>
    </section>
  )
}
