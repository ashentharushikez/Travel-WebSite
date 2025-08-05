import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Star, Calendar, ArrowLeft, Camera, Heart } from "lucide-react"
import Navbar from "@/components/navbar"

export default function KandyPage() {
  const destination = {
    name: "Kandy",
    title: "Kandy: The Cultural Capital of Sri Lanka",
    description:
      "Discover the sacred city of Kandy, home to the Temple of the Sacred Tooth Relic and surrounded by misty hills and lush tea plantations.",
    heroImage: "/placeholder.svg?height=600&width=1200",
    attractions: [
      {
        name: "Temple of the Sacred Tooth Relic",
        description:
          "The most sacred Buddhist temple in Sri Lanka, housing a tooth relic of the Buddha and attracting pilgrims from around the world.",
        image: "/placeholder.svg?height=300&width=400",
        duration: "2-3 hours",
        rating: 4.8,
        category: "Religious Site",
      },
      {
        name: "Royal Botanical Gardens",
        description:
          "147-acre botanical garden featuring over 4,000 species of plants, including a famous orchid collection and giant bamboo.",
        image: "/placeholder.svg?height=300&width=400",
        duration: "2-4 hours",
        rating: 4.6,
        category: "Gardens",
      },
      {
        name: "Kandy Lake",
        description:
          "Artificial lake in the heart of Kandy city, perfect for peaceful walks and enjoying the scenic beauty.",
        image: "/placeholder.svg?height=300&width=400",
        duration: "1-2 hours",
        rating: 4.3,
        category: "Nature",
      },
      {
        name: "Udawattakele Forest Reserve",
        description: "Historic forest sanctuary above Kandy offering nature trails and panoramic views of the city.",
        image: "/placeholder.svg?height=300&width=400",
        duration: "2-3 hours",
        rating: 4.4,
        category: "Nature",
      },
      {
        name: "Kandy Cultural Show",
        description:
          "Traditional Sri Lankan dance and music performances showcasing the rich cultural heritage of the island.",
        image: "/placeholder.svg?height=300&width=400",
        duration: "1 hour",
        rating: 4.2,
        category: "Cultural",
      },
      {
        name: "Bahirawakanda Vihara Buddha Statue",
        description:
          "Giant white Buddha statue overlooking Kandy, offering spectacular views of the city and surrounding hills.",
        image: "/placeholder.svg?height=300&width=400",
        duration: "1 hour",
        rating: 4.5,
        category: "Religious Site",
      },
    ],
    bestTimeToVisit: "December to April",
    howToReach:
      "Located 116km from Colombo, accessible by train, bus, or car. The scenic train journey is highly recommended.",
    tips: [
      "Dress modestly when visiting temples",
      "Visit the Temple of the Tooth during puja times for a spiritual experience",
      "Take the scenic train from Colombo for beautiful mountain views",
      "Try traditional Kandyan cuisine at local restaurants",
    ],
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[500px]">
        <Image src={destination.heroImage || "/placeholder.svg"} alt={destination.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-4xl text-white">
            <Link
              href="/tours"
              className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Destinations
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{destination.title}</h1>
            <p className="text-xl text-gray-200 max-w-3xl">{destination.description}</p>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <Calendar className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Best Time to Visit</h3>
              <p className="text-gray-600">{destination.bestTimeToVisit}</p>
            </div>
            <div className="text-center">
              <MapPin className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Attractions</h3>
              <p className="text-gray-600">{destination.attractions.length} must-visit places</p>
            </div>
            <div className="text-center">
              <Clock className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Recommended Duration</h3>
              <p className="text-gray-600">2-3 days</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Attractions */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Top Attractions in {destination.name}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destination.attractions.map((attraction, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={attraction.image || "/placeholder.svg"}
                    alt={attraction.name}
                    fill
                    className="object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-orange-500">{attraction.category}</Badge>
                  <button className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors">
                    <Heart className="w-4 h-4 text-white" />
                  </button>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{attraction.name}</h3>
                  <p className="text-gray-600 mb-4">{attraction.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{attraction.rating}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-1" />
                      {attraction.duration}
                    </div>
                  </div>

                  <Button className="w-full bg-orange-500 hover:bg-orange-600">
                    <Camera className="w-4 h-4 mr-2" />
                    View Photos
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Information */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">How to Reach</h3>
              <p className="text-gray-600 mb-6">{destination.howToReach}</p>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Travel Tips</h3>
              <ul className="space-y-3">
                {destination.tips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Plan Your Visit</h3>
                <p className="text-gray-600 mb-6">
                  Ready to explore {destination.name}? Let us help you create the perfect itinerary.
                </p>
                <div className="space-y-3">
                  <Button className="w-full bg-orange-500 hover:bg-orange-600">Book a Tour</Button>
                  <Button
                    variant="outline"
                    className="w-full border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white bg-transparent"
                  >
                    Get Custom Itinerary
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Related Destinations */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">You Might Also Like</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/destinations/sigiriya" className="group">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src="/placeholder.svg?height=200&width=400"
                    alt="Sigiriya"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold">Sigiriya</h3>
                  <p className="text-sm text-gray-600">Ancient Rock Fortress</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/destinations/colombo" className="group">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src="/placeholder.svg?height=200&width=400"
                    alt="Colombo"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold">Colombo</h3>
                  <p className="text-sm text-gray-600">Vibrant Capital City</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/destinations/galle" className="group">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src="/placeholder.svg?height=200&width=400"
                    alt="Galle"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold">Galle</h3>
                  <p className="text-sm text-gray-600">Historic Fort City</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
