"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Heart } from "lucide-react"
import Navbar from "@/components/navbar"

export default function ToursPage() {
  const [favorites, setFavorites] = useState<string[]>([])

  const destinations = [
    {
      id: "colombo",
      name: "Colombo",
      destinationCount: 12,
      image: "/placeholder.svg?height=400&width=300",
      slug: "colombo",
    },
    {
      id: "sigiriya",
      name: "Sigiriya",
      destinationCount: 8,
      image: "/placeholder.svg?height=400&width=300",
      slug: "sigiriya",
    },
    {
      id: "kandy",
      name: "Kandy",
      destinationCount: 9,
      image: "/placeholder.svg?height=400&width=300",
      slug: "kandy",
    },
    {
      id: "galle",
      name: "Galle",
      destinationCount: 9,
      image: "/placeholder.svg?height=400&width=300",
      slug: "galle",
    },
    {
      id: "mirissa",
      name: "Mirissa",
      destinationCount: 9,
      image: "/placeholder.svg?height=400&width=300",
      slug: "mirissa",
    },
    {
      id: "ella",
      name: "Ella",
      destinationCount: 7,
      image: "/placeholder.svg?height=400&width=300",
      slug: "ella",
    },
    {
      id: "anuradhapura",
      name: "Anuradhapura",
      destinationCount: 10,
      image: "/placeholder.svg?height=400&width=300",
      slug: "anuradhapura",
    },
    {
      id: "jaffna",
      name: "Jaffna",
      destinationCount: 8,
      image: "/placeholder.svg?height=400&width=300",
      slug: "jaffna",
    },
    {
      id: "dambulla",
      name: "Dambulla",
      destinationCount: 3,
      image: "/placeholder.svg?height=400&width=300",
      slug: "dambulla",
    },
    {
      id: "hikkaduwa",
      name: "Hikkaduwa",
      destinationCount: 3,
      image: "/placeholder.svg?height=400&width=300",
      slug: "hikkaduwa",
    },
  ]

  const toggleFavorite = (destinationId: string) => {
    setFavorites((prev) =>
      prev.includes(destinationId) ? prev.filter((id) => id !== destinationId) : [...prev, destinationId],
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-green-900/80 to-blue-900/80">
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=400&width=1200"
            alt="Sri Lanka destinations"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl font-bold mb-4">Explore Sri Lanka Destinations</h1>
            <p className="text-xl text-gray-200">
              Discover the most beautiful and culturally rich destinations across the pearl of the Indian Ocean
            </p>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Destinations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From ancient cities to pristine beaches, explore the diverse beauty of Sri Lanka
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {destinations.map((destination) => (
              <Link key={destination.id} href={`/destinations/${destination.slug}`} className="group block">
                <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <Image
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                  {/* Heart icon */}
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      toggleFavorite(destination.id)
                    }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.includes(destination.id) ? "fill-red-500 text-red-500" : "text-white"
                      }`}
                    />
                  </button>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{destination.name}</h3>
                      <p className="text-orange-500 font-semibold text-sm">
                        {destination.destinationCount} DESTINATIONS
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore?</h2>
          <p className="text-xl mb-8 text-orange-100 max-w-2xl mx-auto">
            Let us help you plan the perfect itinerary to discover these amazing destinations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/packages"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-orange-500 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              View Tour Packages
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-orange-500 transition-colors"
            >
              Plan Custom Trip
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
