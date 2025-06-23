"use client"

import { useState } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", label: "All" },
    { id: "sports", label: "Sports" },
    { id: "cultural", label: "Cultural" },
    { id: "charity", label: "Charity" },
    { id: "behind-scenes", label: "Behind the Scenes" },
  ]

  const galleryItems = [
    { id: 1, category: "sports", image: "/placeholder.svg?height=300&width=400", title: "Football Championship Final" },
    { id: 2, category: "cultural", image: "/placeholder.svg?height=300&width=400", title: "Dance Performance" },
    { id: 3, category: "charity", image: "/placeholder.svg?height=300&width=400", title: "Charity Drive" },
    { id: 4, category: "sports", image: "/placeholder.svg?height=300&width=400", title: "Swimming Competition" },
    { id: 5, category: "cultural", image: "/placeholder.svg?height=300&width=400", title: "Battle of Bands" },
    { id: 6, category: "behind-scenes", image: "/placeholder.svg?height=300&width=400", title: "Event Setup" },
    { id: 7, category: "sports", image: "/placeholder.svg?height=300&width=400", title: "Basketball Tournament" },
    { id: 8, category: "cultural", image: "/placeholder.svg?height=300&width=400", title: "Art Exhibition" },
    { id: 9, category: "charity", image: "/placeholder.svg?height=300&width=400", title: "Fundraising Event" },
  ]

  const filteredItems =
    selectedCategory === "all" ? galleryItems : galleryItems.filter((item) => item.category === selectedCategory)

  return (
    <section className="py-20 bg-gradient-to-br from-vivum-darkBrown to-vivum-mediumBrown">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">Gallery</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Relive the amazing moments from previous Vivum events and get excited for what's coming in 2025!
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={
                selectedCategory === category.id
                  ? "bg-vivum-tan hover:bg-vivum-amber text-vivum-darkBrown font-semibold"
                  : "border-vivum-tan text-vivum-tan hover:bg-vivum-tan hover:text-vivum-darkBrown"
              }
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group bg-vivum-lightBrown/90 border-vivum-tan/20"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end">
                  <div className="p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-vivum-tan text-vivum-tan hover:bg-vivum-tan hover:text-vivum-darkBrown font-semibold"
          >
            Load More Photos
          </Button>
        </div>
      </div>
    </section>
  )
}
