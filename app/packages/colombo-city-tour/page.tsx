"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Users, Calendar, Phone, Mail, ChevronDown, ChevronUp, Car, Camera } from "lucide-react"
import { useState } from "react"
import Navbar from "@/components/navbar"

export default function ColomboPackagePage() {
  const [expandedDay, setExpandedDay] = useState<number | null>(null)

  const toggleDay = (dayNumber: number) => {
    setExpandedDay(expandedDay === dayNumber ? null : dayNumber)
  }

  const itinerary = [
    {
      day: 1,
      title: "Colombo City Exploration",
      summary: "Full day city tour covering major attractions",
      details:
        "Start your Colombo adventure with visits to the National Museum, Independence Square, Gangaramaya Temple, and the bustling Pettah Market. Experience the colonial architecture of Fort district and enjoy shopping at modern malls. End the day with a sunset walk along Galle Face Green.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[500px]">
        <Image src="/placeholder.svg?height=500&width=1200" alt="Colombo City Tour" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl text-white">
              <Badge className="bg-orange-500 text-white mb-4 px-4 py-2">22% OFF - Special Offer</Badge>
              <h1 className="text-5xl font-bold mb-4">Colombo City Tour</h1>
              <p className="text-xl mb-6 text-gray-200">
                Discover the vibrant capital city of Sri Lanka with its perfect blend of modern attractions and colonial
                heritage
              </p>
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  <span>1 Day Tour</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  <span>Per Person</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span>Colombo, Sri Lanka</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Package Overview */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Package Overview</h2>
                <p className="text-gray-600 mb-6">
                  Experience the best of Colombo in a single day with our comprehensive city tour. From historical
                  landmarks to modern attractions, bustling markets to serene temples, this tour offers a perfect
                  introduction to Sri Lanka's commercial capital.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <Camera className="w-5 h-5 mr-2 text-orange-500" />
                      Highlights
                    </h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• National Museum of Colombo</li>
                      <li>• Independence Memorial Hall</li>
                      <li>• Gangaramaya Buddhist Temple</li>
                      <li>• Pettah Market experience</li>
                      <li>• Galle Face Green sunset</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <Car className="w-5 h-5 mr-2 text-orange-500" />
                      Inclusions
                    </h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Air-conditioned vehicle</li>
                      <li>• Professional guide</li>
                      <li>• Entrance fees</li>
                      <li>• Refreshments</li>
                      <li>• Hotel pickup & drop-off</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Itinerary */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Detailed Itinerary</h2>
                <div className="space-y-4">
                  {itinerary.map((day) => (
                    <div key={day.day} className="border rounded-lg">
                      <button
                        onClick={() => toggleDay(day.day)}
                        className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <div>
                          <h3 className="font-semibold text-lg">
                            Day {day.day}: {day.title}
                          </h3>
                          <p className="text-gray-600 text-sm mt-1">{day.summary}</p>
                        </div>
                        {expandedDay === day.day ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </button>

                      {expandedDay === day.day && (
                        <div className="px-4 pb-4 border-t bg-gray-50">
                          <p className="text-gray-700 pt-4">{day.details}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Gallery */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Photo Gallery</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative h-64 rounded-lg overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=256&width=400"
                      alt="Colombo National Museum"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="relative h-64 rounded-lg overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=256&width=400"
                      alt="Independence Memorial Hall"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="relative h-64 rounded-lg overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=256&width=400"
                      alt="Gangaramaya Temple"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="relative h-64 rounded-lg overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=256&width=400"
                      alt="Galle Face Green"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Booking Card */}
            <Card className="sticky top-4 mb-8">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center mb-2">
                    <span className="text-gray-400 line-through text-xl mr-2">$75</span>
                    <span className="text-3xl font-bold text-orange-500">$60</span>
                  </div>
                  <p className="text-gray-600">Per Person</p>
                  <Badge className="bg-red-100 text-red-600 mt-2">22% OFF - Limited Time</Badge>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-semibold">1 Day</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-gray-600">Group Size:</span>
                    <span className="font-semibold">Up to 15 people</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-gray-600">Pickup:</span>
                    <span className="font-semibold">Hotel/Airport</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Language:</span>
                    <span className="font-semibold">English</span>
                  </div>
                </div>

                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Now
                </Button>

                <Button
                  variant="outline"
                  className="w-full border-orange-500 text-orange-500 hover:bg-orange-50 bg-transparent"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call for Details
                </Button>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Need Help?</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 mr-3 text-orange-500" />
                    <div>
                      <p className="font-semibold">+94 77 123 4567</p>
                      <p className="text-sm text-gray-600">24/7 Support</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 mr-3 text-orange-500" />
                    <div>
                      <p className="font-semibold">info@travelerschoicetoceylon.com</p>
                      <p className="text-sm text-gray-600">Quick Response</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Related Packages */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">You Might Also Like</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/packages/sri-lanka-at-a-glance" className="group">
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-48">
                  <Image
                    src="/placeholder.svg?height=192&width=400"
                    alt="Sri Lanka at a Glance"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 left-4 bg-orange-500 text-white">20% OFF</Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold mb-2">Sri Lanka At A Glance</h3>
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>8 Days / 7 Nights</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-400 line-through mr-2">$805</span>
                    <span className="text-orange-500 font-bold">$670</span>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/packages/ceylon-hill-country" className="group">
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-48">
                  <Image
                    src="/placeholder.svg?height=192&width=400"
                    alt="Ceylon Hill Country"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 left-4 bg-gray-800 text-white">28% OFF</Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold mb-2">Ceylon Hill Country Tour</h3>
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>7 Days / 6 Nights</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-400 line-through mr-2">$750</span>
                    <span className="text-orange-500 font-bold">$590</span>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/packages/sri-lanka-highlights" className="group">
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-48">
                  <Image
                    src="/placeholder.svg?height=192&width=400"
                    alt="Sri Lanka Highlights"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 left-4 bg-orange-500 text-white">17% OFF</Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold mb-2">Sri Lanka Highlights</h3>
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>17 Days / 16 Nights</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-400 line-through mr-2">$1637</span>
                    <span className="text-orange-500 font-bold">$1399</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Image
                  src="/placeholder.svg?height=32&width=32"
                  alt="Logo"
                  width={32}
                  height={32}
                  className="rounded"
                />
                <div>
                  <h3 className="text-lg font-bold text-green-400">Traveler's Choice</h3>
                  <p className="text-sm text-gray-400">to Ceylon</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Your trusted partner for authentic Sri Lankan travel experiences since 2010.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/tours" className="text-gray-400 hover:text-white">
                    Our Tours
                  </Link>
                </li>
                <li>
                  <Link href="/hotels" className="text-gray-400 hover:text-white">
                    Hotels
                  </Link>
                </li>
                <li>
                  <Link href="/transport" className="text-gray-400 hover:text-white">
                    Transportation
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Destinations</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/destinations/colombo" className="text-gray-400 hover:text-white">
                    Colombo
                  </Link>
                </li>
                <li>
                  <Link href="/destinations/kandy" className="text-gray-400 hover:text-white">
                    Kandy
                  </Link>
                </li>
                <li>
                  <Link href="/destinations/sigiriya" className="text-gray-400 hover:text-white">
                    Sigiriya
                  </Link>
                </li>
                <li>
                  <Link href="/destinations/galle" className="text-gray-400 hover:text-white">
                    Galle
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span className="text-gray-400">+94 77 123 4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span className="text-gray-400">info@travelerschoicetoceylon.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-gray-400">Colombo, Sri Lanka</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">© 2024 Traveler's Choice to Ceylon. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
