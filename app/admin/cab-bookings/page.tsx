"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, ArrowLeft, Car, MapPin, Clock, DollarSign, Phone, Mail, Eye, Download, Navigation } from "lucide-react"

export default function AdminCabBookings() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const [cabBookings] = useState([
    {
      id: "CB001",
      customerName: "David Brown",
      email: "david.brown@email.com",
      phone: "+1-555-0987",
      pickupLocation: "Bandaranaike International Airport",
      pickupCoords: { lat: 7.1807, lng: 79.8841 },
      dropoffLocation: "Colombo Fort Railway Station",
      dropoffCoords: { lat: 6.9344, lng: 79.8428 },
      vehicleType: "Sedan",
      distance: "32 km",
      duration: "45 minutes",
      fare: 25,
      status: "completed",
      bookingDate: "2024-01-15",
      travelDate: "2024-01-15",
      travelTime: "14:30",
      driverName: "Sunil Perera",
      driverPhone: "+94-77-123-4567",
      specialRequests: "Airport pickup with name board",
      paymentMethod: "Cash",
      createdAt: "2024-01-15T10:30:00Z",
    },
    {
      id: "CB002",
      customerName: "Lisa Garcia",
      email: "lisa.garcia@email.com",
      phone: "+34-91-123-4567",
      pickupLocation: "Kandy City Center",
      pickupCoords: { lat: 7.2906, lng: 80.6337 },
      dropoffLocation: "Sigiriya Rock Fortress",
      dropoffCoords: { lat: 7.957, lng: 80.7603 },
      vehicleType: "SUV",
      distance: "68 km",
      duration: "1 hour 30 minutes",
      fare: 45,
      status: "ongoing",
      bookingDate: "2024-01-15",
      travelDate: "2024-01-15",
      travelTime: "08:00",
      driverName: "Chaminda Silva",
      driverPhone: "+94-77-987-6543",
      specialRequests: "Wait at Sigiriya for 3 hours",
      paymentMethod: "Credit Card",
      createdAt: "2024-01-15T06:45:00Z",
    },
    {
      id: "CB003",
      customerName: "Tom Wilson",
      email: "tom.wilson@email.com",
      phone: "+44-20-9876-5432",
      pickupLocation: "Galle Fort",
      pickupCoords: { lat: 6.0329, lng: 80.2168 },
      dropoffLocation: "Mirissa Beach",
      dropoffCoords: { lat: 5.9487, lng: 80.4585 },
      vehicleType: "Tuk Tuk",
      distance: "25 km",
      duration: "35 minutes",
      fare: 15,
      status: "confirmed",
      bookingDate: "2024-01-14",
      travelDate: "2024-01-16",
      travelTime: "16:00",
      driverName: "Ravi Fernando",
      driverPhone: "+94-77-456-7890",
      specialRequests: "Scenic route preferred",
      paymentMethod: "PayPal",
      createdAt: "2024-01-14T12:20:00Z",
    },
    {
      id: "CB004",
      customerName: "Anna Schmidt",
      email: "anna.schmidt@email.com",
      phone: "+49-30-123-4567",
      pickupLocation: "Ella Railway Station",
      pickupCoords: { lat: 6.8667, lng: 81.05 },
      dropoffLocation: "Nuwara Eliya Town",
      dropoffCoords: { lat: 6.9497, lng: 80.7891 },
      vehicleType: "Van",
      distance: "45 km",
      duration: "1 hour 15 minutes",
      fare: 35,
      status: "confirmed",
      bookingDate: "2024-01-13",
      travelDate: "2024-01-18",
      travelTime: "10:30",
      driverName: "Pradeep Jayasinghe",
      driverPhone: "+94-77-234-5678",
      specialRequests: "Family with 2 children, need child seats",
      paymentMethod: "Bank Transfer",
      createdAt: "2024-01-13T15:10:00Z",
    },
    {
      id: "CB005",
      customerName: "Michael Johnson",
      email: "michael.j@email.com",
      phone: "+1-555-0123",
      pickupLocation: "Colombo Hilton Hotel",
      pickupCoords: { lat: 6.9271, lng: 79.8612 },
      dropoffLocation: "Bandaranaike International Airport",
      dropoffCoords: { lat: 7.1807, lng: 79.8841 },
      vehicleType: "Sedan",
      distance: "32 km",
      duration: "45 minutes",
      fare: 25,
      status: "cancelled",
      bookingDate: "2024-01-12",
      travelDate: "2024-01-14",
      travelTime: "06:00",
      driverName: "Asanka Perera",
      driverPhone: "+94-77-345-6789",
      specialRequests: "Early morning departure",
      paymentMethod: "Credit Card",
      createdAt: "2024-01-12T18:30:00Z",
    },
  ])

  const filteredCabBookings = cabBookings.filter((booking) => {
    const matchesSearch =
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.pickupLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.dropoffLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || booking.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "default"
      case "ongoing":
        return "secondary"
      case "completed":
        return "outline"
      case "cancelled":
        return "destructive"
      default:
        return "outline"
    }
  }

  const totalRevenue = cabBookings.reduce(
    (sum, booking) => (booking.status === "completed" ? sum + booking.fare : sum),
    0,
  )
  const activeRides = cabBookings.filter((b) => b.status === "ongoing").length
  const todayBookings = cabBookings.filter(
    (b) => new Date(b.bookingDate).toDateString() === new Date().toDateString(),
  ).length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link href="/admin">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-gray-900">Cab Bookings</h1>
                <p className="text-gray-600">Manage and track all cab bookings</p>
              </div>
            </div>
            <Button>
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Car className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">{cabBookings.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">${totalRevenue}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Navigation className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Rides</p>
                  <p className="text-2xl font-bold text-gray-900">{activeRides}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Today's Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">{todayBookings}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search by customer name, email, location, or booking ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Cab Bookings List */}
        <div className="space-y-6">
          {filteredCabBookings.map((booking) => (
            <Card key={booking.id}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div>
                      <h3 className="text-lg font-semibold">{booking.customerName}</h3>
                      <p className="text-sm text-gray-600">Booking ID: {booking.id}</p>
                    </div>
                    <Badge variant={getStatusColor(booking.status)}>{booking.status.toUpperCase()}</Badge>
                  </div>
                  <div className="text-right mt-4 lg:mt-0">
                    <p className="text-2xl font-bold">${booking.fare}</p>
                    <p className="text-sm text-gray-600">{booking.vehicleType}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Route</p>
                    <div className="flex items-start text-sm space-x-2">
                      <MapPin className="w-3 h-3 mt-0.5 text-green-600" />
                      <div>
                        <p className="font-medium">{booking.pickupLocation}</p>
                        <p className="text-gray-500">to</p>
                        <p className="font-medium">{booking.dropoffLocation}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Trip Details</p>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center">
                        <Navigation className="w-3 h-3 mr-1" />
                        {booking.distance}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {booking.duration}
                      </div>
                      <p className="text-xs text-gray-500">
                        {new Date(booking.travelDate).toLocaleDateString()} at {booking.travelTime}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Contact</p>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center">
                        <Mail className="w-3 h-3 mr-1" />
                        {booking.email}
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-3 h-3 mr-1" />
                        {booking.phone}
                      </div>
                    </div>
                  </div>
                </div>

                {booking.driverName && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-600">Driver Information</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{booking.driverName}</p>
                        <div className="flex items-center text-sm text-gray-600">
                          <Phone className="w-3 h-3 mr-1" />
                          {booking.driverPhone}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Driver
                      </Button>
                    </div>
                  </div>
                )}

                {booking.specialRequests && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-600">Special Requests</p>
                    <p className="text-sm text-gray-700">{booking.specialRequests}</p>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-600">
                    <p>Payment: {booking.paymentMethod}</p>
                    <p>Booked: {new Date(booking.bookingDate).toLocaleDateString()}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="w-4 h-4 mr-2" />
                      Contact Customer
                    </Button>
                    {booking.status === "ongoing" && (
                      <Button size="sm">
                        <Navigation className="w-4 h-4 mr-2" />
                        Track Live
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCabBookings.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No cab bookings found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
