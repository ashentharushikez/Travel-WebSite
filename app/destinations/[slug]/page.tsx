"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { MapPin, Clock, Star, Calendar, ArrowLeft, Camera, Heart, ChevronLeft, ChevronRight } from "lucide-react"
import Navbar from "@/components/navbar"
import { notFound } from "next/navigation"

interface AttractionImage {
  id: string
  url: string
  alt: string
}

interface Attraction {
  name: string
  description: string
  images: AttractionImage[]
  duration: string
  rating: number
  category: string
}

// This would typically come from a database or CMS
const destinationsData = {
  colombo: {
    name: "Colombo",
    title: "Exploring Colombo: A Comprehensive Guide to the Top Tourist Attractions",
    description:
      "Discover the vibrant capital city of Sri Lanka with its perfect blend of colonial architecture, modern skyscrapers, bustling markets, and cultural landmarks.",
    heroImage: "/placeholder.svg?height=600&width=1200",
    attractions: [
      {
        name: "Gangaramaya Temple",
        description:
          "One of Colombo's most important Buddhist temples, featuring a unique architectural style that blends Sri Lankan, Thai, Indian, and Chinese elements.",
        images: [
          {
            id: "1",
            url: "/placeholder.svg?height=300&width=400&text=Temple+Main+Hall",
            alt: "Gangaramaya Temple main hall with golden Buddha statue",
          },
          {
            id: "2",
            url: "/placeholder.svg?height=300&width=400&text=Temple+Architecture",
            alt: "Intricate architectural details of the temple",
          },
          {
            id: "3",
            url: "/placeholder.svg?height=300&width=400&text=Temple+Garden",
            alt: "Peaceful temple garden with lotus pond",
          },
          {
            id: "4",
            url: "/placeholder.svg?height=300&width=400&text=Evening+Prayer",
            alt: "Evening prayer ceremony at the temple",
          },
        ],
        duration: "1-2 hours",
        rating: 4.5,
        category: "Religious Site",
      },
      {
        name: "Galle Face Green",
        description:
          "A large urban park stretching along the coast, perfect for evening strolls and watching spectacular sunsets over the Indian Ocean.",
        images: [
          {
            id: "5",
            url: "/placeholder.svg?height=300&width=400&text=Sunset+View",
            alt: "Beautiful sunset view from Galle Face Green",
          },
          {
            id: "6",
            url: "/placeholder.svg?height=300&width=400&text=Kite+Flying",
            alt: "People flying kites on the green",
          },
          {
            id: "7",
            url: "/placeholder.svg?height=300&width=400&text=Street+Food",
            alt: "Local street food vendors",
          },
        ],
        duration: "2-3 hours",
        rating: 4.3,
        category: "Park",
      },
      {
        name: "National Museum of Colombo",
        description:
          "The largest museum in Sri Lanka, housing an extensive collection of artifacts showcasing the country's rich cultural heritage.",
        images: [
          {
            id: "8",
            url: "/placeholder.svg?height=300&width=400&text=Museum+Exterior",
            alt: "Colonial architecture of the National Museum",
          },
          {
            id: "9",
            url: "/placeholder.svg?height=300&width=400&text=Ancient+Artifacts",
            alt: "Ancient Sri Lankan artifacts and sculptures",
          },
        ],
        duration: "2-3 hours",
        rating: 4.2,
        category: "Museum",
      },
      {
        name: "Pettah Market",
        description:
          "A bustling bazaar where you can experience the authentic local life and shop for everything from spices to textiles.",
        images: [
          {
            id: "10",
            url: "/placeholder.svg?height=300&width=400&text=Spice+Market",
            alt: "Colorful spices at Pettah market",
          },
          {
            id: "11",
            url: "/placeholder.svg?height=300&width=400&text=Textile+Shops",
            alt: "Traditional textile shops",
          },
          {
            id: "12",
            url: "/placeholder.svg?height=300&width=400&text=Busy+Streets",
            alt: "Busy market streets with vendors",
          },
        ],
        duration: "2-4 hours",
        rating: 4.0,
        category: "Market",
      },
      {
        name: "Independence Memorial Hall",
        description: "A national monument built to commemorate Sri Lanka's independence from British rule in 1948.",
        images: [
          {
            id: "13",
            url: "/placeholder.svg?height=300&width=400&text=Memorial+Hall",
            alt: "Independence Memorial Hall main building",
          },
        ],
        duration: "1 hour",
        rating: 4.1,
        category: "Monument",
      },
      {
        name: "Viharamahadevi Park",
        description:
          "The largest park in Colombo, featuring beautiful gardens, a playground, and the iconic Buddha statue.",
        images: [
          {
            id: "14",
            url: "/placeholder.svg?height=300&width=400&text=Buddha+Statue",
            alt: "Large Buddha statue in the park",
          },
          {
            id: "15",
            url: "/placeholder.svg?height=300&width=400&text=Park+Gardens",
            alt: "Beautiful gardens and walking paths",
          },
        ],
        duration: "1-2 hours",
        rating: 4.0,
        category: "Park",
      },
    ],
    bestTimeToVisit: "December to March",
    howToReach:
      "Bandaranaike International Airport is 35km from Colombo city center. Taxis, buses, and trains are available.",
    tips: [
      "Dress modestly when visiting religious sites",
      "Try local street food but choose busy stalls",
      "Use metered taxis or ride-hailing apps",
      "Keep hydrated and use sunscreen",
    ],
  },
  sigiriya: {
    name: "Sigiriya",
    title: "Sigiriya Rock Fortress: The Eighth Wonder of the World",
    description:
      "Climb the ancient rock fortress of Sigiriya, a UNESCO World Heritage site featuring stunning frescoes, water gardens, and panoramic views.",
    heroImage: "/placeholder.svg?height=600&width=1200",
    attractions: [
      {
        name: "Sigiriya Rock Fortress",
        description:
          "The main attraction - an ancient rock fortress and palace ruins with incredible views from the summit.",
        images: [
          {
            id: "16",
            url: "/placeholder.svg?height=300&width=400&text=Rock+Fortress",
            alt: "Sigiriya rock fortress from base",
          },
        ],
        duration: "3-4 hours",
        rating: 4.8,
        category: "Historical Site",
      },
      {
        name: "Sigiriya Frescoes",
        description: "Ancient paintings of celestial maidens on the rock face, dating back to the 5th century.",
        images: [
          {
            id: "17",
            url: "/placeholder.svg?height=300&width=400&text=Ancient+Frescoes",
            alt: "Ancient frescoes of celestial maidens",
          },
        ],
        duration: "30 minutes",
        rating: 4.7,
        category: "Art",
      },
      {
        name: "Water Gardens",
        description: "Sophisticated hydraulic technology from ancient times, featuring fountains and pools.",
        images: [
          {
            id: "18",
            url: "/placeholder.svg?height=300&width=400&text=Water+Gardens",
            alt: "Ancient water gardens with fountains",
          },
        ],
        duration: "1 hour",
        rating: 4.5,
        category: "Gardens",
      },
    ],
    bestTimeToVisit: "December to March, May to September",
    howToReach: "Located in Matale District, 169km from Colombo. Best reached by car or organized tour.",
    tips: [
      "Start early morning to avoid crowds and heat",
      "Wear comfortable climbing shoes",
      "Bring water and snacks",
      "Photography is restricted in some areas",
    ],
  },
  // Add more destinations as needed
}

