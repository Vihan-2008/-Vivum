"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { EventsSection } from "@/components/events-section"
import { CauseSection } from "@/components/cause-section"
import { SponsorsSection } from "@/components/sponsors-section"
import { GallerySection } from "@/components/gallery-section"
import { ScheduleSection } from "@/components/schedule-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  const [activeSection, setActiveSection] = useState("home")

  const handleSectionChange = (section: string) => {
    setActiveSection(section)
    const element = document.getElementById(section)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "sports", "cultural", "cause", "sponsors", "gallery", "schedule", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen">
      <Navigation activeSection={activeSection} onSectionChange={handleSectionChange} />

      <main>
        <section id="home">
          <HeroSection />
        </section>

        <section id="about">
          <AboutSection />
        </section>

        <section id="sports">
          <EventsSection type="sports" />
        </section>

        <section id="cultural">
          <EventsSection type="cultural" />
        </section>

        <section id="cause">
          <CauseSection />
        </section>

        <section id="sponsors">
          <SponsorsSection />
        </section>

        <section id="gallery">
          <GallerySection />
        </section>

        <section id="schedule">
          <ScheduleSection />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </main>

      <Footer />
    </div>
  )
}
