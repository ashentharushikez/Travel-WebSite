"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Car,
  Search,
  Eye,
  MessageCircle,
  Download,
  Trash2,
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Clock,
  Phone,
  Mail,
} from "lucide-react"

interface CabOrder {
  id: string
  customerName: string
  email: string
  phone: string
  pickupLocation: string
  dropoffLocation: string
  pickupDate: string
  pickupTime: string
  returnDate?: string
  returnTime?: string
  passengers: number
  vehicleType: string
  vehiclePrice: number
  totalPrice: number
  paymentMethod: string
  specialRequests?: string
  status: "pending" | "confirmed" | "ongoing" | "completed" | "cancelled"
  bookingDate: string
  bookingId: string
}

export default function CabOrdersManagement() {
  const [orders, setOrders] = useState<CabOrder[]>([])
  const [filteredOrders, setFilteredOrders] = useState<CabOrder[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<CabOrder | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)

  // Load orders from localStorage and set up auto-refresh
  useEffect(() => {
    const loadOrders = () => {
      const savedOrders = localStorage.getItem("cabOrders")
      if (savedOrders) {
        const parsedOrders = JSON.parse(savedOrders)
        setOrders(parsedOrders)
        setFilteredOrders(parsedOrders)
      }
    }

    loadOrders()

    // Auto-refresh every 5 seconds
    const interval = setInterval(loadOrders, 5000)
    return () => clearInterval(interval)
  }, [])

  // Filter orders based on search and status
  useEffect(() => {
    let filtered = orders

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (order) =>
          order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.phone.includes(searchTerm) ||
          order.bookingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.pickupLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.dropoffLocation.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((order) => order.status === statusFilter)
    }

    setFilteredOrders(filtered)
  }, [orders, searchTerm, statusFilter])

  const updateOrderStatus = (orderId: string, newStatus: CabOrder["status"]) => {
    const updatedOrders = orders.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order))
    setOrders(updatedOrders)
    localStorage.setItem("cabOrders", JSON.stringify(updatedOrders))
  }

  const deleteOrder = (orderId: string) => {
    if (confirm("Are you sure you want to delete this order?")) {
      const updatedOrders = orders.filter((order) => order.id !== orderId)
      setOrders(updatedOrders)
      localStorage.setItem("cabOrders", JSON.stringify(updatedOrders))
    }
  }

  const openDetailModal = (order: CabOrder) => {
    setSelectedOrder(order)
    setIsDetailModalOpen(true)
  }

  const sendWhatsAppMessage = (order: CabOrder) => {
    const message = `Hello ${order.customerName}! 

Your cab booking details:
Booking ID: ${order.bookingId}
Route: ${order.pickupLocation} → ${order.dropoffLocation}
Date: ${order.pickupDate} at ${order.pickupTime}
Vehicle: ${order.vehicleType}
Passengers: ${order.passengers}
Total: $${order.totalPrice}
Status: ${order.status.toUpperCase()}

Thank you for choosing our service!`

    const whatsappUrl = `https://wa.me/${order.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const exportToCSV = () => {
    const headers = [
      "Booking ID",
      "Customer Name",
      "Email",
      "Phone",
      "Pickup Location",
      "Dropoff Location",
      "Pickup Date",
      "Pickup Time",
      "Passengers",
      "Vehicle Type",
      "Total Price",
      "Status",
      "Booking Date",
    ]

    const csvData = filteredOrders.map((order) => [
      order.bookingId,
      order.customerName,
      order.email,
      order.phone,
      order.pickupLocation,
      order.dropoffLocation,
      order.pickupDate,
      order.pickupTime,
      order.passengers,
      order.vehicleType,
      order.totalPrice,
      order.status,
      order.bookingDate,
    ])

    const csvContent = [headers, ...csvData].map((row) => row.map((field) => `"${field}"`).join(",")).join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `cab-orders-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "ongoing":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-purple-100 text-purple-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    active: orders.filter((o) => o.status === "ongoing").length,
    revenue: orders.reduce((sum, o) => sum + o.totalPrice, 0),
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Cab Orders Management</h1>
              <p className="text-gray-600">Manage and track all cab bookings</p>
            </div>
            <div className="flex space-x-3">
              <Button onClick={exportToCSV} variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <Car className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Orders</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.pending}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Rides</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.active}</p>
                </div>
                <Users className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-3xl font-bold text-gray-900">${stats.revenue}</p>
                </div>
                <DollarSign className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search by name, email, phone, booking ID, or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="ongoing">Ongoing</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Orders Table */}
        <Card>
          <CardHeader>
            <CardTitle>Cab Orders ({filteredOrders.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 font-medium text-gray-900">Booking ID</th>
                    <th className="text-left p-4 font-medium text-gray-900">Customer</th>
                    <th className="text-left p-4 font-medium text-gray-900">Route</th>
                    <th className="text-left p-4 font-medium text-gray-900">Date & Time</th>
                    <th className="text-left p-4 font-medium text-gray-900">Vehicle</th>
                    <th className="text-left p-4 font-medium text-gray-900">Amount</th>
                    <th className="text-left p-4 font-medium text-gray-900">Status</th>
                    <th className="text-left p-4 font-medium text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="p-4">
                        <div className="font-medium text-blue-600">{order.bookingId}</div>
                        <div className="text-sm text-gray-500">{order.bookingDate}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium">{order.customerName}</div>
                        <div className="text-sm text-gray-500">{order.email}</div>
                        <div className="text-sm text-gray-500">{order.phone}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center text-sm">
                          <MapPin className="w-4 h-4 text-green-600 mr-1" />
                          <span className="truncate max-w-32">{order.pickupLocation}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                          <MapPin className="w-4 h-4 text-red-600 mr-1" />
                          <span className="truncate max-w-32">{order.dropoffLocation}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center text-sm">
                          <Calendar className="w-4 h-4 text-blue-600 mr-1" />
                          {order.pickupDate}
                        </div>
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                          <Clock className="w-4 h-4 mr-1" />
                          {order.pickupTime}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium">{order.vehicleType}</div>
                        <div className="text-sm text-gray-500">{order.passengers} passengers</div>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-green-600">${order.totalPrice}</div>
                      </td>
                      <td className="p-4">
                        <Select
                          value={order.status}
                          onValueChange={(value: CabOrder["status"]) => updateOrderStatus(order.id, value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue>
                              <Badge className={`text-xs ${getStatusColor(order.status)}`}>{order.status}</Badge>
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="confirmed">Confirmed</SelectItem>
                            <SelectItem value="ongoing">Ongoing</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => openDetailModal(order)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => sendWhatsAppMessage(order)}
                            className="text-green-600 hover:text-green-700"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => deleteOrder(order.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <Car className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
                <p className="text-gray-600">
                  {searchTerm || statusFilter !== "all"
                    ? "Try adjusting your search or filters"
                    : "No cab orders have been placed yet"}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Order Detail Modal */}
      <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Order Details - {selectedOrder?.bookingId}</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6">
              {/* Customer Information */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center">
                  <Users className="w-5 h-5 mr-2 text-blue-600" />
                  Customer Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Name</p>
                    <p className="font-medium">{selectedOrder.customerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Passengers</p>
                    <p className="font-medium">{selectedOrder.passengers}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium flex items-center">
                      <Mail className="w-4 h-4 mr-1 text-gray-400" />
                      {selectedOrder.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-medium flex items-center">
                      <Phone className="w-4 h-4 mr-1 text-gray-400" />
                      {selectedOrder.phone}
                    </p>
                  </div>
                </div>
              </div>

              {/* Trip Information */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-green-600" />
                  Trip Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Pickup Location</p>
                    <p className="font-medium">{selectedOrder.pickupLocation}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Dropoff Location</p>
                    <p className="font-medium">{selectedOrder.dropoffLocation}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Pickup Date</p>
                      <p className="font-medium">{selectedOrder.pickupDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Pickup Time</p>
                      <p className="font-medium">{selectedOrder.pickupTime}</p>
                    </div>
                  </div>
                  {selectedOrder.returnDate && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Return Date</p>
                        <p className="font-medium">{selectedOrder.returnDate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Return Time</p>
                        <p className="font-medium">{selectedOrder.returnTime}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Vehicle & Payment */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center">
                  <Car className="w-5 h-5 mr-2 text-purple-600" />
                  Vehicle & Payment
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Vehicle Type</p>
                    <p className="font-medium">{selectedOrder.vehicleType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Vehicle Price</p>
                    <p className="font-medium">${selectedOrder.vehiclePrice}/day</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Payment Method</p>
                    <p className="font-medium">{selectedOrder.paymentMethod}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Amount</p>
                    <p className="font-bold text-green-600 text-lg">${selectedOrder.totalPrice}</p>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              {selectedOrder.specialRequests && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Special Requests</h3>
                  <p className="text-gray-700">{selectedOrder.specialRequests}</p>
                </div>
              )}

              {/* Booking Details */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-3">Booking Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Booking ID</p>
                    <p className="font-medium">{selectedOrder.bookingId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Booking Date</p>
                    <p className="font-medium">{selectedOrder.bookingDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Current Status</p>
                    <Badge className={`${getStatusColor(selectedOrder.status)}`}>{selectedOrder.status}</Badge>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => sendWhatsAppMessage(selectedOrder)}
                  className="text-green-600 hover:text-green-700"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp Customer
                </Button>
                <Button onClick={() => setIsDetailModalOpen(false)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
