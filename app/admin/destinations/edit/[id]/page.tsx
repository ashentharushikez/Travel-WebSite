"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, X, Save, Trash2, Star, Eye, Camera } from "lucide-react"
import { notFound } from "next/navigation"

interface AttractionImage {
  id: string
  url: string
  alt: string
}

interface Attraction {
  name: string
  description: string
  images: AttractionImage[]
  duration: string
  rating: number
  category: string
}

interface DestinationImage {
  id: string
  url: string
  alt: string
  isHero: boolean
}

interface DestinationData {
  id: number
  name: string
  title: string
  description: string
  bestTimeToVisit: string
  howToReach: string
  attractions: Attraction[]
  tips: string[]
  images: DestinationImage[]
  slug: string
}

// Mock data - in real app, this would come from API
const mockDestinations: Record<string, DestinationData> = {
  "1": {
    id: 1,
    name: "Colombo",
    title: "Exploring Colombo: A Comprehensive Guide to the Top Tourist Attractions",
    description:
      "Discover the vibrant capital city of Sri Lanka with its perfect blend of colonial architecture, modern skyscrapers, bustling markets, and cultural landmarks.",
    bestTimeToVisit: "December to March",
    howToReach:
      "Bandaranaike International Airport is 35km from Colombo city center. Taxis, buses, and trains are available.",
    slug: "colombo",
    images: [
      {
        id: "1",
        url: "/placeholder.svg?height=600&width=1200&text=Colombo+Skyline",
        alt: "Colombo city skyline at sunset",
        isHero: true,
      },
      {
        id: "2",
        url: "/placeholder.svg?height=400&width=600&text=Galle+Face+Green",
        alt: "Galle Face Green with people enjoying evening",
        isHero: false,
      },
      {
        id: "3",
        url: "/placeholder.svg?height=400&width=600&text=Pettah+Market",
        alt: "Busy Pettah market street",
        isHero: false,
      },
      {
        id: "4",
        url: "/placeholder.svg?height=400&width=600&text=Independence+Square",
        alt: "Independence Memorial Hall",
        isHero: false,
      },
    ],
    attractions: [
      {
        name: "Gangaramaya Temple",
        description:
          "One of Colombo's most important Buddhist temples, featuring a unique architectural style that blends Sri Lankan, Thai, Indian, and Chinese elements.",
        images: [
          {
            id: "1",
            url: "/placeholder.svg?height=300&width=400&text=Temple+Main+Hall",
            alt: "Gangaramaya Temple main hall with golden Buddha statue",
          },
          {
            id: "2",
            url: "/placeholder.svg?height=300&width=400&text=Temple+Architecture",
            alt: "Intricate architectural details of the temple",
          },
          {
            id: "3",
            url: "/placeholder.svg?height=300&width=400&text=Temple+Garden",
            alt: "Peaceful temple garden with lotus pond",
          },
        ],
        duration: "1-2 hours",
        rating: 4.5,
        category: "Religious Site",
      },
      {
        name: "Galle Face Green",
        description:
          "A large urban park stretching along the coast, perfect for evening strolls and watching spectacular sunsets over the Indian Ocean.",
        images: [
          {
            id: "4",
            url: "/placeholder.svg?height=300&width=400&text=Sunset+View",
            alt: "Beautiful sunset view from Galle Face Green",
          },
          {
            id: "5",
            url: "/placeholder.svg?height=300&width=400&text=Kite+Flying",
            alt: "People flying kites on the green",
          },
        ],
        duration: "2-3 hours",
        rating: 4.3,
        category: "Park",
      },
    ],
    tips: [
      "Dress modestly when visiting religious sites",
      "Try local street food but choose busy stalls",
      "Use metered taxis or ride-hailing apps",
      "Keep hydrated and use sunscreen",
    ],
  },
}

interface PageProps {
  params: {
    id: string
  }
}

