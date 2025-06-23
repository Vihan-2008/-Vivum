"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, TrendingUp, Stethoscope, Shield, HandHeart } from "lucide-react"
import Image from "next/image"

export function CauseSection() {
  return (
    <section
      id="cause"
      data-section="cause"
      className="py-20 bg-gradient-to-br from-vivum-mediumBrown to-vivum-darkBrown"
    >
      <div className="container mx-auto px-4">
        {/* Main Cause Content */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold mb-8 text-vivum-tan">VIVUM '25</h2>
          <h3 className="text-3xl lg:text-4xl font-bold mb-12 text-white">OUR CAUSE</h3>

          <div className="max-w-4xl mx-auto space-y-8 text-lg lg:text-xl text-white/90 leading-relaxed">
            <p>
              This year, we are proud to stand with the{" "}
              <span className="text-vivum-tan font-semibold">Sri Shankara Cancer Foundation</span>, a non-profit
              organization that has been transforming lives through affordable and accessible cancer care.
            </p>

            <p>
              Their mission is simple yet powerful: to ensure that every individual, regardless of financial status,
              receives the care and support they need in their battle against cancer.
            </p>

            <p>
              With a team of committed professionals and advanced medical technology, the foundation continues to
              provide hope, healing, and dignity to thousands.
            </p>

            <p>
              Through this initiative, we aim to amplify their incredible work and remind ourselves that true strength
              lies not just in performance, but in compassion and community.
            </p>
          </div>
        </div>

        {/* Foundation Services */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <Card className="hover:shadow-xl transition-shadow duration-300 bg-vivum-lightBrown/90 border-vivum-tan/20">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-vivum-tan/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Stethoscope className="w-8 h-8 text-vivum-tan" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-4 text-white">Advanced Treatment</h3>
              <p className="text-white/80 text-center leading-relaxed">
                State-of-the-art medical technology and treatment protocols ensuring the highest quality of cancer care.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-shadow duration-300 bg-vivum-lightBrown/90 border-vivum-tan/20">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-vivum-tan/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-vivum-tan" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-4 text-white">Affordable Care</h3>
              <p className="text-white/80 text-center leading-relaxed">
                Making cancer treatment accessible to all, regardless of economic background or financial constraints.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-shadow duration-300 bg-vivum-lightBrown/90 border-vivum-tan/20">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-vivum-tan/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <HandHeart className="w-8 h-8 text-vivum-tan" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-4 text-white">Holistic Support</h3>
              <p className="text-white/80 text-center leading-relaxed">
                Comprehensive care including emotional support, counseling, and rehabilitation services for patients and
                families.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* How Vivum Helps */}
        <div className="bg-gradient-to-r from-vivum-darkGreen to-vivum-lightGreen rounded-2xl p-8 lg:p-12 text-white mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">How Vivum 2025 Makes a Difference</h3>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Every registration, every ticket, and every moment of participation contributes directly to the Sri
              Shankara Cancer Foundation's mission.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">100% Transparency</h4>
              <p className="opacity-90">
                Every rupee raised is tracked and reported, ensuring complete accountability in our fundraising efforts.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Direct Impact</h4>
              <p className="opacity-90">
                Funds go directly to patient care, medical equipment, and treatment programs at the foundation.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Community Driven</h4>
              <p className="opacity-90">
                Students, families, and the community unite to create meaningful change in cancer care.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto bg-vivum-darkBrown border-vivum-tan/20">
            <CardContent className="p-8">
              <div className="mb-6">
                <Image
                  src="/images/bear-logo-fierce.png"
                  alt="Vivum Bear"
                  width={60}
                  height={60}
                  className="mx-auto opacity-80"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Join Our Mission</h3>
              <p className="text-white/80 mb-6">
                Together, we can make a real difference in the fight against cancer. Every participation counts, every
                moment matters.
              </p>
              <div className="text-vivum-tan font-semibold text-lg">
                True strength lies not just in performance,
                <br />
                but in compassion and community.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
