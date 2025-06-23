"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, MapPin, Send, MessageCircle, Instagram } from "lucide-react"

export function ContactSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-vivum-darkBrown to-vivum-mediumBrown">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">Contact Us</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Have questions about Vivum 2025? Want to get involved? We'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-vivum-lightBrown/90 border-vivum-tan/20 hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <MessageCircle className="w-6 h-6 mr-3 text-vivum-tan" />
                  Get In Touch
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <Mail className="w-6 h-6 mr-4 mt-1 text-vivum-tan flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Email</h4>
                      <p className="text-white/80">vivum@tisb.org</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <MapPin className="w-6 h-6 mr-4 mt-1 text-vivum-tan flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Address</h4>
                      <p className="text-white/80">
                        The International School Bangalore
                        <br />
                        NAFL Valley, Whitefield
                        <br />
                        Bangalore - 560066, Karnataka
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Instagram className="w-6 h-6 mr-4 mt-1 text-vivum-tan flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Follow Us</h4>
                      <p className="text-white/80">@vivum.25</p>
                      <p className="text-white/70 text-sm">Latest updates and behind-the-scenes content</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="bg-vivum-lightBrown/90 border-vivum-tan/20">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold text-white mb-4">Quick Actions</h4>
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    variant="outline"
                    className="border-vivum-tan text-vivum-tan hover:bg-vivum-tan hover:text-vivum-darkBrown"
                    onClick={() => {
                      const sponsorsSection = document.getElementById("sponsors")
                      if (sponsorsSection) {
                        sponsorsSection.scrollIntoView({ behavior: "smooth" })
                      }
                    }}
                  >
                    Sponsor Info
                  </Button>
                  <Button
                    variant="outline"
                    className="border-vivum-tan text-vivum-tan hover:bg-vivum-tan hover:text-vivum-darkBrown"
                    onClick={() => {
                      const sportsSection = document.getElementById("sports")
                      if (sportsSection) {
                        sportsSection.scrollIntoView({ behavior: "smooth" })
                      }
                    }}
                  >
                    Register
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="bg-vivum-lightBrown/90 border-vivum-tan/20 hover:shadow-xl transition-shadow">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Send className="w-6 h-6 mr-3 text-vivum-tan" />
                Send us a Message
              </h3>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-white mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 bg-vivum-darkBrown/50 border border-vivum-tan/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-vivum-tan focus:border-transparent"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-white mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 bg-vivum-darkBrown/50 border border-vivum-tan/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-vivum-tan focus:border-transparent"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-vivum-darkBrown/50 border border-vivum-tan/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-vivum-tan focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-white mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 bg-vivum-darkBrown/50 border border-vivum-tan/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-vivum-tan focus:border-transparent"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="registration">Event Registration</option>
                    <option value="sponsorship">Sponsorship Opportunities</option>
                    <option value="volunteer">Volunteer Information</option>
                    <option value="media">Media & Press</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 bg-vivum-darkBrown/50 border border-vivum-tan/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-vivum-tan focus:border-transparent resize-vertical"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-vivum-tan hover:bg-vivum-amber text-vivum-darkBrown font-semibold py-3 transition-colors"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>

                <p className="text-white/60 text-sm text-center">
                  We'll get back to you within 24 hours during business days.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <Card className="max-w-4xl mx-auto bg-vivum-darkGreen/90 border-vivum-lightGreen/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Follow Us on Instagram</h3>
              <p className="text-white/80 mb-6 max-w-2xl mx-auto">
                Stay connected with us on Instagram for the latest updates, behind-the-scenes content, and all the
                excitement from Vivum 2025!
              </p>
              <div className="flex justify-center">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-vivum-lightGreen text-vivum-lightGreen hover:bg-vivum-lightGreen hover:text-vivum-darkBrown group"
                  onClick={() => window.open("https://www.instagram.com/vivum.25/", "_blank")}
                >
                  <Instagram className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  @vivum.25
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
