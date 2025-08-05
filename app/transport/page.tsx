"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Car, Plane, Train, Users, Clock, Shield, Star, MessageCircle, Phone, Mail, Loader2 } from "lucide-react"
import Navbar from "@/components/navbar"
import type { Vehicle } from "@/lib/models/vehicle"

export default function TransportPage() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null)
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  // Fetch vehicles from API
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setIsLoading(true)
        const response = await fetch("/api/vehicles")
        if (!response.ok) throw new Error("Failed to fetch vehicles")

        const data = await response.json()
        // Only show active vehicles to customers
        setVehicles(data.vehicles.filter((v: Vehicle) => v.status === "active"))
      } catch (error) {
        console.error("Error fetching vehicles:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchVehicles()
  }, [])

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Create WhatsApp message
    const message = `Hello! I'm interested in the ${selectedVehicle?.name}.\n\nMy details:\nName: ${enquiryForm.name}\nEmail: ${enquiryForm.email}\nPhone: ${enquiryForm.phone}\n\nMessage: ${enquiryForm.message}`
    const whatsappUrl = `https://wa.me/94771234567?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")

    // Reset form
    setEnquiryForm({ name: "", email: "", phone: "", message: "" })
    setSelectedVehicle(null)
  }

  // Group vehicles by category
  const groupedVehicles = vehicles.reduce(
    (acc, vehicle) => {
      const category = vehicle.category
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(vehicle)
      return acc
    },
    {} as Record<string, Vehicle[]>,
  )

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "private-car":
        return Car
      case "airport-transfer":
        return Plane
      case "train":
        return Train
      default:
        return Car
    }
  }

  const getTypeFeatures = (type: string) => {
    switch (type) {
      case "private-car":
        return ["Air Conditioning", "English Speaking Driver", "Fuel Included", "Insurance Covered"]
      case "airport-transfer":
        return ["24/7 Availability", "Flight Tracking", "Meet & Greet", "Fixed Rates"]
      case "train":
        return ["Scenic Routes", "Reserved Seats", "Local Experience", "Photo Opportunities"]
      default:
        return []
    }
  }

  const getTypeDescription = (type: string) => {
    switch (type) {
      case "private-car":
        return "Comfortable air-conditioned vehicles with experienced English-speaking drivers"
      case "airport-transfer":
        return "Reliable airport pickup and drop-off services available 24/7"
      case "train":
        return "Scenic train rides through Sri Lanka's beautiful landscapes"
      default:
        return ""
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Loading transport options...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-green-900/80 to-blue-900/80">
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=400&width=1200&text=Sri+Lanka+Transport"
            alt="Sri Lanka transport"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl font-bold mb-4">Reliable Transportation</h1>
            <p className="text-xl text-gray-200">
              Safe, comfortable, and convenient transport options for your Sri Lankan adventure
            </p>
          </div>
        </div>
      </section>

      {/* Transport Options */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Transportation Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose from our range of transportation options to suit your travel needs and budget
            </p>
          </div>

          {Object.keys(groupedVehicles).length === 0 ? (
            <div className="text-center py-12">
              <Car className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No vehicles available</h3>
              <p className="text-gray-600">Please check back later for available transport options.</p>
            </div>
          ) : (
            Object.entries(groupedVehicles).map(([category, categoryVehicles], index) => {
              const firstVehicle = categoryVehicles[0]
              const TypeIcon = getTypeIcon(firstVehicle.type)
              const typeFeatures = getTypeFeatures(firstVehicle.type)
              const typeDescription = getTypeDescription(firstVehicle.type)

              return (
                <div key={category} className={`mb-16 ${index % 2 === 1 ? "bg-gray-50" : ""} py-8`}>
                  <div className="container mx-auto px-4">
                    <div className="text-center mb-8">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <TypeIcon className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{category}</h3>
                      <p className="text-gray-600 max-w-2xl mx-auto">{typeDescription}</p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-4 mb-8">
                      {typeFeatures.map((feature, idx) => (
                        <div key={idx} className="text-center p-4 bg-white rounded-lg shadow-sm">
                          <Shield className="w-6 h-6 text-green-600 mx-auto mb-2" />
                          <p className="text-sm font-medium">{feature}</p>
                        </div>
                      ))}
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      {categoryVehicles.map((vehicle) => (
                        <Card key={vehicle._id} className="overflow-hidden hover:shadow-lg transition-shadow">
                          <div className="relative h-48">
                            <Image
                              src={vehicle.image || "/placeholder.svg?height=200&width=300&text=No+Image"}
                              alt={vehicle.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <CardContent className="p-6">
                            <h4 className="text-lg font-semibold mb-2">{vehicle.name}</h4>
                            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{vehicle.description}</p>

                            {/* Features */}
                            <div className="flex flex-wrap gap-1 mb-4">
                              {vehicle.features?.slice(0, 3).map((feature, featureIdx) => (
                                <span key={featureIdx} className="text-xs bg-gray-100 px-2 py-1 rounded">
                                  {feature}
                                </span>
                              ))}
                              {vehicle.features.length > 3 && (
                                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                                  +{vehicle.features.length - 3} more
                                </span>
                              )}
                            </div>

                            <div className="flex items-center justify-between mb-4">
                              <div className="text-right">
                                <p className="text-2xl font-bold text-green-600">${vehicle.price}</p>
                                <p className="text-sm text-gray-500">per day</p>
                              </div>
                            </div>

                            {/* Conditional Button Rendering */}
                            {vehicle.isTransfer ? (
                              <Link href="/book-cab">
                                <Button className="w-full bg-orange-600 hover:bg-orange-700">Book Now</Button>
                              </Link>
                            ) : (
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    className="w-full bg-blue-600 hover:bg-blue-700"
                                    onClick={() => setSelectedVehicle(vehicle)}
                                  >
                                    <MessageCircle className="w-4 h-4 mr-2" />
                                    Enquire Now
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-md">
                                  <DialogHeader>
                                    <DialogTitle>Enquire About {selectedVehicle?.name}</DialogTitle>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div className="p-4 bg-gray-50 rounded-lg">
                                      <h4 className="font-semibold mb-2">{selectedVehicle?.name}</h4>
                                      <p className="text-sm text-gray-600 mb-2">{selectedVehicle?.description}</p>
                                      <p className="text-lg font-bold text-green-600">${selectedVehicle?.price}/day</p>
                                    </div>

                                    <form onSubmit={handleEnquirySubmit} className="space-y-4">
                                      <div>
                                        <Label htmlFor="name">Full Name *</Label>
                                        <Input
                                          id="name"
                                          value={enquiryForm.name}
                                          onChange={(e) =>
                                            setEnquiryForm((prev) => ({ ...prev, name: e.target.value }))
                                          }
                                          placeholder="Your full name"
                                          required
                                        />
                                      </div>
                                      <div>
                                        <Label htmlFor="email">Email *</Label>
                                        <Input
                                          id="email"
                                          type="email"
                                          value={enquiryForm.email}
                                          onChange={(e) =>
                                            setEnquiryForm((prev) => ({ ...prev, email: e.target.value }))
                                          }
                                          placeholder="your.email@example.com"
                                          required
                                        />
                                      </div>
                                      <div>
                                        <Label htmlFor="phone">Phone Number *</Label>
                                        <Input
                                          id="phone"
                                          value={enquiryForm.phone}
                                          onChange={(e) =>
                                            setEnquiryForm((prev) => ({ ...prev, phone: e.target.value }))
                                          }
                                          placeholder="+94 77 123 4567"
                                          required
                                        />
                                      </div>
                                      <div>
                                        <Label htmlFor="message">Message</Label>
                                        <Textarea
                                          id="message"
                                          value={enquiryForm.message}
                                          onChange={(e) =>
                                            setEnquiryForm((prev) => ({ ...prev, message: e.target.value }))
                                          }
                                          placeholder="Tell us about your travel plans, dates, destinations..."
                                          rows={3}
                                        />
                                      </div>
                                      <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                                        <MessageCircle className="w-4 h-4 mr-2" />
                                        Send WhatsApp Enquiry
                                      </Button>
                                    </form>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Transport</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We prioritize your safety, comfort, and convenience throughout your journey
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fully Insured</h3>
              <p className="text-gray-600">All vehicles are fully insured for your peace of mind</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Drivers</h3>
              <p className="text-gray-600">Professional drivers with local knowledge and experience</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Punctual Service</h3>
              <p className="text-gray-600">Always on time with reliable and punctual service</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">5-Star Rated</h3>
              <p className="text-gray-600">Consistently rated 5 stars by our satisfied customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Have questions about our transport services? Contact us directly
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <Phone className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-gray-600 mb-2">24/7 Customer Support</p>
              <a href="tel:+94771234567" className="text-green-600 font-semibold hover:underline">
                +94 77 123 4567
              </a>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <MessageCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
              <p className="text-gray-600 mb-2">Quick Response</p>
              <a
                href="https://wa.me/94771234567"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-semibold hover:underline"
              >
                Chat with us
              </a>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <Mail className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-gray-600 mb-2">Detailed Enquiries</p>
              <a
                href="mailto:transport@travelerschoicetoceylon.com"
                className="text-purple-600 font-semibold hover:underline"
              >
                Send Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Custom Transportation?</h2>
          <p className="text-xl mb-8 text-orange-100 max-w-2xl mx-auto">
            Contact us for customized transport solutions for your specific needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book-cab">
              <Button size="lg" className="bg-white text-orange-700 hover:bg-gray-100 px-8">
                Book Airport Transfer
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-orange-700 px-8 bg-transparent"
              onClick={() =>
                window.open(
                  "https://wa.me/94771234567?text=Hello! I need a custom transport quote for my Sri Lanka trip.",
                  "_blank",
                )
              }
            >
              Get Custom Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
