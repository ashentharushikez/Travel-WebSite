"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Edit, Trash2, Eye, ArrowLeft, Calendar, Users } from "lucide-react"

export default function AdminOffers() {
  const [searchTerm, setSearchTerm] = useState("")
  const [offers] = useState([
    {
      id: 1,
      title: "Sri Lanka at a Glance - Early Bird Special",
      packageName: "Sri Lanka at a Glance",
      packageId: 1,
      originalPrice: 805,
      offerPrice: 670,
      discount: 20,
      image: "/placeholder.svg?height=200&width=300",
      status: "active",
      startDate: "2024-01-01",
      endDate: "2024-03-31",
      bookings: 45,
      views: 1250,
      createdAt: "2024-01-10",
    },
    {
      id: 2,
      title: "Ceylon Hill Country - Winter Special",
      packageName: "Ceylon Hill Country Tour Special",
      packageId: 2,
      originalPrice: 750,
      offerPrice: 590,
      discount: 28,
      image: "/placeholder.svg?height=200&width=300",
      status: "active",
      startDate: "2024-01-15",
      endDate: "2024-02-29",
      bookings: 32,
      views: 890,
      createdAt: "2024-01-08",
    },
    {
      id: 3,
      title: "Sri Lanka Highlights - Extended Tour Deal",
      packageName: "Sri Lanka Highlights",
      packageId: 3,
      originalPrice: 1637,
      offerPrice: 1399,
      discount: 17,
      image: "/placeholder.svg?height=200&width=300",
      status: "active",
      startDate: "2024-01-01",
      endDate: "2024-04-30",
      bookings: 28,
      views: 2100,
      createdAt: "2024-01-05",
    },
    {
      id: 4,
      title: "Colombo City Tour - Weekend Special",
      packageName: "Colombo City Tour",
      packageId: 5,
      originalPrice: 75,
      offerPrice: 60,
      discount: 22,
      image: "/placeholder.svg?height=200&width=300",
      status: "active",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      bookings: 89,
      views: 3200,
      createdAt: "2024-01-01",
    },
    {
      id: 5,
      title: "Summer Beach Package - Coming Soon",
      packageName: "Golden Beach Holiday",
      packageId: 4,
      originalPrice: 1200,
      offerPrice: 999,
      discount: 18,
      image: "/placeholder.svg?height=200&width=300",
      status: "scheduled",
      startDate: "2024-06-01",
      endDate: "2024-08-31",
      bookings: 0,
      views: 150,
      createdAt: "2024-01-12",
    },
    {
      id: 6,
      title: "Flash Sale - Limited Time",
      packageName: "Sri Lanka at a Glance",
      packageId: 1,
      originalPrice: 999,
      offerPrice: 749,
      discount: 25,
      image: "/placeholder.svg?height=200&width=300",
      status: "expired",
      startDate: "2023-12-01",
      endDate: "2023-12-31",
      bookings: 67,
      views: 4500,
      createdAt: "2023-11-25",
    },
  ])

  const filteredOffers = offers.filter(
    (offer) =>
      offer.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.packageName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "scheduled":
        return "secondary"
      case "expired":
        return "outline"
      default:
        return "outline"
    }
  }

  const isOfferActive = (startDate: string, endDate: string) => {
    const now = new Date()
    const start = new Date(startDate)
    const end = new Date(endDate)
    return now >= start && now <= end
  }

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
                <h1 className="text-2xl font-bold text-gray-900">Manage Offers</h1>
                <p className="text-gray-600">Create and manage special offers and discounts</p>
              </div>
            </div>
            <Link href="/admin/offers/create">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create New Offer
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search offers by title or package name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOffers.map((offer) => (
            <Card key={offer.id} className="overflow-hidden">
              <div className="relative h-48">
                <Image src={offer.image || "/placeholder.svg"} alt={offer.title} fill className="object-cover" />
                <div className="absolute top-4 left-4">
                  <Badge variant={getStatusColor(offer.status)}>{offer.status}</Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-red-500 text-white px-3 py-2 rounded-lg font-bold text-sm">
                    {offer.discount}%
                    <br />
                    OFF
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2 line-clamp-2">{offer.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{offer.packageName}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Original Price:</span>
                    <span className="line-through text-gray-400">${offer.originalPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Offer Price:</span>
                    <span className="font-bold text-green-600">${offer.offerPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Savings:</span>
                    <span className="font-bold text-red-600">${offer.originalPrice - offer.offerPrice}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    {new Date(offer.startDate).toLocaleDateString()} - {new Date(offer.endDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {offer.bookings} bookings
                    </div>
                    <div className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {offer.views} views
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Link href={`/packages/${offer.packageName.toLowerCase().replace(/\s+/g, "-")}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                  </Link>
                  <Link href={`/admin/offers/edit/${offer.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredOffers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No offers found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
