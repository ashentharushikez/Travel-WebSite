"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import {
  Car,
  CalendarIcon,
  Clock,
  Users,
  Phone,
  Mail,
  Shield,
  CheckCircle,
  ArrowRight,
  Star,
  Wifi,
  Snowflake,
  Music,
  Coffee,
  Navigation,
  Route,
  MapPin,
} from "lucide-react"
import { format } from "date-fns"
import Navbar from "@/components/navbar"
import LocationPicker from "@/components/location-picker"

export default function BookCabPage() {
  const [selectedVehicle, setSelectedVehicle] = useState("")
  const [tripType, setTripType] = useState("one-way")
  const [pickupDate, setPickupDate] = useState<Date>()
  const [pickupTime, setPickupTime] = useState("")
  const [returnDate, setReturnDate] = useState<Date>()
  const [returnTime, setReturnTime] = useState("")
  const [currentStep, setCurrentStep] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [formData, setFormData] = useState({
    pickupLocation: "",
    dropoffLocation: "",
    pickupCoordinates: null as { lat: number; lng: number } | null,
    dropoffCoordinates: null as { lat: number; lng: number } | null,
    passengers: "2",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
    flightNumber: "",
  })

  const vehicles = [
    {
      id: "sedan",
      name: "Economy Sedan",
      description: "Comfortable car for up to 3 passengers",
      passengers: 3,
      luggage: 2,
      price: 45,
      image: "/placeholder.svg?height=200&width=300&text=Economy+Sedan",
      features: ["Air Conditioning", "Professional Driver", "Free WiFi"],
      popular: false,
    },
    {
      id: "suv",
      name: "Premium SUV",
      description: "Spacious SUV for up to 6 passengers",
      passengers: 6,
      luggage: 4,
      price: 65,
      image: "/placeholder.svg?height=200&width=300&text=Premium+SUV",
      features: ["Air Conditioning", "Professional Driver", "Free WiFi", "Leather Seats"],
      popular: true,
    },
    {
      id: "van",
      name: "Luxury Van",
      description: "Large van for up to 8 passengers",
      passengers: 8,
      luggage: 6,
      price: 85,
      image: "/placeholder.svg?height=200&width=300&text=Luxury+Van",
      features: ["Air Conditioning", "Professional Driver", "Free WiFi", "Entertainment System"],
      popular: false,
    },
    {
      id: "luxury",
      name: "Luxury Car",
      description: "Premium luxury vehicle for VIP experience",
      passengers: 3,
      luggage: 2,
      price: 120,
      image: "/placeholder.svg?height=200&width=300&text=Luxury+Car",
      features: ["Air Conditioning", "Professional Driver", "Free WiFi", "Premium Interior", "Refreshments"],
      popular: false,
    },
  ]

  const popularRoutes = [
    {
      from: "Bandaranaike International Airport",
      to: "Colombo City",
      price: 25,
      duration: "45 min",
      distance: "35 km",
    },
    { from: "Bandaranaike International Airport", to: "Kandy", price: 75, duration: "2.5 hours", distance: "116 km" },
    { from: "Bandaranaike International Airport", to: "Galle", price: 85, duration: "2 hours", distance: "119 km" },
    { from: "Colombo City", to: "Kandy", price: 60, duration: "2 hours", distance: "115 km" },
    { from: "Kandy", to: "Ella", price: 45, duration: "1.5 hours", distance: "65 km" },
    { from: "Galle", to: "Mirissa", price: 20, duration: "30 min", distance: "25 km" },
  ]

  const timeSlots = [
    "06:00",
    "06:30",
    "07:00",
    "07:30",
    "08:00",
    "08:30",
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
    "21:30",
    "22:00",
    "22:30",
    "23:00",
    "23:30",
  ]

  const handleLocationChange = (
    field: "pickupLocation" | "dropoffLocation",
    location: string,
    coordinates?: { lat: number; lng: number },
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: location,
      [`${field === "pickupLocation" ? "pickup" : "dropoff"}Coordinates`]: coordinates || null,
    }))
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const selectedVehicleData = vehicles.find((v) => v.id === selectedVehicle)
  const basePrice = selectedVehicleData?.price || 0
  const totalPrice = tripType === "round-trip" ? basePrice * 2 : basePrice

  // Calculate estimated distance and duration based on coordinates or route matching
  const getRouteInfo = () => {
    if (formData.pickupLocation && formData.dropoffLocation) {
      // Try to find matching popular route
      const route = popularRoutes.find(
        (r) =>
          (r.from.toLowerCase().includes(formData.pickupLocation.toLowerCase().split("(")[0].trim()) &&
            r.to.toLowerCase().includes(formData.dropoffLocation.toLowerCase().split("(")[0].trim())) ||
          (r.to.toLowerCase().includes(formData.pickupLocation.toLowerCase().split("(")[0].trim()) &&
            r.from.toLowerCase().includes(formData.dropoffLocation.toLowerCase().split("(")[0].trim())),
      )

      if (route) {
        return route
      }

      // If coordinates are available, calculate approximate distance
      if (formData.pickupCoordinates && formData.dropoffCoordinates) {
        const distance = calculateDistance(
          formData.pickupCoordinates.lat,
          formData.pickupCoordinates.lng,
          formData.dropoffCoordinates.lat,
          formData.dropoffCoordinates.lng,
        )
        const estimatedDuration = Math.round(distance * 1.5) // Rough estimate: 1.5 minutes per km
        const estimatedPrice = Math.max(15, Math.round(distance * 0.8)) // Rough estimate: $0.8 per km, minimum $15

        return {
          distance: `${distance} km`,
          duration: `${Math.floor(estimatedDuration / 60)}h ${estimatedDuration % 60}m`,
          price: estimatedPrice,
        }
      }

      return { duration: "Calculating...", distance: "Calculating...", price: basePrice }
    }
    return null
  }

  // Haversine formula to calculate distance between two coordinates
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371 // Earth's radius in kilometers
    const dLat = ((lat2 - lat1) * Math.PI) / 180
    const dLng = ((lng2 - lng1) * Math.PI) / 180
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return Math.round(R * c)
  }

  const handleBooking = () => {
    const routeInfo = getRouteInfo()

    // Create booking object
    const bookingData = {
      id: `CB${Date.now()}`,
      customerName: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      pickupLocation: formData.pickupLocation,
      pickupCoordinates: formData.pickupCoordinates,
      dropoffLocation: formData.dropoffLocation,
      dropoffCoordinates: formData.dropoffCoordinates,
      vehicleType: selectedVehicleData?.name || "",
      vehicleId: selectedVehicle,
      tripType,
      passengers: formData.passengers,
      pickupDate: pickupDate?.toISOString(),
      pickupTime,
      returnDate: returnDate?.toISOString(),
      returnTime,
      distance: routeInfo?.distance || "N/A",
      duration: routeInfo?.duration || "N/A",
      fare: totalPrice,
      status: "pending",
      bookingDate: new Date().toISOString(),
      specialRequests: formData.specialRequests,
      flightNumber: formData.flightNumber,
      paymentMethod,
      createdAt: new Date().toISOString(),
    }

    // Store booking in localStorage
    const existingOrders = JSON.parse(localStorage.getItem("cabOrders") || "[]")
    existingOrders.push(bookingData)
    localStorage.setItem("cabOrders", JSON.stringify(existingOrders))

    // Send WhatsApp notification to admin
    const adminMessage = `*New Cab Booking Received!*%0A%0A*Booking ID:* ${bookingData.id}%0A*Customer:* ${bookingData.customerName}%0A*Phone:* ${bookingData.phone}%0A*Email:* ${bookingData.email}%0A%0A*Trip Details:*%0A*From:* ${bookingData.pickupLocation}%0A*To:* ${bookingData.dropoffLocation}%0A*Date:* ${pickupDate ? format(pickupDate, "MMM dd, yyyy") : "N/A"} at ${pickupTime}%0A*Vehicle:* ${bookingData.vehicleType}%0A*Passengers:* ${bookingData.passengers}%0A*Trip Type:* ${bookingData.tripType}%0A*Total Fare:* $${bookingData.fare}%0A%0A*Special Requests:* ${bookingData.specialRequests || "None"}%0A*Flight Number:* ${bookingData.flightNumber || "N/A"}%0A%0APlease confirm this booking in the admin panel.`

    // Send customer confirmation message
    const customerMessage = `*Cab Booking Confirmation*%0A%0AHello ${bookingData.customerName}!%0A%0AYour cab booking has been received successfully.%0A%0A*Booking ID:* ${bookingData.id}%0A*From:* ${bookingData.pickupLocation}%0A*To:* ${bookingData.dropoffLocation}%0A*Date:* ${pickupDate ? format(pickupDate, "MMM dd, yyyy") : "N/A"} at ${pickupTime}%0A*Vehicle:* ${bookingData.vehicleType}%0A*Total:* $${bookingData.fare}%0A%0AWe will confirm your booking shortly and send you GPS tracking details.%0A%0AThank you for choosing our service!`

    // Open WhatsApp for admin notification
    window.open(`https://wa.me/94771234567?text=${adminMessage}`, "_blank")

    // Show success message
    alert(`Cab booked successfully! 
    
Booking ID: ${bookingData.id}
You will receive GPS tracking details via SMS and email once confirmed.

A WhatsApp message has been sent to our team for confirmation.`)
  }

  const routeInfo = getRouteInfo()

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-yellow-600/90 to-orange-600/90">
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=400&width=1200&text=Book+Your+Cab"
            alt="Book a cab"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl text-white">
            <h1 className="text-5xl font-bold mb-4">Book Your Cab</h1>
            <p className="text-xl text-gray-200 mb-6">
              Reliable, comfortable, and affordable transportation across Sri Lanka with GPS tracking and live location
              sharing
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Shield className="w-4 h-4 mr-2" />
                Safe & Secure
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Clock className="w-4 h-4 mr-2" />
                24/7 Available
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Navigation className="w-4 h-4 mr-2" />
                GPS Tracking
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Star className="w-4 h-4 mr-2" />
                Professional Drivers
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-center space-x-8">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold ${
                      currentStep >= step ? "bg-yellow-500 text-black" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {currentStep > step ? <CheckCircle className="w-6 h-6" /> : step}
                  </div>
                  <span className={`ml-2 font-medium ${currentStep >= step ? "text-yellow-600" : "text-gray-600"}`}>
                    {step === 1 && "Trip Details"}
                    {step === 2 && "Vehicle Selection"}
                    {step === 3 && "Booking Info"}
                  </span>
                  {step < 3 && (
                    <div className={`w-16 h-0.5 ml-4 ${currentStep > step ? "bg-yellow-500" : "bg-gray-200"}`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Booking Form */}
            <div className="lg:col-span-3">
              {/* Step 1: Trip Details */}
              {currentStep === 1 && (
                <Card>
                  <CardContent className="p-8">
                    <h2 className="text-3xl font-bold mb-8">Trip Details</h2>

                    {/* Trip Type */}
                    <div className="mb-8">
                      <Label className="text-lg font-semibold mb-4 block">Trip Type</Label>
                      <RadioGroup value={tripType} onValueChange={setTripType} className="flex space-x-6">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="one-way" id="one-way" />
                          <Label htmlFor="one-way" className="text-lg">
                            One Way
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="round-trip" id="round-trip" />
                          <Label htmlFor="round-trip" className="text-lg">
                            Round Trip
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Locations with Map Integration */}
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div>
                        <Label className="text-lg font-semibold mb-2 block">Pickup Location *</Label>
                        <LocationPicker
                          label="Pickup Location"
                          value={formData.pickupLocation}
                          onChange={(location, coordinates) =>
                            handleLocationChange("pickupLocation", location, coordinates)
                          }
                          placeholder="Select pickup location"
                        />
                      </div>
                      <div>
                        <Label className="text-lg font-semibold mb-2 block">Drop-off Location *</Label>
                        <LocationPicker
                          label="Drop-off Location"
                          value={formData.dropoffLocation}
                          onChange={(location, coordinates) =>
                            handleLocationChange("dropoffLocation", location, coordinates)
                          }
                          placeholder="Select drop-off location"
                        />
                      </div>
                    </div>

                    {/* Route Information */}
                    {routeInfo && formData.pickupLocation && formData.dropoffLocation && (
                      <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                        <div className="flex items-center mb-4">
                          <Route className="w-6 h-6 text-blue-600 mr-3" />
                          <h3 className="text-xl font-bold text-blue-800">Route Information</h3>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                          <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                            <MapPin className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                            <p className="text-sm text-blue-600 font-medium">Distance</p>
                            <p className="text-xl font-bold text-blue-800">{routeInfo.distance}</p>
                          </div>
                          <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                            <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
                            <p className="text-sm text-green-600 font-medium">Duration</p>
                            <p className="text-xl font-bold text-green-800">{routeInfo.duration}</p>
                          </div>
                          <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                            <Car className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                            <p className="text-sm text-yellow-600 font-medium">Estimated Fare</p>
                            <p className="text-xl font-bold text-yellow-800">${routeInfo.price}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Date and Time */}
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div>
                        <Label className="text-lg font-semibold">Pickup Date *</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className="w-full justify-start text-left font-normal mt-2 h-12 text-lg bg-white"
                            >
                              <CalendarIcon className="mr-2 h-5 w-5" />
                              {pickupDate ? format(pickupDate, "PPP") : "Select date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={pickupDate} onSelect={setPickupDate} initialFocus />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div>
                        <Label className="text-lg font-semibold">Pickup Time *</Label>
                        <Select value={pickupTime} onValueChange={setPickupTime}>
                          <SelectTrigger className="mt-2 h-12 text-lg">
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            {timeSlots.map((time) => (
                              <SelectItem key={time} value={time}>
                                {time}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Return Date/Time for Round Trip */}
                    {tripType === "round-trip" && (
                      <div className="grid md:grid-cols-2 gap-6 mb-8">
                        <div>
                          <Label className="text-lg font-semibold">Return Date *</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full justify-start text-left font-normal mt-2 h-12 text-lg bg-white"
                              >
                                <CalendarIcon className="mr-2 h-5 w-5" />
                                {returnDate ? format(returnDate, "PPP") : "Select return date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar mode="single" selected={returnDate} onSelect={setReturnDate} initialFocus />
                            </PopoverContent>
                          </Popover>
                        </div>
                        <div>
                          <Label className="text-lg font-semibold">Return Time *</Label>
                          <Select value={returnTime} onValueChange={setReturnTime}>
                            <SelectTrigger className="mt-2 h-12 text-lg">
                              <SelectValue placeholder="Select return time" />
                            </SelectTrigger>
                            <SelectContent>
                              {timeSlots.map((time) => (
                                <SelectItem key={time} value={time}>
                                  {time}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}

                    {/* Passengers */}
                    <div className="mb-8">
                      <Label className="text-lg font-semibold">Number of Passengers *</Label>
                      <Select
                        value={formData.passengers}
                        onValueChange={(value) => handleInputChange("passengers", value)}
                      >
                        <SelectTrigger className="mt-2 h-12 text-lg max-w-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} Passenger{num > 1 ? "s" : ""}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Flight Number (Optional) */}
                    <div className="mb-8">
                      <Label htmlFor="flight" className="text-lg font-semibold">
                        Flight Number (Optional)
                      </Label>
                      <Input
                        id="flight"
                        value={formData.flightNumber}
                        onChange={(e) => handleInputChange("flightNumber", e.target.value)}
                        placeholder="e.g., UL123"
                        className="mt-2 h-12 text-lg"
                      />
                      <p className="text-sm text-gray-600 mt-1">For airport pickups - we'll track your flight</p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 2: Vehicle Selection */}
              {currentStep === 2 && (
                <Card>
                  <CardContent className="p-8">
                    <h2 className="text-3xl font-bold mb-8">Choose Your Vehicle</h2>

                    <div className="grid gap-6">
                      {vehicles.map((vehicle) => (
                        <div
                          key={vehicle.id}
                          className={`relative p-6 border-2 rounded-xl cursor-pointer transition-all ${
                            selectedVehicle === vehicle.id
                              ? "border-yellow-500 bg-yellow-50"
                              : "border-gray-200 hover:border-yellow-300 bg-white"
                          }`}
                          onClick={() => setSelectedVehicle(vehicle.id)}
                        >
                          {vehicle.popular && (
                            <Badge className="absolute -top-3 left-6 bg-yellow-500 text-black font-bold">
                              Most Popular
                            </Badge>
                          )}

                          <div className="grid md:grid-cols-4 gap-6 items-center">
                            <div className="relative h-32">
                              <Image
                                src={vehicle.image || "/placeholder.svg"}
                                alt={vehicle.name}
                                fill
                                className="object-cover rounded-lg"
                              />
                            </div>

                            <div className="md:col-span-2">
                              <h3 className="text-xl font-bold mb-2">{vehicle.name}</h3>
                              <p className="text-gray-600 mb-3">{vehicle.description}</p>

                              <div className="flex items-center space-x-4 mb-3">
                                <div className="flex items-center">
                                  <Users className="w-4 h-4 mr-1 text-gray-500" />
                                  <span className="text-sm">{vehicle.passengers} passengers</span>
                                </div>
                                <div className="flex items-center">
                                  <Car className="w-4 h-4 mr-1 text-gray-500" />
                                  <span className="text-sm">{vehicle.luggage} luggage</span>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-2">
                                {vehicle.features.map((feature, index) => (
                                  <div key={index} className="flex items-center text-xs bg-gray-100 px-2 py-1 rounded">
                                    {feature === "Air Conditioning" && <Snowflake className="w-3 h-3 mr-1" />}
                                    {feature === "Free WiFi" && <Wifi className="w-3 h-3 mr-1" />}
                                    {feature === "Entertainment System" && <Music className="w-3 h-3 mr-1" />}
                                    {feature === "Refreshments" && <Coffee className="w-3 h-3 mr-1" />}
                                    <span>{feature}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="text-right">
                              <div className="text-3xl font-bold text-yellow-600">${vehicle.price}</div>
                              <div className="text-sm text-gray-500">per trip</div>
                              {tripType === "round-trip" && (
                                <div className="text-lg font-semibold text-green-600 mt-1">
                                  ${vehicle.price * 2} round trip
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 3: Booking Information */}
              {currentStep === 3 && (
                <Card>
                  <CardContent className="p-8">
                    <h2 className="text-3xl font-bold mb-8">Booking Information</h2>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <Label htmlFor="firstName" className="text-lg font-semibold">
                          First Name *
                        </Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          placeholder="Your first name"
                          className="mt-2 h-12 text-lg"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-lg font-semibold">
                          Last Name *
                        </Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          placeholder="Your last name"
                          className="mt-2 h-12 text-lg"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <Label htmlFor="email" className="text-lg font-semibold">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="your.email@example.com"
                          className="mt-2 h-12 text-lg"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-lg font-semibold">
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="+94 77 123 4567"
                          className="mt-2 h-12 text-lg"
                        />
                      </div>
                    </div>

                    <div className="mb-8">
                      <Label htmlFor="requests" className="text-lg font-semibold">
                        Special Requests
                      </Label>
                      <Textarea
                        id="requests"
                        value={formData.specialRequests}
                        onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                        placeholder="Any special requirements or requests..."
                        rows={4}
                        className="mt-2 text-lg"
                      />
                    </div>

                    {/* Booking Summary */}
                    <div className="bg-gray-50 p-6 rounded-xl mb-8">
                      <h3 className="text-xl font-bold mb-4">Booking Summary</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <span>Route:</span>
                          <span className="font-semibold text-right max-w-xs">
                            {formData.pickupLocation || "Pickup"} → {formData.dropoffLocation || "Drop-off"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Date & Time:</span>
                          <span className="font-semibold">
                            {pickupDate ? format(pickupDate, "MMM dd, yyyy") : "Date"} at {pickupTime || "Time"}
                          </span>
                        </div>
                        {tripType === "round-trip" && (
                          <div className="flex justify-between">
                            <span>Return:</span>
                            <span className="font-semibold">
                              {returnDate ? format(returnDate, "MMM dd, yyyy") : "Date"} at {returnTime || "Time"}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Vehicle:</span>
                          <span className="font-semibold">{selectedVehicleData?.name || "Not selected"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Passengers:</span>
                          <span className="font-semibold">{formData.passengers}</span>
                        </div>
                        {routeInfo && (
                          <div className="flex justify-between">
                            <span>Distance:</span>
                            <span className="font-semibold">{routeInfo.distance}</span>
                          </div>
                        )}
                        <div className="border-t pt-3 mt-4">
                          <div className="flex justify-between text-xl font-bold">
                            <span>Total:</span>
                            <span className="text-yellow-600">${totalPrice}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Payment Section */}
                    <div className="border-t pt-8">
                      <h3 className="text-xl font-bold mb-4">Payment Method</h3>
                      <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                        <div className="flex items-center space-x-2 p-4 border rounded-lg">
                          <RadioGroupItem value="cash" id="cash" />
                          <Label htmlFor="cash" className="flex-1">
                            <div className="font-semibold">Pay Cash to Driver</div>
                            <div className="text-sm text-gray-600">Pay directly to the driver upon arrival</div>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg">
                          <RadioGroupItem value="card" id="card" />
                          <Label htmlFor="card" className="flex-1">
                            <div className="font-semibold">Credit/Debit Card</div>
                            <div className="text-sm text-gray-600">Secure online payment</div>
                          </Label>
                        </div>
                      </RadioGroup>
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
                  className="px-8 py-3 text-lg bg-white"
                >
                  Previous
                </Button>
                <Button
                  onClick={currentStep === 3 ? handleBooking : nextStep}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 text-lg font-semibold"
                  disabled={
                    (currentStep === 1 &&
                      (!formData.pickupLocation || !formData.dropoffLocation || !pickupDate || !pickupTime)) ||
                    (currentStep === 2 && !selectedVehicle) ||
                    (currentStep === 3 &&
                      (!formData.firstName || !formData.lastName || !formData.email || !formData.phone))
                  }
                >
                  {currentStep === 3 ? "Book Now" : "Continue"}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Popular Routes */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Popular Routes</h3>
                  <div className="space-y-3">
                    {popularRoutes.map((route, index) => (
                      <div
                        key={index}
                        className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-yellow-50 transition-colors"
                        onClick={() => {
                          handleLocationChange("pickupLocation", route.from)
                          handleLocationChange("dropoffLocation", route.to)
                        }}
                      >
                        <div className="font-semibold text-sm">
                          {route.from} → {route.to}
                        </div>
                        <div className="flex justify-between text-xs text-gray-600 mt-1">
                          <span>{route.duration}</span>
                          <span className="font-semibold text-yellow-600">From ${route.price}</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{route.distance}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Contact Support */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Need Help?</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Phone className="w-5 h-5 mr-3 text-yellow-500" />
                      <div>
                        <p className="font-semibold">+94 77 123 4567</p>
                        <p className="text-sm text-gray-600">24/7 Support</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="w-5 h-5 mr-3 text-yellow-500" />
                      <div>
                        <p className="font-semibold">cabs@travelerschoicetoceylon.com</p>
                        <p className="text-sm text-gray-600">Quick Response</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                    <div className="flex items-start">
                      <Navigation className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                      <div>
                        <p className="font-semibold text-yellow-800">GPS Tracking</p>
                        <p className="text-sm text-yellow-700">
                          Track your ride in real-time and share your location with family
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-green-50 rounded-lg">
                    <div className="flex items-start">
                      <Shield className="w-5 h-5 text-green-600 mr-2 mt-0.5" />
                      <div>
                        <p className="font-semibold text-green-800">Safe & Reliable</p>
                        <p className="text-sm text-green-700">
                          All drivers are licensed and vehicles are regularly maintained
                        </p>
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
