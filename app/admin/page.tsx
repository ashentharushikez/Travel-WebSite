"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Package, Calendar, Car, Plane, MessageSquare, DollarSign, Star, Plus } from "lucide-react"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    activePackages: 0,
    totalDestinations: 0,
    cabBookings: 0,
    vehicleEnquiries: 0,
    totalVehicles: 0,
    activeVehicles: 0,
  })

  useEffect(() => {
    // Load stats from localStorage
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]")
    const packages = JSON.parse(localStorage.getItem("packages") || "[]")
    const destinations = JSON.parse(localStorage.getItem("destinations") || "[]")
    const cabBookings = JSON.parse(localStorage.getItem("cabBookings") || "[]")
    const vehicles = JSON.parse(localStorage.getItem("vehicles") || "[]")

    const totalRevenue = bookings.reduce((sum: number, booking: any) => {
      return sum + (booking.totalPrice || 0)
    }, 0)

    setStats({
      totalBookings: bookings.length,
      totalRevenue,
      activePackages: packages.filter((p: any) => p.status === "active").length,
      totalDestinations: destinations.length,
      cabBookings: cabBookings.length,
      vehicleEnquiries: 0, // This would come from enquiry tracking
      totalVehicles: vehicles.length,
      activeVehicles: vehicles.filter((v: any) => v.status === "active").length,
    })
  }, [])

  const quickActions = [
    {
      title: "Add Package",
      description: "Create a new tour package",
      href: "/admin/packages/create",
      icon: Plus,
      color: "bg-blue-500",
    },
    {
      title: "Add Destination",
      description: "Add a new destination",
      href: "/admin/destinations/create",
      icon: MapPin,
      color: "bg-green-500",
    },
    {
      title: "Add Vehicle",
      description: "Add a new transport vehicle",
      href: "/admin/vehicles",
      icon: Car,
      color: "bg-purple-500",
    },
    {
      title: "View Bookings",
      description: "Manage customer bookings",
      href: "/admin/bookings",
      icon: Calendar,
      color: "bg-orange-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your travel business.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalBookings}</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-3xl font-bold text-gray-900">${stats.totalRevenue.toLocaleString()}</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Packages</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.activePackages}</p>
                </div>
                <Package className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Destinations</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalDestinations}</p>
                </div>
                <MapPin className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Cab Bookings</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.cabBookings}</p>
                </div>
                <Plane className="w-8 h-8 text-indigo-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Vehicles</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalVehicles}</p>
                </div>
                <Car className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Vehicles</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.activeVehicles}</p>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Car className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Vehicle Enquiries</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.vehicleEnquiries}</p>
                </div>
                <MessageSquare className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Link key={index} href={action.href}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg ${action.color}`}>
                        <action.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{action.title}</h3>
                        <p className="text-sm text-gray-600">{action.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Management Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/admin/packages">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Package className="w-5 h-5" />
                  <span>Manage Packages</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Create, edit, and manage tour packages</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/destinations">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span>Manage Destinations</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Add and manage travel destinations</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/vehicles">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Car className="w-5 h-5" />
                  <span>Manage Vehicles</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Manage transport vehicles and services</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/bookings">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>View Bookings</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Manage customer bookings and reservations</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/cab-orders">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plane className="w-5 h-5" />
                  <span>Cab Orders</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Manage airport transfers and cab bookings</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/tailor-made-tours">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="w-5 h-5" />
                  <span>Tailor-Made Tours</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Manage custom tour requests</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