interface PageProps {
  params: {
    slug: string
  }
}

function PhotoGallery({ attraction }: { attraction: Attraction }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % attraction.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + attraction.images.length) % attraction.images.length)
  }

  if (attraction.images.length === 0) {
    return (
      <div className="text-center py-8">
        <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">No photos available</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative">
        <div className="relative h-96 rounded-lg overflow-hidden">
          <Image
            src={attraction.images[currentImageIndex]?.url || "/placeholder.svg"}
            alt={attraction.images[currentImageIndex]?.alt || attraction.name}
            fill
            className="object-cover"
          />
          {attraction.images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
          {currentImageIndex + 1} / {attraction.images.length}
        </div>
      </div>

      {/* Thumbnail Grid */}
      {attraction.images.length > 1 && (
        <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
          {attraction.images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setCurrentImageIndex(index)}
              className={`relative h-16 rounded overflow-hidden border-2 transition-colors ${
                index === currentImageIndex ? "border-orange-500" : "border-transparent hover:border-gray-300"
              }`}
            >
              <Image src={image.url || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Image Info */}
      <div className="text-center">
        <p className="text-sm text-gray-600">{attraction.images[currentImageIndex]?.alt}</p>
      </div>
    </div>
  )
}

export default function DestinationPage({ params }: PageProps) {
  const destination = destinationsData[params.slug as keyof typeof destinationsData]

  if (!destination) {
    notFound()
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
              <p className="text-gray-600">1-2 days</p>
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
                    src={attraction.images[0]?.url || "/placeholder.svg"}
                    alt={attraction.images[0]?.alt || attraction.name}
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

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-orange-500 hover:bg-orange-600">
                        <Camera className="w-4 h-4 mr-2" />
                        View Photos ({attraction.images.length})
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center space-x-2">
                          <Camera className="w-5 h-5" />
                          <span>{attraction.name} - Photo Gallery</span>
                        </DialogTitle>
                      </DialogHeader>
                      <PhotoGallery attraction={attraction} />
                    </DialogContent>
                  </Dialog>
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
            <Link href="/destinations/kandy" className="group">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src="/placeholder.svg?height=200&width=400"
                    alt="Kandy"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold">Kandy</h3>
                  <p className="text-sm text-gray-600">Cultural Capital</p>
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

            <Link href="/destinations/ella" className="group">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src="/placeholder.svg?height=200&width=400"
                    alt="Ella"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold">Ella</h3>
                  <p className="text-sm text-gray-600">Hill Country Gem</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
