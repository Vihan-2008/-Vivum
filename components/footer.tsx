"use client"

import { Heart, Mail, MapPin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-vivum-darkBrown text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-vivum-tan">VIVUM 2025</h3>
            <p className="text-white/80 mb-4 leading-relaxed">
              India's largest student-led charity festival, bringing together sports, culture, and compassion to make a
              lasting impact on our community.
            </p>
            <div className="flex items-center text-vivum-gold">
              <Heart className="w-4 h-4 mr-2" />
              <span className="text-sm">Made with love by TISB students</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-vivum-tan">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-white/80 hover:text-vivum-gold transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#sports" className="text-white/80 hover:text-vivum-gold transition-colors">
                  Sports Events
                </a>
              </li>
              <li>
                <a href="#cultural" className="text-white/80 hover:text-vivum-gold transition-colors">
                  Cultural Events
                </a>
              </li>
              <li>
                <a href="#cause" className="text-white/80 hover:text-vivum-gold transition-colors">
                  Our Cause
                </a>
              </li>
              <li>
                <a href="#sponsors" className="text-white/80 hover:text-vivum-gold transition-colors">
                  Sponsors
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-white/80 hover:text-vivum-gold transition-colors">
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-vivum-tan">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 mt-0.5 text-vivum-gold flex-shrink-0" />
                <span className="text-white/80 text-sm">
                  The International School Bangalore
                  <br />
                  NAFL Valley, Whitefield
                  <br />
                  Bangalore - 560066
                </span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-vivum-gold" />
                <span className="text-white/80 text-sm">vivum@tisb.org</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-vivum-tan">Follow Us</h4>
            <div className="flex space-x-4 mb-6">
              <a
                href="https://www.instagram.com/vivum.25/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-vivum-gold hover:text-vivum-brown transition-colors group"
              >
                <Instagram className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </a>
            </div>
            <p className="text-white/80 text-sm">
              Follow us on Instagram for the latest updates, behind-the-scenes content, and all the excitement from
              Vivum 2025!
            </p>
            <p className="text-vivum-tan text-sm font-semibold mt-2">@vivum.25</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-sm mb-4 md:mb-0">
              © 2025 Vivum - The International School Bangalore. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-white/60 hover:text-vivum-gold transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-vivum-gold transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-white/60 hover:text-vivum-gold transition-colors">
                Code of Conduct
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
