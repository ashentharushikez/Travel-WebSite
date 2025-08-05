"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, ArrowLeft, Calendar, Users, DollarSign, Phone, Mail, Eye, Download } from "lucide-react"

export default function AdminBookings() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const [bookings] = useState([
    {
      id: "BK001",
      customerName: "John Smith",
      email: "john.smith@email.com",
      phone: "+1-555-0123",
      packageName: "Sri Lanka at a Glance",
      packageId: 1,
      travelers: 2,
      adults: 2,
      children: 0,
      totalAmount: 670,
      paidAmount: 670,
      status: "confirmed",
      bookingDate: "2024-01-15",
      travelDate: "2024-02-15",
      duration: "8 Days / 7 Nights",
      specialRequests: "Vegetarian meals preferred",
      paymentMethod: "Credit Card",
      createdAt: "2024-01-15T10:30:00Z",
    },
    {
      id: "BK002",
      customerName: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+44-20-1234-5678",
      packageName: "Ceylon Hill Country Tour Special",
      packageId: 2,
      travelers: 4,
      adults: 2,
      children: 2,
      totalAmount: 1180,
      paidAmount: 590,
      status: "pending",
      bookingDate: "2024-01-14",
      travelDate: "2024-03-01",
      duration: "7 Days / 6 Nights",
      specialRequests: "Need child-friendly accommodations",
      paymentMethod: "Bank Transfer",
      createdAt: "2024-01-14T14:20:00Z",
    },
    {
      id: "BK003",
      customerName: "Mike Chen",
      email: "mike.chen@email.com",
      phone: "+61-2-9876-5432",
      packageName: "Colombo City Tour",
      packageId: 5,
      travelers: 1,
      adults: 1,
      children: 0,
      totalAmount: 60,
      paidAmount: 60,
      status: "confirmed",
      bookingDate: "2024-01-14",
      travelDate: "2024-01-20",
      duration: "1 Day",
      specialRequests: "Photography tour focus",
      paymentMethod: "PayPal",
      createdAt: "2024-01-14T09:15:00Z",
    },
    {
      id: "BK004",
      customerName: "Emma Wilson",
      email: "emma.wilson@email.com",
      phone: "+49-30-12345678",
      packageName: "Sri Lanka Highlights",
      packageId: 3,
      travelers: 2,
      adults: 2,
      children: 0,
      totalAmount: 1399,
      paidAmount: 1399,
      status: "confirmed",
      bookingDate: "2024-01-13",
      travelDate: "2024-04-10",
      duration: "17 Days / 16 Nights",
      specialRequests: "Anniversary celebration - special arrangements needed",
      paymentMethod: "Credit Card",
      createdAt: "2024-01-13T16:45:00Z",
    },
    {
      id: "BK005",
      customerName: "David Brown",
      email: "david.brown@email.com",
      phone: "+1-555-0987",
      packageName: "Sri Lanka at a Glance",
      packageId: 1,
      travelers: 3,
      adults: 2,
      children: 1,
      totalAmount: 1005,
      paidAmount: 0,
      status: "cancelled",
      bookingDate: "2024-01-12",
      travelDate: "2024-02-28",
      duration: "8 Days / 7 Nights",
      specialRequests: "None",
      paymentMethod: "Credit Card",
      createdAt: "2024-01-12T11:30:00Z",
    },
  ])

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.packageName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || booking.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "default"
      case "pending":
        return "secondary"
      case "cancelled":
        return "destructive"
      case "completed":
        return "outline"
      default:
        return "outline"
    }
  }

  const totalRevenue = bookings.reduce((sum, booking) => sum + booking.paidAmount, 0)
  const pendingPayments = bookings.reduce((sum, booking) => sum + (booking.totalAmount - booking.paidAmount), 0)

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
                <h1 className="text-2xl font-bold text-gray-900">Tour Bookings</h1>
                <p className="text-gray-600">Manage and track all tour bookings</p>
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
                <Calendar className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">{bookings.length}</p>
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
                  <p className="text-2xl font-bold text-gray-900">${totalRevenue.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending Payments</p>
                  <p className="text-2xl font-bold text-gray-900">${pendingPayments.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">This Month</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {bookings.filter((b) => new Date(b.bookingDate).getMonth() === new Date().getMonth()).length}
                  </p>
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
              placeholder="Search by customer name, email, package, or booking ID..."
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
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Bookings List */}
        <div className="space-y-6">
          {filteredBookings.map((booking) => (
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
                    <p className="text-2xl font-bold">${booking.totalAmount}</p>
                    <p className="text-sm text-gray-600">
                      Paid: ${booking.paidAmount} | Due: ${booking.totalAmount - booking.paidAmount}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Package</p>
                    <p className="text-sm">{booking.packageName}</p>
                    <p className="text-xs text-gray-500">{booking.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Contact</p>
                    <div className="flex items-center text-sm">
                      <Mail className="w-3 h-3 mr-1" />
                      {booking.email}
                    </div>
                    <div className="flex items-center text-sm">
                      <Phone className="w-3 h-3 mr-1" />
                      {booking.phone}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Travel Details</p>
                    <div className="flex items-center text-sm">
                      <Users className="w-3 h-3 mr-1" />
                      {booking.adults} Adults, {booking.children} Children
                    </div>
                    <div className="flex items-center text-sm">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(booking.travelDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Payment</p>
                    <p className="text-sm">{booking.paymentMethod}</p>
                    <p className="text-xs text-gray-500">
                      Booked: {new Date(booking.bookingDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {booking.specialRequests && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-600">Special Requests</p>
                    <p className="text-sm text-gray-700">{booking.specialRequests}</p>
                  </div>
                )}

                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact Customer
                  </Button>
                  {booking.status === "pending" && <Button size="sm">Confirm Booking</Button>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBookings.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No bookings found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
