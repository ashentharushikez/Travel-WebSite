"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Edit, Trash2, Eye, ArrowLeft, MapPin, Star, Camera } from "lucide-react"

export default function AdminDestinations() {
  const [searchTerm, setSearchTerm] = useState("")
  const [destinations] = useState([
    {
      id: 1,
      name: "Colombo",
      slug: "colombo",
      title: "Exploring Colombo: A Comprehensive Guide to the Top Tourist Attractions",
      description:
        "Discover the vibrant capital city of Sri Lanka with its perfect blend of colonial architecture, modern skyscrapers, bustling markets, and cultural landmarks.",
      images: [
        { id: "1", url: "/placeholder.svg?height=200&width=300", alt: "Colombo skyline", isHero: true },
        { id: "2", url: "/placeholder.svg?height=200&width=300", alt: "Galle Face Green", isHero: false },
        { id: "3", url: "/placeholder.svg?height=200&width=300", alt: "Pettah Market", isHero: false },
      ],
      status: "active",
      attractions: 6,
      packages: 8,
      rating: 4.5,
      province: "Western",
      bestTimeToVisit: "December to March",
      howToReach:
        "Bandaranaike International Airport is 35km from Colombo city center. Taxis, buses, and trains are available.",
      tips: 4,
      createdAt: "2024-01-10",
    },
    {
      id: 2,
      name: "Kandy",
      slug: "kandy",
      title: "Kandy: The Cultural Capital of Sri Lanka",
      description: "The cultural capital and UNESCO World Heritage site with the Temple of the Tooth Relic",
      images: [
        { id: "1", url: "/placeholder.svg?height=200&width=300", alt: "Temple of Tooth", isHero: true },
        { id: "2", url: "/placeholder.svg?height=200&width=300", alt: "Kandy Lake", isHero: false },
      ],
      status: "active",
      attractions: 8,
      packages: 12,
      rating: 4.8,
      province: "Central",
      bestTimeToVisit: "December to April",
      howToReach: "Located 116km from Colombo, accessible by train, bus, or car",
      tips: 5,
      createdAt: "2024-01-08",
    },
    {
      id: 3,
      name: "Sigiriya",
      slug: "sigiriya",
      title: "Sigiriya Rock Fortress: The Eighth Wonder of the World",
      description:
        "Ancient rock fortress and UNESCO World Heritage site featuring stunning frescoes and panoramic views",
      images: [{ id: "1", url: "/placeholder.svg?height=200&width=300", alt: "Sigiriya Rock", isHero: true }],
      status: "active",
      attractions: 3,
      packages: 10,
      rating: 4.9,
      province: "Central",
      bestTimeToVisit: "December to March, May to September",
      howToReach: "Located in Matale District, 169km from Colombo. Best reached by car or organized tour.",
      tips: 4,
      createdAt: "2024-01-05",
    },
    {
      id: 4,
      name: "Galle",
      slug: "galle",
      title: "Galle Fort: A Journey Through Colonial History",
      description: "Historic fort city on the southern coast with Dutch colonial architecture",
      images: [
        { id: "1", url: "/placeholder.svg?height=200&width=300", alt: "Galle Fort", isHero: true },
        { id: "2", url: "/placeholder.svg?height=200&width=300", alt: "Galle Lighthouse", isHero: false },
        { id: "3", url: "/placeholder.svg?height=200&width=300", alt: "Dutch Church", isHero: false },
      ],
      status: "active",
      attractions: 7,
      packages: 7,
      rating: 4.6,
      province: "Southern",
      bestTimeToVisit: "November to April",
      howToReach: "Located 119km from Colombo, accessible by train, bus, or car along the coastal highway",
      tips: 6,
      createdAt: "2024-01-12",
    },
    {
      id: 5,
      name: "Mirissa",
      slug: "mirissa",
      title: "Mirissa: Paradise for Beach Lovers and Whale Watchers",
      description: "Beautiful beach town famous for whale watching and pristine beaches",
      images: [
        { id: "1", url: "/placeholder.svg?height=200&width=300", alt: "Mirissa Beach", isHero: true },
        { id: "2", url: "/placeholder.svg?height=200&width=300", alt: "Whale Watching", isHero: false },
      ],
      status: "active",
      attractions: 5,
      packages: 5,
      rating: 4.7,
      province: "Southern",
      bestTimeToVisit: "November to April",
      howToReach: "Located 150km from Colombo, best reached by car or bus via Matara",
      tips: 5,
      createdAt: "2024-01-01",
    },
    {
      id: 6,
      name: "Nuwara Eliya",
      slug: "nuwara-eliya",
      title: "Nuwara Eliya: Little England in the Hills",
      description: "Hill station known as 'Little England' with tea plantations and cool climate",
      images: [{ id: "1", url: "/placeholder.svg?height=200&width=300", alt: "Tea Plantations", isHero: true }],
      status: "draft",
      attractions: 6,
      packages: 3,
      rating: 4.4,
      province: "Central",
      bestTimeToVisit: "March to May, August to September",
      howToReach: "Located 180km from Colombo, accessible by train or car through scenic mountain roads",
      tips: 4,
      createdAt: "2024-01-15",
    },
  ])

  const filteredDestinations = destinations.filter(
    (dest) =>
      dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.province.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleDelete = async (id: number, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      // Here you would typically call your API to delete the destination
      console.log(`Deleting destination with ID: ${id}`)
      alert("Destination deleted successfully!")
    }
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
                <h1 className="text-2xl font-bold text-gray-900">Manage Destinations</h1>
                <p className="text-gray-600">Create and manage travel destinations with detailed information</p>
              </div>
            </div>
            <Link href="/admin/destinations/create">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add New Destination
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
              placeholder="Search destinations by name, province, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-gray-900">{destinations.length}</div>
              <div className="text-sm text-gray-600">Total Destinations</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-green-600">
                {destinations.filter((d) => d.status === "active").length}
              </div>
              <div className="text-sm text-gray-600">Active</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-yellow-600">
                {destinations.filter((d) => d.status === "draft").length}
              </div>
              <div className="text-sm text-gray-600">Draft</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-blue-600">
                {destinations.reduce((sum, d) => sum + d.attractions, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Attractions</div>
            </CardContent>
          </Card>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((dest) => {
            const heroImage = dest.images.find((img) => img.isHero) || dest.images[0]
            return (
              <Card key={dest.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={heroImage?.url || "/placeholder.svg"}
                    alt={heroImage?.alt || dest.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant={dest.status === "active" ? "default" : "secondary"}>{dest.status}</Badge>
                  </div>
                  <div className="absolute top-4 right-4 flex space-x-1">
                    <div className="bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center">
                      <Camera className="w-3 h-3 mr-1" />
                      {dest.attractions}
                    </div>
                    <div className="bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center">
                      <Eye className="w-3 h-3 mr-1" />
                      {dest.images.length}
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold">{dest.name}</h3>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{dest.rating}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{dest.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      {dest.province} Province
                    </div>
                    <div className="text-sm text-gray-600">
                      <strong>Best time:</strong> {dest.bestTimeToVisit}
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{dest.attractions} attractions</span>
                      <span>{dest.images.length} photos</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Link href={`/destinations/${dest.slug}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                    </Link>
                    <Link href={`/admin/destinations/edit/${dest.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700 bg-transparent"
                      onClick={() => handleDelete(dest.id, dest.name)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No destinations found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
