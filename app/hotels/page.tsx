import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Car, Coffee, Waves, Mountain, Building } from "lucide-react"
import Navbar from "@/components/navbar"

export default function HotelsPage() {
  const hotels = [
    {
      id: 1,
      name: "Cinnamon Grand Colombo",
      location: "Colombo",
      category: "Luxury",
      rating: 5,
      reviews: 156,
      price: 180,
      image: "/placeholder.svg?height=300&width=400",
      description: "Luxury hotel in the heart of Colombo with world-class amenities and service",
      amenities: ["Free WiFi", "Pool", "Spa", "Restaurant", "Gym", "Business Center"],
      type: "City Hotel",
    },
    {
      id: 2,
      name: "Heritance Kandalama",
      location: "Dambulla",
      category: "Eco-Luxury",
      rating: 5,
      reviews: 89,
      price: 220,
      image: "/placeholder.svg?height=300&width=400",
      description: "Award-winning eco-hotel built into a cliff face overlooking Kandalama Lake",
      amenities: ["Free WiFi", "Infinity Pool", "Spa", "Multiple Restaurants", "Nature Walks"],
      type: "Eco Resort",
    },
    {
      id: 3,
      name: "Galle Face Hotel",
      location: "Colombo",
      category: "Heritage",
      rating: 4,
      reviews: 203,
      price: 150,
      image: "/placeholder.svg?height=300&width=400",
      description: "Historic colonial hotel facing the Indian Ocean, established in 1864",
      amenities: ["Free WiFi", "Ocean View", "Multiple Restaurants", "Bar", "Heritage Tours"],
      type: "Heritage Hotel",
    },
    {
      id: 4,
      name: "Anantara Peace Haven",
      location: "Tangalle",
      category: "Beach Resort",
      rating: 5,
      reviews: 124,
      price: 280,
      image: "/placeholder.svg?height=300&width=400",
      description: "Luxury beachfront resort with pristine beaches and world-class spa",
      amenities: ["Private Beach", "Spa", "Multiple Pools", "Water Sports", "Fine Dining"],
      type: "Beach Resort",
    },
    {
      id: 5,
      name: "Tea Trails Bungalows",
      location: "Hatton",
      category: "Boutique",
      rating: 5,
      reviews: 67,
      price: 320,
      image: "/placeholder.svg?height=300&width=400",
      description: "Luxury colonial bungalows in the heart of tea country",
      amenities: ["Butler Service", "Tea Plantation Tours", "Fine Dining", "Helicopter Transfers"],
      type: "Hill Country",
    },
    {
      id: 6,
      name: "Jetwing Vil Uyana",
      location: "Sigiriya",
      category: "Eco-Luxury",
      rating: 4,
      reviews: 91,
      price: 195,
      image: "/placeholder.svg?height=300&width=400",
      description: "Unique eco-resort with dwellings built on stilts over wetlands",
      amenities: ["Nature Reserve", "Spa", "Bird Watching", "Cycling", "Organic Restaurant"],
      type: "Eco Resort",
    },
  ]

  const categories = ["All", "Luxury", "Beach Resort", "Hill Country", "Heritage", "Eco Resort"]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-green-900/80 to-blue-900/80">
        <div className="absolute inset-0">
          <Image src="/placeholder.svg?height=400&width=1200" alt="Sri Lanka hotels" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl font-bold mb-4">Luxury Hotels & Resorts</h1>
            <p className="text-xl text-gray-200">
              Stay in Sri Lanka's finest accommodations, from heritage hotels to eco-luxury resorts
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className={
                  category === "All"
                    ? "bg-orange-600 hover:bg-orange-700"
                    : "border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Hotels Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hotels.map((hotel) => (
              <Card key={hotel.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image src={hotel.image || "/placeholder.svg"} alt={hotel.name} fill className="object-cover" />
                  <Badge className="absolute top-4 left-4 bg-orange-600">{hotel.category}</Badge>
                  <div className="absolute top-4 right-4">
                    {hotel.type === "Beach Resort" && <Waves className="w-6 h-6 text-white bg-blue-600 p-1 rounded" />}
                    {hotel.type === "Hill Country" && (
                      <Mountain className="w-6 h-6 text-white bg-green-600 p-1 rounded" />
                    )}
                    {hotel.type === "City Hotel" && <Building className="w-6 h-6 text-white bg-gray-600 p-1 rounded" />}
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-semibold">{hotel.name}</h3>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < hotel.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">{hotel.location}</span>
                    <span className="text-sm ml-2">({hotel.reviews} reviews)</span>
                  </div>

                  <p className="text-gray-600 mb-4">{hotel.description}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Amenities:</h4>
                    <div className="flex flex-wrap gap-2">
                      {hotel.amenities.slice(0, 4).map((amenity, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                      {hotel.amenities.length > 4 && (
                        <Badge variant="secondary" className="text-xs">
                          +{hotel.amenities.length - 4} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-orange-600">${hotel.price}</p>
                      <p className="text-sm text-gray-500">per night</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-orange-600 hover:bg-orange-700">Book Now</Button>
                    <Button
                      variant="outline"
                      className="flex-1 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white bg-transparent"
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Book Hotels With Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We partner with the finest hotels in Sri Lanka to ensure your stay is memorable
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Best Rate Guarantee</h3>
              <p className="text-gray-600">We guarantee the best rates for all our partner hotels</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coffee className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Exclusive Perks</h3>
              <p className="text-gray-600">Enjoy complimentary breakfast, WiFi, and room upgrades</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Airport Transfers</h3>
              <p className="text-gray-600">Complimentary airport transfers with most bookings</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
