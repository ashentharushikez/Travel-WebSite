"use client"

import type React from "react"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Clock, Users, Heart, Mountain, Waves, Camera, Utensils, Star, Send, CheckCircle } from "lucide-react"
import Navbar from "@/components/navbar"

export default function TailorMadeToursPage() {
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([])
  const [selectedActivities, setSelectedActivities] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    duration: "",
    budget: "",
    groupSize: "",
    travelDates: "",
    accommodation: "",
    specialRequests: "",
  })

  const destinations = [
    {
      id: "colombo",
      name: "Colombo",
      description: "Vibrant capital city",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "kandy",
      name: "Kandy",
      description: "Cultural heart of Sri Lanka",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "sigiriya",
      name: "Sigiriya",
      description: "Ancient rock fortress",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "galle",
      name: "Galle",
      description: "Historic fort city",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "ella",
      name: "Ella",
      description: "Hill country gem",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "yala",
      name: "Yala",
      description: "Premier wildlife park",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "mirissa",
      name: "Mirissa",
      description: "Beautiful beach town",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "nuwara-eliya",
      name: "Nuwara Eliya",
      description: "Tea plantation country",
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  const activities = [
    { id: "cultural", name: "Cultural Sites & Temples", icon: Star },
    { id: "wildlife", name: "Wildlife Safaris", icon: Camera },
    { id: "beaches", name: "Beach & Water Sports", icon: Waves },
    { id: "hiking", name: "Hiking & Trekking", icon: Mountain },
    { id: "food", name: "Food & Cooking Tours", icon: Utensils },
    { id: "wellness", name: "Wellness & Spa", icon: Heart },
  ]

  const toggleDestination = (destinationId: string) => {
    setSelectedDestinations((prev) =>
      prev.includes(destinationId) ? prev.filter((id) => id !== destinationId) : [...prev, destinationId],
    )
  }

  const toggleActivity = (activityId: string) => {
    setSelectedActivities((prev) =>
      prev.includes(activityId) ? prev.filter((id) => id !== activityId) : [...prev, activityId],
    )
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const sendWhatsAppNotification = (submissionData: any) => {
    const adminMessage = `🎯 NEW TAILOR-MADE TOUR REQUEST

👤 Customer: ${submissionData.name}
📧 Email: ${submissionData.email}
📱 Phone: ${submissionData.phone}
🌍 Country: ${submissionData.country}

📅 Duration: ${submissionData.duration} days
👥 Group Size: ${submissionData.groupSize} people
💰 Budget: $${submissionData.budget} per person
🗓️ Travel Dates: ${submissionData.travelDates}
🏨 Accommodation: ${submissionData.accommodation}

📍 Destinations: ${submissionData.selectedDestinations.join(", ")}
🎯 Activities: ${submissionData.selectedActivities.join(", ")}

💬 Special Requests: ${submissionData.specialRequests || "None"}

⏰ Submitted: ${new Date().toLocaleString()}

Please respond within 24 hours!`

    const encodedMessage = encodeURIComponent(adminMessage)
    // Replace with your business WhatsApp number
    const adminWhatsApp = "+94771234567" // Your business WhatsApp number
    const whatsappUrl = `https://wa.me/${adminWhatsApp.replace(/[^0-9]/g, "")}?text=${encodedMessage}`

    // Open WhatsApp in a new tab (for admin notification)
    window.open(whatsappUrl, "_blank")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const submissionData = {
        ...formData,
        selectedDestinations,
        selectedActivities,
        submittedAt: new Date().toISOString(),
        id: Date.now().toString(),
      }

      // In a real app, you would save this to your database
      console.log("Form submitted:", submissionData)

      // Send WhatsApp notification to admin
      sendWhatsAppNotification(submissionData)

      // Show success state
      setIsSubmitted(true)

      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          name: "",
          email: "",
          phone: "",
          country: "",
          duration: "",
          budget: "",
          groupSize: "",
          travelDates: "",
          accommodation: "",
          specialRequests: "",
        })
        setSelectedDestinations([])
        setSelectedActivities([])
      }, 5000)
    } catch (error) {
      console.error("Submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h1>
              <p className="text-lg text-gray-600 mb-6">
                Your tailor-made tour request has been submitted successfully. Our travel experts will contact you
                within 24 hours with a personalized itinerary.
              </p>
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="font-semibold text-green-800 mb-2">What happens next?</h3>
                <ul className="text-sm text-green-700 space-y-1 text-left">
                  <li>• Our team will review your preferences and requirements</li>
                  <li>• We'll create a customized itinerary just for you</li>
                  <li>• You'll receive a detailed proposal via email</li>
                  <li>• We'll also contact you via WhatsApp for quick communication</li>
                </ul>
              </div>
            </div>
            <Button onClick={() => setIsSubmitted(false)} className="bg-orange-500 hover:bg-orange-600">
              Submit Another Request
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[500px] bg-gradient-to-r from-green-900/80 to-blue-900/80">
        <div className="absolute inset-0">
          <Image src="/placeholder.svg?height=500&width=1200" alt="Tailor made tours" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Create Your Perfect Sri Lankan Adventure</h1>
            <p className="text-xl text-gray-200 mb-8">
              Design a personalized tour that matches your interests, budget, and travel style. Our experts will craft
              the perfect itinerary just for you.
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <MapPin className="w-4 h-4 mr-2" />
                Choose Your Destinations
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Clock className="w-4 h-4 mr-2" />
                Flexible Duration
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Users className="w-4 h-4 mr-2" />
                Any Group Size
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Creating your perfect Sri Lankan adventure is easy with our simple 3-step process
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Tell Us Your Preferences</h3>
              <p className="text-gray-600">
                Share your interests, budget, travel dates, and dream destinations with us
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Custom Itinerary</h3>
              <p className="text-gray-600">Our experts create a personalized itinerary tailored to your preferences</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Book & Travel</h3>
              <p className="text-gray-600">
                Review, refine, and book your perfect Sri Lankan adventure with confidence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tour Planning Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Plan Your Custom Tour</h2>
              <p className="text-gray-600">
                Fill out the form below and we'll create a personalized itinerary just for you
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number (with country code) *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="country">Country *</Label>
                      <Input
                        id="country"
                        value={formData.country}
                        onChange={(e) => handleInputChange("country", e.target.value)}
                        placeholder="Your country"
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Travel Details */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Travel Details</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <Label htmlFor="duration">Tour Duration *</Label>
                      <Select onValueChange={(value) => handleInputChange("duration", value)} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3-5">3-5 Days</SelectItem>
                          <SelectItem value="6-8">6-8 Days</SelectItem>
                          <SelectItem value="9-12">9-12 Days</SelectItem>
                          <SelectItem value="13-15">13-15 Days</SelectItem>
                          <SelectItem value="16+">16+ Days</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="groupSize">Group Size *</Label>
                      <Select onValueChange={(value) => handleInputChange("groupSize", value)} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Number of travelers" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Solo Traveler</SelectItem>
                          <SelectItem value="2">Couple (2 people)</SelectItem>
                          <SelectItem value="3-4">Small Group (3-4 people)</SelectItem>
                          <SelectItem value="5-8">Medium Group (5-8 people)</SelectItem>
                          <SelectItem value="9+">Large Group (9+ people)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="travelDates">Preferred Travel Dates *</Label>
                      <Input
                        id="travelDates"
                        value={formData.travelDates}
                        onChange={(e) => handleInputChange("travelDates", e.target.value)}
                        placeholder="e.g., March 15-25, 2024"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="budget">Budget Range (per person) *</Label>
                      <Select onValueChange={(value) => handleInputChange("budget", value)} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="500-1000">$500 - $1,000</SelectItem>
                          <SelectItem value="1000-2000">$1,000 - $2,000</SelectItem>
                          <SelectItem value="2000-3000">$2,000 - $3,000</SelectItem>
                          <SelectItem value="3000+">$3,000+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="mb-6">
                    <Label>Accommodation Preference *</Label>
                    <RadioGroup
                      value={formData.accommodation}
                      onValueChange={(value) => handleInputChange("accommodation", value)}
                      className="mt-2"
                      required
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="budget" id="budget" />
                        <Label htmlFor="budget">Budget (Guesthouses, 2-3 star hotels)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="mid-range" id="mid-range" />
                        <Label htmlFor="mid-range">Mid-range (3-4 star hotels)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="luxury" id="luxury" />
                        <Label htmlFor="luxury">Luxury (4-5 star hotels & resorts)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="mixed" id="mixed" />
                        <Label htmlFor="mixed">Mixed (Combination of different types)</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </CardContent>
              </Card>

              {/* Destination Selection */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Choose Your Destinations *</h3>
                  <p className="text-gray-600 mb-6">Select the places you'd like to visit in Sri Lanka</p>
                  <div className="grid md:grid-cols-4 gap-4">
                    {destinations.map((destination) => (
                      <div
                        key={destination.id}
                        className={`relative cursor-pointer rounded-lg overflow-hidden transition-all ${
                          selectedDestinations.includes(destination.id)
                            ? "ring-2 ring-orange-500 transform scale-105"
                            : "hover:scale-105"
                        }`}
                        onClick={() => toggleDestination(destination.id)}
                      >
                        <div className="relative h-32">
                          <Image
                            src={destination.image || "/placeholder.svg"}
                            alt={destination.name}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40"></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center text-white">
                              <h4 className="font-semibold">{destination.name}</h4>
                              <p className="text-xs">{destination.description}</p>
                            </div>
                          </div>
                          {selectedDestinations.includes(destination.id) && (
                            <div className="absolute top-2 right-2">
                              <CheckCircle className="w-6 h-6 text-orange-500 bg-white rounded-full" />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  {selectedDestinations.length === 0 && (
                    <p className="text-red-500 text-sm mt-2">Please select at least one destination</p>
                  )}
                </CardContent>
              </Card>

              {/* Activities & Interests */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Activities & Interests</h3>
                  <p className="text-gray-600 mb-6">What type of experiences are you most interested in?</p>
                  <div className="grid md:grid-cols-3 gap-4">
                    {activities.map((activity) => (
                      <div
                        key={activity.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          selectedActivities.includes(activity.id)
                            ? "border-orange-500 bg-orange-50"
                            : "border-gray-200 hover:border-orange-300"
                        }`}
                        onClick={() => toggleActivity(activity.id)}
                      >
                        <div className="flex items-center space-x-3">
                          <activity.icon
                            className={`w-6 h-6 ${
                              selectedActivities.includes(activity.id) ? "text-orange-500" : "text-gray-400"
                            }`}
                          />
                          <span
                            className={`font-medium ${
                              selectedActivities.includes(activity.id) ? "text-orange-700" : "text-gray-700"
                            }`}
                          >
                            {activity.name}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Special Requests */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Special Requests & Additional Information</h3>
                  <Textarea
                    value={formData.specialRequests}
                    onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                    placeholder="Tell us about any special requirements, dietary restrictions, accessibility needs, or specific experiences you'd like to include..."
                    rows={4}
                  />
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="text-center">
                <Button
                  type="submit"
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-3"
                  disabled={isSubmitting || selectedDestinations.length === 0}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Create My Custom Tour
                    </>
                  )}
                </Button>
                <p className="text-sm text-gray-500 mt-4">
                  We'll get back to you within 24 hours with a personalized itinerary
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Why Choose Custom Tours */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Tailor-Made Tours?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience Sri Lanka exactly the way you want with our personalized approach
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Personalized Experience</h3>
              <p className="text-gray-600">Every detail crafted to match your interests and preferences</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Flexible Timing</h3>
              <p className="text-gray-600">Travel at your own pace with flexible schedules and durations</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Private Groups</h3>
              <p className="text-gray-600">Enjoy intimate experiences with your family and friends only</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Guidance</h3>
              <p className="text-gray-600">Local experts who know the hidden gems and best experiences</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Planning?</h2>
          <p className="text-xl mb-8 text-orange-100 max-w-2xl mx-auto">
            Contact our travel experts today and let's create your perfect Sri Lankan adventure together
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100 px-8">
              Call Us: +94 77 123 4567
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-orange-500 px-8 bg-transparent"
            >
              Email: info@travelerschoice.com
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
