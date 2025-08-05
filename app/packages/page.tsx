import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock } from "lucide-react"
import Navbar from "@/components/navbar"

export default function PackagesPage() {
  const packages = [
    {
      id: "sri-lanka-at-a-glance",
      title: "SRI LANKA AT A GLANCE",
      duration: "08 Days / 07 Nights",
      location: "Sri Lanka",
      price: "$999",
      image: "/placeholder.svg?height=400&width=350",
      slug: "sri-lanka-at-a-glance",
    },
    {
      id: "sri-lanka-highlights",
      title: "SRI LANKA HIGHLIGHTS",
      duration: "17 Days / 16 Nights",
      location: "Sri Lanka",
      price: "$999+",
      image: "/placeholder.svg?height=400&width=350",
      slug: "sri-lanka-highlights",
    },
    {
      id: "ceylon-hill-country",
      title: "CEYLON HILL COUNTRY TOUR SPECIAL",
      duration: "07 Days / 06 Nights",
      location: "Sri Lanka",
      price: "$999",
      image: "/placeholder.svg?height=400&width=350",
      slug: "ceylon-hill-country",
    },
    {
      id: "golden-beach-holiday",
      title: "GOLDEN BEACH HOLIDAY IN SRI LANKA",
      duration: "10 Days / 09 Nights",
      location: "Sri Lanka",
      price: "$999+",
      image: "/placeholder.svg?height=400&width=350",
      slug: "golden-beach-holiday",
    },
    {
      id: "ultimate-hiking",
      title: "ULTIMATE HIKING & TREKKINGS IN SRI LANKA",
      duration: "11 Days / 10 Nights",
      location: "Sri Lanka",
      price: "$999",
      image: "/placeholder.svg?height=400&width=350",
      slug: "ultimate-hiking",
    },
    {
      id: "cultural-triangle",
      title: "CULTURAL TRIANGLE & EAST COAST OF SRI LANKA",
      duration: "12 Days / 11 Nights",
      location: "Sri Lanka",
      price: "$999+",
      image: "/placeholder.svg?height=400&width=350",
      slug: "cultural-triangle",
    },
    {
      id: "nature-beauty",
      title: "EXPERIENCE NATURE BEAUTY OF SRI LANKA",
      duration: "12 Days / 11 Nights",
      location: "Sri Lanka",
      price: "$999",
      image: "/placeholder.svg?height=400&width=350",
      slug: "nature-beauty",
    },
    {
      id: "colombo-city-tour",
      title: "COLOMBO CITY TOUR",
      duration: "One day",
      location: "Sri Lanka",
      price: "$99+",
      image: "/placeholder.svg?height=400&width=350",
      slug: "colombo-city-tour",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-green-900/80 to-blue-900/80">
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=400&width=1200"
            alt="Sri Lanka tour packages"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl font-bold mb-4">Sri Lanka Tour Packages</h1>
            <p className="text-xl text-gray-200">
              Discover the best of Sri Lanka with our carefully crafted tour packages designed for every type of
              traveler
            </p>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Perfect Adventure</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From cultural explorations to beach getaways, find the perfect package for your Sri Lankan journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg) => (
              <Link key={pkg.id} href={`/packages/${pkg.slug}`} className="group block">
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <div className="relative h-80">
                    <Image
                      src={pkg.image || "/placeholder.svg"}
                      alt={pkg.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    {/* Price Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white text-orange-500 font-bold px-3 py-1 text-sm border border-orange-200">
                        {pkg.price}
                      </Badge>
                    </div>

                    {/* Bottom Info Bar */}
                    <div className="absolute bottom-0 left-0 right-0 bg-orange-500 text-white p-3">
                      <div className="flex items-center justify-between text-sm font-medium">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {pkg.duration}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {pkg.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Package Title */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 text-center leading-tight">{pkg.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Packages */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Tour Packages</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every package is carefully designed to provide you with the best Sri Lankan experience
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Planning</h3>
              <p className="text-gray-600">Carefully crafted itineraries by local experts</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Flexible Duration</h3>
              <p className="text-gray-600">Packages from day trips to extended adventures</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Badge className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Best Value</h3>
              <p className="text-gray-600">Competitive pricing with no hidden costs</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock assistance during your trip</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Adventure?</h2>
          <p className="text-xl mb-8 text-orange-100 max-w-2xl mx-auto">
            Contact us today to customize any package or create a completely personalized itinerary
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-orange-500 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get Custom Quote
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-orange-500 transition-colors"
            >
              Call Us Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
