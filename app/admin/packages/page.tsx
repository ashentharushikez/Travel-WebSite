"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Search, Plus, Edit, Trash2, Eye, Clock, Users } from "lucide-react"

export default function PackagesAdmin() {
  const [searchTerm, setSearchTerm] = useState("")
  const [packages, setPackages] = useState([
    {
      id: "1",
      title: "SRI LANKA AT A GLANCE",
      slug: "sri-lanka-at-a-glance",
      duration: "8 NIGHTS 9 DAYS",
      heroImage: "/placeholder.svg?height=300&width=400&text=Sri+Lanka+Tour",
      tourSummary: [
        "Colombo City Tour",
        "Sigiriya Village Tour + Lunch",
        "Hike to World Heritage Sigiriya Rock",
        "Sri Lanka Traditional Full Body Massage",
        "Dambulla Cave Temples",
        "Tooth Temple of Kandy",
        "Ambuluwawa Tower",
        "Tea Plantation Tour",
        "Scenic Train Ride",
        "Yala Little Adams Peak",
        "Trekking to Nine Arch Bridge",
        "Safari at Udawalawe National Park",
        "Galle Fort (Bangalor Tour)",
        "Turtle Clinic",
        "Mirissa Beach | Surf Watching",
        "Mirissa Coconut Tree Point",
      ],
      itinerary: [
        {
          day: "DAY 01",
          title: "AIRPORT | COLOMBO",
          activities: [
            "Arrival/Board: Our Guide will Meet & Warmly Welcome You in Sri Lanka at Colombo Airport",
            "Transfer to Colombo – Colombo City Tour",
            "Gangaramaya Buddhist Temple",
            "Independence Memorial Hall",
            "Galle Face Green Leisure Park",
            "Independence Memorial Hall",
            "Red Mosque and Pettah Bazaar of Colombo",
            "Check-in to Hotel - Leisure",
            "Overnight Stay (Colombo)",
          ],
        },
        {
          day: "DAY 02",
          title: "COLOMBO | SIGIRIYA",
          activities: [
            "Morning departure to Sigiriya",
            "Visit Dambulla Cave Temple en route",
            "Check into hotel",
            "Village tour with traditional lunch",
            "Evening at leisure",
            "Overnight stay in Sigiriya",
          ],
        },
      ],
      status: "active",
      bookings: 24,
    },
    {
      id: "2",
      title: "COLOMBO CITY TOUR",
      slug: "colombo-city-tour",
      duration: "1 DAY",
      heroImage: "/placeholder.svg?height=300&width=400&text=Colombo+City",
      tourSummary: [
        "Gangaramaya Buddhist Temple",
        "Independence Memorial Hall",
        "Galle Face Green",
        "Red Mosque",
        "Pettah Bazaar",
        "National Museum",
      ],
      itinerary: [
        {
          day: "DAY 01",
          title: "COLOMBO CITY EXPLORATION",
          activities: [
            "Morning pickup from hotel",
            "Visit Gangaramaya Buddhist Temple",
            "Independence Memorial Hall tour",
            "Lunch at local restaurant",
            "Galle Face Green leisure walk",
            "Red Mosque and Pettah Bazaar shopping",
            "Return to hotel",
          ],
        },
      ],
      status: "active",
      bookings: 18,
    },
  ])

  const [deletingId, setDeletingId] = useState(null)

  const filteredPackages = packages.filter((pkg) => pkg.title.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleDelete = async (packageId) => {
    setDeletingId(packageId)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setPackages((prev) => prev.filter((pkg) => pkg.id !== packageId))
      console.log("Package deleted:", packageId)
    } catch (error) {
      console.error("Error deleting package:", error)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Package Management</h1>
              <p className="text-gray-600">Manage your tour packages</p>
            </div>
            <Link href="/admin/packages/create">
              <Button className="bg-orange-500 hover:bg-orange-600">
                <Plus className="w-4 h-4 mr-2" />
                Add New Package
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search packages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Packages</p>
                  <p className="text-2xl font-bold text-gray-900">{packages.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Clock className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Packages</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {packages.filter((pkg) => pkg.status === "active").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {packages.reduce((sum, pkg) => sum + pkg.bookings, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Search className="w-6 h-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Search Results</p>
                  <p className="text-2xl font-bold text-gray-900">{filteredPackages.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map((pkg) => (
            <Card key={pkg.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image src={pkg.heroImage || "/placeholder.svg"} alt={pkg.title} fill className="object-cover" />
                <div className="absolute top-4 right-4">
                  <Badge variant={pkg.status === "active" ? "default" : "secondary"}>{pkg.status}</Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{pkg.title}</h3>

                <div className="flex items-center text-sm text-gray-600 mb-4">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{pkg.duration}</span>
                  <span className="mx-2">•</span>
                  <Users className="w-4 h-4 mr-1" />
                  <span>{pkg.bookings} bookings</span>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <Link href={`/packages/${pkg.slug}`}>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Link href={`/admin/packages/edit/${pkg.id}`}>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Package</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete "{pkg.title}"? This action cannot be undone.
                            {pkg.bookings > 0 && (
                              <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded">
                                <strong>Warning:</strong> This package has {pkg.bookings} active bookings.
                              </div>
                            )}
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(pkg.id)}
                            className="bg-red-600 hover:bg-red-700"
                            disabled={deletingId === pkg.id}
                          >
                            {deletingId === pkg.id ? "Deleting..." : "Delete"}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPackages.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No packages found</h3>
            <p className="text-gray-600">Try adjusting your search terms or create a new package.</p>
          </div>
        )}
      </div>
    </div>
  )
}
