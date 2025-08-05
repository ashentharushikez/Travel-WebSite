"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Phone, Mail, Calendar, Users, Clock, Award, Heart } from "lucide-react"
import Navbar from "@/components/navbar"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-green-900/80 to-blue-900/80">
        <div className="absolute inset-0">
          <Image src="/placeholder.svg?height=600&width=1200" alt="Sri Lanka landscape" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl font-bold mb-6">Discover the Pearl of the Indian Ocean</h1>
            <p className="text-xl mb-8 text-gray-200">
              Experience the breathtaking beauty, rich culture, and warm hospitality of Sri Lanka with our expertly
              crafted tours and travel services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8">
                Explore Tours
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
              >
                Plan Your Trip
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide exceptional travel experiences with personalized service and local expertise
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Guides</h3>
              <p className="text-gray-600">
                Professional local guides with deep knowledge of Sri Lankan culture and history
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Small Groups</h3>
              <p className="text-gray-600">Intimate group sizes for a more personalized and authentic experience</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock assistance throughout your journey in Sri Lanka</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Local Insights</h3>
              <p className="text-gray-600">Discover hidden gems and authentic experiences off the beaten path</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Packages Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Perfect Adventure</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From cultural explorations to beach getaways, find the perfect package for your Sri Lankan journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/packages/sri-lanka-at-a-glance" className="group block">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-80">
                  <Image
                    src="/placeholder.svg?height=320&width=280"
                    alt="Sri Lanka at a Glance"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Price Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white text-orange-500 font-bold px-3 py-1 text-sm border border-orange-200">
                      $999
                    </Badge>
                  </div>

                  {/* Bottom Info Bar */}
                  <div className="absolute bottom-0 left-0 right-0 bg-orange-500 text-white p-3">
                    <div className="flex items-center justify-between text-sm font-medium">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        08 Days / 07 Nights
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        Sri Lanka
                      </div>
                    </div>
                  </div>
                </div>

                {/* Package Title */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 text-center leading-tight">SRI LANKA AT A GLANCE</h3>
                </div>
              </div>
            </Link>

            <Link href="/packages/sri-lanka-highlights" className="group block">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-80">
                  <Image
                    src="/placeholder.svg?height=320&width=280"
                    alt="Sri Lanka Highlights"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Price Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white text-orange-500 font-bold px-3 py-1 text-sm border border-orange-200">
                      $999+
                    </Badge>
                  </div>

                  {/* Bottom Info Bar */}
                  <div className="absolute bottom-0 left-0 right-0 bg-orange-500 text-white p-3">
                    <div className="flex items-center justify-between text-sm font-medium">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        17 Days / 16 Nights
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        Sri Lanka
                      </div>
                    </div>
                  </div>
                </div>

                {/* Package Title */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 text-center leading-tight">SRI LANKA HIGHLIGHTS</h3>
                </div>
              </div>
            </Link>

            <Link href="/packages/ceylon-hill-country" className="group block">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-80">
                  <Image
                    src="/placeholder.svg?height=320&width=280"
                    alt="Ceylon Hill Country Tour Special"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Price Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white text-orange-500 font-bold px-3 py-1 text-sm border border-orange-200">
                      $999
                    </Badge>
                  </div>

                  {/* Bottom Info Bar */}
                  <div className="absolute bottom-0 left-0 right-0 bg-orange-500 text-white p-3">
                    <div className="flex items-center justify-between text-sm font-medium">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        07 Days / 06 Nights
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        Sri Lanka
                      </div>
                    </div>
                  </div>
                </div>

                {/* Package Title */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 text-center leading-tight">
                    CEYLON HILL COUNTRY TOUR SPECIAL
                  </h3>
                </div>
              </div>
            </Link>

            <Link href="/packages/golden-beach-holiday" className="group block">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-80">
                  <Image
                    src="/placeholder.svg?height=320&width=280"
                    alt="Golden Beach Holiday in Sri Lanka"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Price Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white text-orange-500 font-bold px-3 py-1 text-sm border border-orange-200">
                      $999+
                    </Badge>
                  </div>

                  {/* Bottom Info Bar */}
                  <div className="absolute bottom-0 left-0 right-0 bg-orange-500 text-white p-3">
                    <div className="flex items-center justify-between text-sm font-medium">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        10 Days / 09 Nights
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        Sri Lanka
                      </div>
                    </div>
                  </div>
                </div>

                {/* Package Title */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 text-center leading-tight">
                    GOLDEN BEACH HOLIDAY IN SRI LANKA
                  </h3>
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center mt-12">
            <Link href="/packages">
              <Button
                variant="outline"
                size="lg"
                className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white bg-transparent"
              >
                View All Packages
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-orange-300"></div>
              <span className="px-6 text-orange-500 font-bold text-sm tracking-wider">SPECIAL OFFER</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-orange-300"></div>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Travel Offer & Discount</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Sri Lanka At A Glance Offer */}
            <Link href="/packages/sri-lanka-at-a-glance" className="group block">
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-64">
                  <Image
                    src="/placeholder.svg?height=256&width=300"
                    alt="Sri Lanka At A Glance"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-orange-500 text-white px-3 py-2 rounded-lg font-bold text-sm">
                      20%
                      <br />
                      OFF
                    </div>
                  </div>
                </div>

                {/* Offer Details */}
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Sri Lanka At A Glance</h3>
                  <div className="mb-4">
                    <p className="text-gray-600 text-sm font-medium mb-1">OFFER PRICE :</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 line-through text-lg">$805</span>
                      <span className="text-orange-500 font-bold text-xl">$670</span>
                      <span className="text-orange-500 font-medium">| 02 PAX</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => e.preventDefault()}
                    className="w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    <span className="text-xl font-light">+</span>
                  </button>
                </div>
              </div>
            </Link>

            {/* Ceylon Hill Country Tour Special */}
            <Link href="/packages/ceylon-hill-country" className="group block">
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-64">
                  <Image
                    src="/placeholder.svg?height=256&width=300"
                    alt="Ceylon Hill Country Tour Special"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-gray-800 text-white px-3 py-2 rounded-lg font-bold text-sm">
                      28%
                      <br />
                      OFF
                    </div>
                  </div>
                </div>

                {/* Offer Details */}
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Ceylon Hill Country Tour Special</h3>
                  <div className="mb-4">
                    <p className="text-gray-600 text-sm font-medium mb-1">OFFER PRICE :</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 line-through text-lg">$750</span>
                      <span className="text-orange-500 font-bold text-xl">$590</span>
                      <span className="text-orange-500 font-medium">| 02 PAX</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => e.preventDefault()}
                    className="w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    <span className="text-xl font-light">+</span>
                  </button>
                </div>
              </div>
            </Link>

            {/* Sri Lanka Highlights */}
            <Link href="/packages/sri-lanka-highlights" className="group block">
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-64">
                  <Image
                    src="/placeholder.svg?height=256&width=300"
                    alt="Sri Lanka Highlights"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-orange-500 text-white px-3 py-2 rounded-lg font-bold text-sm">
                      17%
                      <br />
                      OFF
                    </div>
                  </div>
                </div>

                {/* Offer Details */}
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Sri Lanka Highlights</h3>
                  <div className="mb-4">
                    <p className="text-gray-600 text-sm font-medium mb-1">OFFER PRICE :</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 line-through text-lg">$1637</span>
                      <span className="text-orange-500 font-bold text-xl">$1399</span>
                      <span className="text-orange-500 font-medium">| 02 PAX</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => e.preventDefault()}
                    className="w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    <span className="text-xl font-light">+</span>
                  </button>
                </div>
              </div>
            </Link>

            {/* Colombo City Tour */}
            <Link href="/packages/colombo-city-tour" className="group block">
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-64">
                  <Image
                    src="/placeholder.svg?height=256&width=300"
                    alt="Colombo City Tour"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-gray-800 text-white px-3 py-2 rounded-lg font-bold text-sm">
                      22%
                      <br />
                      OFF
                    </div>
                  </div>
                </div>

                {/* Offer Details */}
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Colombo City Tour</h3>
                  <div className="mb-4">
                    <p className="text-gray-600 text-sm font-medium mb-1">OFFER PRICE :</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 line-through text-lg">$75</span>
                      <span className="text-orange-500 font-bold text-xl">$60</span>
                      <span className="text-orange-500 font-medium">Per Person</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => e.preventDefault()}
                    className="w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    <span className="text-xl font-light">+</span>
                  </button>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Destinations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From ancient cities to pristine beaches, explore the diverse beauty of Sri Lanka
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            <Link href="/destinations/colombo" className="group block">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-full bg-gray-300">
                  <Image
                    src="/placeholder.svg?height=320&width=240"
                    alt="Colombo"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Heart icon */}
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      // Handle favorite functionality
                    }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                  >
                    <Heart className="w-5 h-5 text-white" />
                  </button>

                  {/* Content */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white rounded-xl p-4 text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Colombo</h3>
                      <p className="text-orange-500 font-semibold text-sm">12 DESTINATIONS</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/destinations/sigiriya" className="group block">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-full bg-gray-300">
                  <Image
                    src="/placeholder.svg?height=320&width=240"
                    alt="Sigiriya"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Heart icon */}
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      // Handle favorite functionality
                    }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                  >
                    <Heart className="w-5 h-5 text-white" />
                  </button>

                  {/* Content */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white rounded-xl p-4 text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Sigiriya</h3>
                      <p className="text-orange-500 font-semibold text-sm">8 DESTINATIONS</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/destinations/kandy" className="group block">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-full bg-gray-300">
                  <Image
                    src="/placeholder.svg?height=320&width=240"
                    alt="Kandy"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Heart icon */}
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      // Handle favorite functionality
                    }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                  >
                    <Heart className="w-5 h-5 text-white" />
                  </button>

                  {/* Content */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white rounded-xl p-4 text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Kandy</h3>
                      <p className="text-orange-500 font-semibold text-sm">9 DESTINATIONS</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/destinations/galle" className="group block">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-full bg-gray-300">
                  <Image
                    src="/placeholder.svg?height=320&width=240"
                    alt="Galle"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Heart icon */}
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      // Handle favorite functionality
                    }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                  >
                    <Heart className="w-5 h-5 text-white" />
                  </button>

                  {/* Content */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white rounded-xl p-4 text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Galle</h3>
                      <p className="text-orange-500 font-semibold text-sm">9 DESTINATIONS</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/destinations/mirissa" className="group block">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative h-full bg-gray-300">
                  <Image
                    src="/placeholder.svg?height=320&width=240"
                    alt="Mirissa"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Heart icon */}
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      // Handle favorite functionality
                    }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                  >
                    <Heart className="w-5 h-5 text-white" />
                  </button>

                  {/* Content */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white rounded-xl p-4 text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Mirissa</h3>
                      <p className="text-orange-500 font-semibold text-sm">9 DESTINATIONS</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center mt-12">
            <Link href="/tours">
              <Button
                variant="outline"
                size="lg"
                className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white bg-transparent"
              >
                View All Destinations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Travelers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Read authentic reviews from travelers who experienced the magic of Sri Lanka with us
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <div className="flex items-center space-x-1 mb-4">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              </div>
              <p className="text-gray-600 mb-4">
                "An absolutely incredible experience! Our guide was knowledgeable and the itinerary was perfectly
                planned. Sri Lanka exceeded all our expectations."
              </p>
              <div className="flex items-center space-x-3">
                <Image
                  src="/placeholder.svg?height=40&width=40"
                  alt="Sarah Johnson"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold">Sarah Johnson</p>
                  <p className="text-sm text-gray-500">United Kingdom</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center space-x-1 mb-4">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              </div>
              <p className="text-gray-600 mb-4">
                "The cultural triangle tour was amazing. Seeing Sigiriya at sunrise was breathtaking. The team took care
                of every detail perfectly."
              </p>
              <div className="flex items-center space-x-3">
                <Image
                  src="/placeholder.svg?height=40&width=40"
                  alt="Michael Chen"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold">Michael Chen</p>
                  <p className="text-sm text-gray-500">Australia</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center space-x-1 mb-4">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              </div>
              <p className="text-gray-600 mb-4">
                "From the tea plantations to the beautiful beaches, every moment was magical. Highly recommend this
                company for authentic Sri Lankan experiences."
              </p>
              <div className="flex items-center space-x-3">
                <Image
                  src="/placeholder.svg?height=40&width=40"
                  alt="Emma & David"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold">Emma & David</p>
                  <p className="text-sm text-gray-500">Germany</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore Sri Lanka?</h2>
          <p className="text-xl mb-8 text-green-100 max-w-2xl mx-auto">
            Let us create an unforgettable journey tailored to your interests and preferences
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-700 hover:bg-gray-100 px-8">
              <Calendar className="w-5 h-5 mr-2" />
              Plan Your Trip
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-700 px-8 bg-transparent"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Us Now
            </Button>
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
              <div className="flex space-x-4">
                <Link href="#" className="text-gray-400 hover:text-white">
                  Facebook
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white">
                  Instagram
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white">
                  Twitter
                </Link>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Our Tours
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Hotels
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Transportation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Travel Tips
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Destinations</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Colombo
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Kandy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Sigiriya
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Galle
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Nuwara Eliya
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
