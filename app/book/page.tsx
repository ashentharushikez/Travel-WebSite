"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Clock, Phone, Mail, CreditCard, Shield, CheckCircle, Plus, Minus, Info } from "lucide-react"
import { format } from "date-fns"
import Navbar from "@/components/navbar"

export default function BookingPage() {
  const [selectedPackage, setSelectedPackage] = useState("")
  const [selectedDestination, setSelectedDestination] = useState("")
  const [bookingType, setBookingType] = useState("package")
  const [travelers, setTravelers] = useState({ adults: 2, children: 0, infants: 0 })
  const [checkInDate, setCheckInDate] = useState<Date>()
  const [checkOutDate, setCheckOutDate] = useState<Date>()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    accommodation: "",
    specialRequests: "",
    emergencyContact: "",
    emergencyPhone: "",
  })

  const packages = [
    {
      id: "sri-lanka-at-a-glance",
      name: "Sri Lanka At A Glance",
      duration: "8 Days / 7 Nights",
      price: 670,
      originalPrice: 805,
      discount: 20,
    },
    {
      id: "sri-lanka-highlights",
      name: "Sri Lanka Highlights",
      duration: "17 Days / 16 Nights",
      price: 1399,
      originalPrice: 1637,
      discount: 17,
    },
    {
      id: "ceylon-hill-country",
      name: "Ceylon Hill Country Tour",
      duration: "7 Days / 6 Nights",
      price: 590,
      originalPrice: 750,
      discount: 28,
    },
    {
      id: "golden-beach-holiday",
      name: "Golden Beach Holiday",
      duration: "10 Days / 9 Nights",
      price: 999,
      originalPrice: 1199,
      discount: 17,
    },
    {
      id: "colombo-city-tour",
      name: "Colombo City Tour",
      duration: "1 Day",
      price: 60,
      originalPrice: 75,
      discount: 22,
    },
  ]

  const destinations = [
    { id: "colombo", name: "Colombo", attractions: 12, estimatedDays: "2-3 days" },
    { id: "kandy", name: "Kandy", attractions: 9, estimatedDays: "2-3 days" },
    { id: "sigiriya", name: "Sigiriya", attractions: 8, estimatedDays: "1-2 days" },
    { id: "galle", name: "Galle", attractions: 9, estimatedDays: "1-2 days" },
    { id: "mirissa", name: "Mirissa", attractions: 9, estimatedDays: "2-3 days" },
  ]

  const updateTravelers = (type: string, increment: boolean) => {
    setTravelers((prev) => ({
      ...prev,
      [type]: increment ? prev[type as keyof typeof prev] + 1 : Math.max(0, prev[type as keyof typeof prev] - 1),
    }))
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const getTotalPrice = () => {
    if (bookingType === "package" && selectedPackage) {
      const pkg = packages.find((p) => p.id === selectedPackage)
      return pkg ? pkg.price * travelers.adults + pkg.price * 0.5 * travelers.children : 0
    }
    return 0
  }

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const selectedPkg = packages.find((p) => p.id === selectedPackage)
  const selectedDest = destinations.find((d) => d.id === selectedDestination)

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-green-900/80 to-blue-900/80">
        <div className="absolute inset-0">
          <Image src="/placeholder.svg?height=400&width=1200" alt="Book your trip" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl font-bold mb-4">Book Your Sri Lankan Adventure</h1>
            <p className="text-xl text-gray-200">
              Secure your dream vacation with our easy booking process and flexible payment options
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-center space-x-8">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      currentStep >= step ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {currentStep > step ? <CheckCircle className="w-6 h-6" /> : step}
                  </div>
                  <span className={`ml-2 font-medium ${currentStep >= step ? "text-orange-500" : "text-gray-600"}`}>
                    {step === 1 && "Select"}
                    {step === 2 && "Details"}
                    {step === 3 && "Review"}
                    {step === 4 && "Payment"}
                  </span>
                  {step < 4 && (
                    <div className={`w-16 h-0.5 ml-4 ${currentStep > step ? "bg-orange-500" : "bg-gray-200"}`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Booking Form */}
            <div className="lg:col-span-2">
              {/* Step 1: Selection */}
              {currentStep === 1 && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-6">What would you like to book?</h2>

                    <RadioGroup value={bookingType} onValueChange={setBookingType} className="mb-6">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="package" id="package" />
                        <Label htmlFor="package" className="text-lg">
                          Tour Package
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="destination" id="destination" />
                        <Label htmlFor="destination" className="text-lg">
                          Custom Destination
                        </Label>
                      </div>
                    </RadioGroup>

                    {bookingType === "package" && (
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Select a Package</h3>
                        <div className="grid gap-4">
                          {packages.map((pkg) => (
                            <div
                              key={pkg.id}
                              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                                selectedPackage === pkg.id
                                  ? "border-orange-500 bg-orange-50"
                                  : "border-gray-200 hover:border-orange-300"
                              }`}
                              onClick={() => setSelectedPackage(pkg.id)}
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-semibold text-lg">{pkg.name}</h4>
                                  <div className="flex items-center text-gray-600 mt-1">
                                    <Clock className="w-4 h-4 mr-1" />
                                    <span className="text-sm">{pkg.duration}</span>
                                  </div>
                                </div>
                                <div className="text-right">
                                  {pkg.discount > 0 && (
                                    <Badge className="bg-red-100 text-red-600 mb-1">{pkg.discount}% OFF</Badge>
                                  )}
                                  <div className="flex items-center space-x-2">
                                    {pkg.originalPrice > pkg.price && (
                                      <span className="text-gray-400 line-through">${pkg.originalPrice}</span>
                                    )}
                                    <span className="text-xl font-bold text-orange-500">${pkg.price}</span>
                                  </div>
                                  <p className="text-sm text-gray-500">per person</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {bookingType === "destination" && (
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Select Destinations</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                          {destinations.map((dest) => (
                            <div
                              key={dest.id}
                              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                                selectedDestination === dest.id
                                  ? "border-orange-500 bg-orange-50"
                                  : "border-gray-200 hover:border-orange-300"
                              }`}
                              onClick={() => setSelectedDestination(dest.id)}
                            >
                              <h4 className="font-semibold">{dest.name}</h4>
                              <p className="text-sm text-gray-600">{dest.attractions} attractions</p>
                              <p className="text-sm text-gray-600">{dest.estimatedDays}</p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                          <div className="flex items-start">
                            <Info className="w-5 h-5 text-blue-500 mr-2 mt-0.5" />
                            <p className="text-sm text-blue-700">
                              Custom destination bookings will be reviewed by our team, and we'll contact you with a
                              personalized itinerary and pricing.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Travelers Selection */}
                    <div className="mt-8">
                      <h3 className="text-xl font-semibold mb-4">Number of Travelers</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <p className="font-medium">Adults</p>
                            <p className="text-sm text-gray-600">Age 12+</p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateTravelers("adults", false)}
                              disabled={travelers.adults <= 1}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="w-8 text-center font-semibold">{travelers.adults}</span>
                            <Button variant="outline" size="sm" onClick={() => updateTravelers("adults", true)}>
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <p className="font-medium">Children</p>
                            <p className="text-sm text-gray-600">Age 2-11</p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateTravelers("children", false)}
                              disabled={travelers.children <= 0}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="w-8 text-center font-semibold">{travelers.children}</span>
                            <Button variant="outline" size="sm" onClick={() => updateTravelers("children", true)}>
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <p className="font-medium">Infants</p>
                            <p className="text-sm text-gray-600">Under 2</p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateTravelers("infants", false)}
                              disabled={travelers.infants <= 0}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="w-8 text-center font-semibold">{travelers.infants}</span>
                            <Button variant="outline" size="sm" onClick={() => updateTravelers("infants", true)}>
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Travel Dates */}
                    <div className="mt-8">
                      <h3 className="text-xl font-semibold mb-4">Travel Dates</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label>Check-in Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full justify-start text-left font-normal mt-1 bg-transparent"
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {checkInDate ? format(checkInDate, "PPP") : "Select date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar mode="single" selected={checkInDate} onSelect={setCheckInDate} initialFocus />
                            </PopoverContent>
                          </Popover>
                        </div>

                        <div>
                          <Label>Check-out Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full justify-start text-left font-normal mt-1 bg-transparent"
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {checkOutDate ? format(checkOutDate, "PPP") : "Select date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar mode="single" selected={checkOutDate} onSelect={setCheckOutDate} initialFocus />
                            </PopoverContent>
                          </Popover>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 2: Personal Details */}
              {currentStep === 2 && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Personal Details</h2>

                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          placeholder="Your first name"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          placeholder="Your last name"
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="your.email@example.com"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="+1 (555) 123-4567"
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div className="mb-6">
                      <Label htmlFor="country">Country of Residence *</Label>
                      <Input
                        id="country"
                        value={formData.country}
                        onChange={(e) => handleInputChange("country", e.target.value)}
                        placeholder="Your country"
                        className="mt-1"
                      />
                    </div>

                    {bookingType === "package" && (
                      <div className="mb-6">
                        <Label>Accommodation Preference</Label>
                        <RadioGroup
                          value={formData.accommodation}
                          onValueChange={(value) => handleInputChange("accommodation", value)}
                          className="mt-2"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="budget" id="budget" />
                            <Label htmlFor="budget">Budget (2-3 star hotels)</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="mid-range" id="mid-range" />
                            <Label htmlFor="mid-range">Mid-range (3-4 star hotels)</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="luxury" id="luxury" />
                            <Label htmlFor="luxury">Luxury (4-5 star hotels & resorts)</Label>
                          </div>
                        </RadioGroup>
                      </div>
                    )}

                    <div className="mb-6">
                      <Label htmlFor="emergencyContact">Emergency Contact Name</Label>
                      <Input
                        id="emergencyContact"
                        value={formData.emergencyContact}
                        onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
                        placeholder="Emergency contact person"
                        className="mt-1"
                      />
                    </div>

                    <div className="mb-6">
                      <Label htmlFor="emergencyPhone">Emergency Contact Phone</Label>
                      <Input
                        id="emergencyPhone"
                        value={formData.emergencyPhone}
                        onChange={(e) => handleInputChange("emergencyPhone", e.target.value)}
                        placeholder="Emergency contact phone"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="specialRequests">Special Requests</Label>
                      <Textarea
                        id="specialRequests"
                        value={formData.specialRequests}
                        onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                        placeholder="Any special requirements, dietary restrictions, or requests..."
                        rows={4}
                        className="mt-1"
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 3: Review */}
              {currentStep === 3 && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Review Your Booking</h2>

                    {bookingType === "package" && selectedPkg && (
                      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                        <h3 className="font-semibold text-lg mb-2">{selectedPkg.name}</h3>
                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <p>
                              <span className="font-medium">Duration:</span> {selectedPkg.duration}
                            </p>
                            <p>
                              <span className="font-medium">Travelers:</span> {travelers.adults} Adults,{" "}
                              {travelers.children} Children, {travelers.infants} Infants
                            </p>
                          </div>
                          <div>
                            <p>
                              <span className="font-medium">Check-in:</span>{" "}
                              {checkInDate ? format(checkInDate, "PPP") : "Not selected"}
                            </p>
                            <p>
                              <span className="font-medium">Check-out:</span>{" "}
                              {checkOutDate ? format(checkOutDate, "PPP") : "Not selected"}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {bookingType === "destination" && selectedDest && (
                      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                        <h3 className="font-semibold text-lg mb-2">Custom Trip to {selectedDest.name}</h3>
                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <p>
                              <span className="font-medium">Destination:</span> {selectedDest.name}
                            </p>
                            <p>
                              <span className="font-medium">Travelers:</span> {travelers.adults} Adults,{" "}
                              {travelers.children} Children, {travelers.infants} Infants
                            </p>
                          </div>
                          <div>
                            <p>
                              <span className="font-medium">Check-in:</span>{" "}
                              {checkInDate ? format(checkInDate, "PPP") : "Not selected"}
                            </p>
                            <p>
                              <span className="font-medium">Check-out:</span>{" "}
                              {checkOutDate ? format(checkOutDate, "PPP") : "Not selected"}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                      <h3 className="font-semibold text-lg mb-2">Contact Information</h3>
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p>
                            <span className="font-medium">Name:</span> {formData.firstName} {formData.lastName}
                          </p>
                          <p>
                            <span className="font-medium">Email:</span> {formData.email}
                          </p>
                          <p>
                            <span className="font-medium">Phone:</span> {formData.phone}
                          </p>
                        </div>
                        <div>
                          <p>
                            <span className="font-medium">Country:</span> {formData.country}
                          </p>
                          {formData.accommodation && (
                            <p>
                              <span className="font-medium">Accommodation:</span> {formData.accommodation}
                            </p>
                          )}
                        </div>
                      </div>
                      {formData.specialRequests && (
                        <div className="mt-2">
                          <p>
                            <span className="font-medium">Special Requests:</span> {formData.specialRequests}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-2 mb-4">
                      <Checkbox id="terms" />
                      <Label htmlFor="terms" className="text-sm">
                        I agree to the{" "}
                        <a href="#" className="text-orange-500 hover:underline">
                          Terms and Conditions
                        </a>{" "}
                        and{" "}
                        <a href="#" className="text-orange-500 hover:underline">
                          Privacy Policy
                        </a>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox id="newsletter" />
                      <Label htmlFor="newsletter" className="text-sm">
                        Subscribe to our newsletter for travel tips and special offers
                      </Label>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 4: Payment */}
              {currentStep === 4 && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Payment Information</h2>

                    <div className="mb-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Shield className="w-5 h-5 text-green-500" />
                          <span className="text-sm text-gray-600">Secure Payment</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CreditCard className="w-5 h-5 text-blue-500" />
                          <span className="text-sm text-gray-600">SSL Encrypted</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <Label htmlFor="cardName">Cardholder Name</Label>
                        <Input id="cardName" placeholder="Name on card" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input id="cardNumber" placeholder="1234 5678 9012 3456" className="mt-1" />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div>
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input id="expiry" placeholder="MM/YY" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" placeholder="123" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="zip">ZIP Code</Label>
                        <Input id="zip" placeholder="12345" className="mt-1" />
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <p className="text-sm text-green-700">
                          Your payment is protected by 256-bit SSL encryption and our secure payment partners.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="px-8 bg-transparent"
                >
                  Previous
                </Button>
                <Button
                  onClick={currentStep === 4 ? () => alert("Booking submitted!") : nextStep}
                  className="bg-orange-500 hover:bg-orange-600 px-8"
                  disabled={
                    (currentStep === 1 && !selectedPackage && !selectedDestination) ||
                    (currentStep === 2 &&
                      (!formData.firstName || !formData.lastName || !formData.email || !formData.phone))
                  }
                >
                  {currentStep === 4 ? "Complete Booking" : "Next"}
                </Button>
              </div>
            </div>

            {/* Booking Summary Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Booking Summary</h3>

                  {bookingType === "package" && selectedPkg ? (
                    <div>
                      <div className="mb-4">
                        <h4 className="font-semibold">{selectedPkg.name}</h4>
                        <p className="text-sm text-gray-600">{selectedPkg.duration}</p>
                        {selectedPkg.discount > 0 && (
                          <Badge className="bg-red-100 text-red-600 mt-1">{selectedPkg.discount}% OFF</Badge>
                        )}
                      </div>

                      <div className="space-y-2 mb-4 text-sm">
                        <div className="flex justify-between">
                          <span>Adults ({travelers.adults})</span>
                          <span>${selectedPkg.price * travelers.adults}</span>
                        </div>
                        {travelers.children > 0 && (
                          <div className="flex justify-between">
                            <span>Children ({travelers.children})</span>
                            <span>${Math.round(selectedPkg.price * 0.5 * travelers.children)}</span>
                          </div>
                        )}
                        {travelers.infants > 0 && (
                          <div className="flex justify-between">
                            <span>Infants ({travelers.infants})</span>
                            <span>Free</span>
                          </div>
                        )}
                      </div>

                      <div className="border-t pt-4">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-lg">Total</span>
                          <span className="font-bold text-xl text-orange-500">${getTotalPrice()}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">*Final price may vary based on availability</p>
                      </div>
                    </div>
                  ) : bookingType === "destination" && selectedDest ? (
                    <div>
                      <div className="mb-4">
                        <h4 className="font-semibold">Custom Trip to {selectedDest.name}</h4>
                        <p className="text-sm text-gray-600">{selectedDest.estimatedDays}</p>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-700">
                          Custom pricing will be provided after our team reviews your requirements.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-gray-500">
                      <p>Select a package or destination to see pricing</p>
                    </div>
                  )}

                  <div className="mt-6 pt-6 border-t">
                    <h4 className="font-semibold mb-3">Need Help?</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2 text-orange-500" />
                        <span>+94 77 123 4567</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-2 text-orange-500" />
                        <span>info@travelerschoicetoceylon.com</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