export default function EditDestination({ params }: PageProps) {
  const [formData, setFormData] = useState<DestinationData | null>(null)
  const [images, setImages] = useState<DestinationImage[]>([])
  const [attractions, setAttractions] = useState<Attraction[]>([])
  const [tips, setTips] = useState<string[]>([])
  const [newTip, setNewTip] = useState("")
  const [newImageUrl, setNewImageUrl] = useState("")
  const [newImageAlt, setNewImageAlt] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const [newAttraction, setNewAttraction] = useState<Attraction>({
    name: "",
    description: "",
    images: [],
    duration: "",
    rating: 0,
    category: "",
  })

  const [newAttractionImageUrl, setNewAttractionImageUrl] = useState("")
  const [newAttractionImageAlt, setNewAttractionImageAlt] = useState("")

  useEffect(() => {
    // Simulate API call to fetch destination data
    const fetchDestination = async () => {
      setIsLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate loading

      const destination = mockDestinations[params.id]
      if (!destination) {
        notFound()
      }

      setFormData(destination)
      setImages(destination.images)
      setAttractions(destination.attractions)
      setTips(destination.tips)
      setIsLoading(false)
    }

    fetchDestination()
  }, [params.id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading destination...</p>
        </div>
      </div>
    )
  }

  if (!formData) {
    notFound()
  }

  const handleInputChange = (field: keyof DestinationData, value: string) => {
    setFormData((prev) => (prev ? { ...prev, [field]: value } : null))
  }

  const handleAttractionChange = (field: keyof Attraction, value: string | number) => {
    if (field !== "images") {
      setNewAttraction((prev) => ({ ...prev, [field]: value }))
    }
  }

  const addImage = () => {
    if (newImageUrl.trim()) {
      const newImage: DestinationImage = {
        id: Date.now().toString(),
        url: newImageUrl.trim(),
        alt: newImageAlt.trim() || formData.name,
        isHero: images.length === 0, // First image becomes hero by default
      }
      setImages((prev) => [...prev, newImage])
      setNewImageUrl("")
      setNewImageAlt("")
    }
  }

  const removeImage = (id: string) => {
    setImages((prev) => {
      const filtered = prev.filter((img) => img.id !== id)
      // If we removed the hero image, make the first remaining image the hero
      if (filtered.length > 0 && !filtered.some((img) => img.isHero)) {
        filtered[0].isHero = true
      }
      return filtered
    })
  }

  const setHeroImage = (id: string) => {
    setImages((prev) =>
      prev.map((img) => ({
        ...img,
        isHero: img.id === id,
      })),
    )
  }

  const addAttractionImage = () => {
    if (newAttractionImageUrl.trim()) {
      const newImage: AttractionImage = {
        id: Date.now().toString(),
        url: newAttractionImageUrl.trim(),
        alt: newAttractionImageAlt.trim() || newAttraction.name,
      }
      setNewAttraction((prev) => ({
        ...prev,
        images: [...prev.images, newImage],
      }))
      setNewAttractionImageUrl("")
      setNewAttractionImageAlt("")
    }
  }

  const removeAttractionImage = (imageId: string) => {
    setNewAttraction((prev) => ({
      ...prev,
      images: prev.images.filter((img) => img.id !== imageId),
    }))
  }

  const addAttraction = () => {
    if (newAttraction.name && newAttraction.description) {
      setAttractions((prev) => [...prev, newAttraction])
      setNewAttraction({
        name: "",
        description: "",
        images: [],
        duration: "",
        rating: 0,
        category: "",
      })
    }
  }

  const removeAttraction = (index: number) => {
    setAttractions((prev) => prev.filter((_, i) => i !== index))
  }

  const addTip = () => {
    if (newTip.trim()) {
      setTips((prev) => [...prev, newTip.trim()])
      setNewTip("")
    }
  }

  const removeTip = (index: number) => {
    setTips((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const updatedDestination = {
      ...formData,
      images,
      attractions,
      tips,
      slug: formData.name.toLowerCase().replace(/\s+/g, "-"),
    }

    // Here you would typically send the data to your API
    console.log("Updated destination data:", updatedDestination)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)

    // Show success message
    alert("Destination updated successfully!")
  }

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this destination? This action cannot be undone.")) {
      setIsSubmitting(true)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      alert("Destination deleted successfully!")
      // In real app, redirect to destinations list
    }
  }

  const heroImage = images.find((img) => img.isHero)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link href="/admin/destinations">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Destinations
                </Button>
              </Link>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-gray-900">Edit Destination</h1>
                <p className="text-gray-600">Update destination details and attractions</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={handleDelete}
              className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300 bg-transparent"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Destination
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">Destination Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="e.g., Colombo"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="bestTime">Best Time to Visit *</Label>
                  <Input
                    id="bestTime"
                    value={formData.bestTimeToVisit}
                    onChange={(e) => handleInputChange("bestTimeToVisit", e.target.value)}
                    placeholder="e.g., December to March"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="title">Page Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  placeholder="e.g., Exploring Colombo: A Comprehensive Guide to the Top Tourist Attractions"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Brief description of the destination..."
                  rows={3}
                  required
                />
              </div>

              <div>
                <Label htmlFor="howToReach">How to Reach *</Label>
                <Textarea
                  id="howToReach"
                  value={formData.howToReach}
                  onChange={(e) => handleInputChange("howToReach", e.target.value)}
                  placeholder="Transportation details and directions..."
                  rows={3}
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Images Management */}
          <Card>
            <CardHeader>
              <CardTitle>Destination Images</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Add New Image */}
              <div className="border rounded-lg p-4 bg-gray-50">
                <h4 className="font-medium mb-4">Add New Image</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <Label htmlFor="imageUrl">Image URL *</Label>
                    <Input
                      id="imageUrl"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      placeholder="/placeholder.svg?height=600&width=1200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="imageAlt">Alt Text</Label>
                    <Input
                      id="imageAlt"
                      value={newImageAlt}
                      onChange={(e) => setNewImageAlt(e.target.value)}
                      placeholder="Description of the image"
                    />
                  </div>
                </div>
                <Button type="button" onClick={addImage} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Image
                </Button>
              </div>

              {/* Current Images */}
              {images.length > 0 && (
                <div>
                  <h4 className="font-medium mb-4">Current Images ({images.length})</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {images.map((image) => (
                      <div key={image.id} className="relative border rounded-lg overflow-hidden bg-white">
                        <div className="relative h-32">
                          <Image src={image.url || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
                          {image.isHero && (
                            <div className="absolute top-2 left-2">
                              <Badge className="bg-orange-500">Hero Image</Badge>
                            </div>
                          )}
                        </div>
                        <div className="p-3">
                          <p className="text-sm text-gray-600 mb-2 line-clamp-1">{image.alt}</p>
                          <div className="flex space-x-2">
                            {!image.isHero && (
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => setHeroImage(image.id)}
                                className="flex-1 text-xs"
                              >
                                <Star className="w-3 h-3 mr-1" />
                                Set Hero
                              </Button>
                            )}
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeImage(image.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Preview Card */}
              {heroImage && (
                <div>
                  <h4 className="font-medium mb-4">Card Preview</h4>
                  <div className="max-w-sm">
                    <Card className="overflow-hidden">
                      <div className="relative h-48">
                        <Image
                          src={heroImage.url || "/placeholder.svg"}
                          alt={heroImage.alt}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-4 right-4">
                          <Badge variant="secondary">
                            <Eye className="w-3 h-3 mr-1" />
                            {images.length} photos
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold">{formData.name}</h3>
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{formData.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Attractions */}
          <Card>
            <CardHeader>
              <CardTitle>Attractions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Add New Attraction */}
              <div className="border rounded-lg p-4 bg-gray-50">
                <h4 className="font-medium mb-4">Add New Attraction</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <Label htmlFor="attractionName">Attraction Name</Label>
                    <Input
                      id="attractionName"
                      value={newAttraction.name}
                      onChange={(e) => handleAttractionChange("name", e.target.value)}
                      placeholder="e.g., Gangaramaya Temple"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      value={newAttraction.category}
                      onChange={(e) => handleAttractionChange("category", e.target.value)}
                      placeholder="e.g., Religious Site"
                    />
                  </div>
                  <div>
                    <Label htmlFor="duration">Duration</Label>
                    <Input
                      id="duration"
                      value={newAttraction.duration}
                      onChange={(e) => handleAttractionChange("duration", e.target.value)}
                      placeholder="e.g., 1-2 hours"
                    />
                  </div>
                  <div>
                    <Label htmlFor="rating">Rating (1-5)</Label>
                    <Input
                      id="rating"
                      type="number"
                      min="1"
                      max="5"
                      step="0.1"
                      value={newAttraction.rating}
                      onChange={(e) => handleAttractionChange("rating", Number.parseFloat(e.target.value))}
                      placeholder="4.5"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <Label htmlFor="attractionDescription">Description</Label>
                  <Textarea
                    id="attractionDescription"
                    value={newAttraction.description}
                    onChange={(e) => handleAttractionChange("description", e.target.value)}
                    placeholder="Detailed description of the attraction..."
                    rows={3}
                  />
                </div>

                {/* Attraction Images */}
                <div className="mb-4">
                  <Label className="text-sm font-medium mb-2 block">Attraction Images</Label>
                  <div className="border rounded-lg p-3 bg-white">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                      <div>
                        <Input
                          value={newAttractionImageUrl}
                          onChange={(e) => setNewAttractionImageUrl(e.target.value)}
                          placeholder="Image URL"
                        />
                      </div>
                      <div>
                        <Input
                          value={newAttractionImageAlt}
                          onChange={(e) => setNewAttractionImageAlt(e.target.value)}
                          placeholder="Alt text"
                        />
                      </div>
                    </div>
                    <Button type="button" onClick={addAttractionImage} size="sm" variant="outline">
                      <Plus className="w-3 h-3 mr-1" />
                      Add Image
                    </Button>

                    {newAttraction.images.length > 0 && (
                      <div className="mt-3">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                          {newAttraction.images.map((image) => (
                            <div key={image.id} className="relative border rounded overflow-hidden">
                              <div className="relative h-20">
                                <Image
                                  src={image.url || "/placeholder.svg"}
                                  alt={image.alt}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeAttractionImage(image.id)}
                                className="absolute top-1 right-1 h-6 w-6 p-0 bg-red-500 hover:bg-red-600 text-white"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-gray-500 mt-2">{newAttraction.images.length} images added</p>
                      </div>
                    )}
                  </div>
                </div>

                <Button type="button" onClick={addAttraction} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Attraction
                </Button>
              </div>

              {/* Existing Attractions */}
              {attractions.length > 0 && (
                <div>
                  <h4 className="font-medium mb-4">Current Attractions ({attractions.length})</h4>
                  <div className="space-y-3">
                    {attractions.map((attraction, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-white">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h5 className="font-medium">{attraction.name}</h5>
                            <Badge variant="secondary">{attraction.category}</Badge>
                            <span className="text-sm text-gray-500">★ {attraction.rating}</span>
                            {attraction.images.length > 0 && (
                              <Badge variant="outline" className="text-xs">
                                <Camera className="w-3 h-3 mr-1" />
                                {attraction.images.length} photos
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-1">{attraction.description}</p>
                          <p className="text-xs text-gray-500">{attraction.duration}</p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeAttraction(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Travel Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Travel Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex space-x-2">
                <Input
                  value={newTip}
                  onChange={(e) => setNewTip(e.target.value)}
                  placeholder="Enter a travel tip..."
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTip())}
                />
                <Button type="button" onClick={addTip} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Tip
                </Button>
              </div>

              {tips.length > 0 && (
                <div className="space-y-2">
                  {tips.map((tip, index) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded bg-gray-50">
                      <span className="text-sm">{tip}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeTip(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <Link href="/admin/destinations">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Updating...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Update Destination
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
