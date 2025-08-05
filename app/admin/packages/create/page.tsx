"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Plus, X } from "lucide-react"

export default function CreatePackage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    duration: "",
    heroImage: "",
    tourSummary: [""],
    itinerary: [{ day: "DAY 01", title: "", activities: [""] }],
    status: "draft",
  })

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))

    // Auto-generate slug from title
    if (field === "title") {
      const slug = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
      setFormData((prev) => ({
        ...prev,
        slug: slug,
      }))
    }
  }

  const addTourSummaryItem = () => {
    setFormData((prev) => ({
      ...prev,
      tourSummary: [...prev.tourSummary, ""],
    }))
  }

  const removeTourSummaryItem = (index) => {
    setFormData((prev) => ({
      ...prev,
      tourSummary: prev.tourSummary.filter((_, i) => i !== index),
    }))
  }

  const updateTourSummaryItem = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      tourSummary: prev.tourSummary.map((item, i) => (i === index ? value : item)),
    }))
  }

  const addItineraryDay = () => {
    const nextDayNumber = formData.itinerary.length + 1
    const dayNumber = nextDayNumber.toString().padStart(2, "0")
    setFormData((prev) => ({
      ...prev,
      itinerary: [
        ...prev.itinerary,
        {
          day: `DAY ${dayNumber}`,
          title: "",
          activities: [""],
        },
      ],
    }))
  }

  const removeItineraryDay = (index) => {
    setFormData((prev) => ({
      ...prev,
      itinerary: prev.itinerary
        .filter((_, i) => i !== index)
        .map((item, i) => {
          const dayNumber = (i + 1).toString().padStart(2, "0")
          return { ...item, day: `DAY ${dayNumber}` }
        }),
    }))
  }

  const updateItinerary = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      itinerary: prev.itinerary.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }))
  }

  const addActivity = (dayIndex) => {
    setFormData((prev) => ({
      ...prev,
      itinerary: prev.itinerary.map((day, i) =>
        i === dayIndex ? { ...day, activities: [...day.activities, ""] } : day,
      ),
    }))
  }

  const removeActivity = (dayIndex, activityIndex) => {
    setFormData((prev) => ({
      ...prev,
      itinerary: prev.itinerary.map((day, i) =>
        i === dayIndex ? { ...day, activities: day.activities.filter((_, ai) => ai !== activityIndex) } : day,
      ),
    }))
  }

  const updateActivity = (dayIndex, activityIndex, value) => {
    setFormData((prev) => ({
      ...prev,
      itinerary: prev.itinerary.map((day, i) =>
        i === dayIndex
          ? {
              ...day,
              activities: day.activities.map((activity, ai) => (ai === activityIndex ? value : activity)),
            }
          : day,
      ),
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Here you would normally send data to your API
      console.log("Creating package:", formData)

      // Redirect to packages list
      router.push("/admin/packages")
    } catch (error) {
      console.error("Error creating package:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link href="/admin/packages">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Packages
                </Button>
              </Link>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-gray-900">Create New Package</h1>
                <p className="text-gray-600">Add a new tour package</p>
              </div>
            </div>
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
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Package Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    placeholder="e.g., SRI LANKA AT A GLANCE"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="slug">URL Slug *</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => handleInputChange("slug", e.target.value)}
                    placeholder="sri-lanka-at-a-glance"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="duration">Duration *</Label>
                  <Input
                    id="duration"
                    value={formData.duration}
                    onChange={(e) => handleInputChange("duration", e.target.value)}
                    placeholder="e.g., 8 NIGHTS 9 DAYS"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="heroImage">Hero Image URL</Label>
                  <Input
                    id="heroImage"
                    value={formData.heroImage}
                    onChange={(e) => handleInputChange("heroImage", e.target.value)}
                    placeholder="/placeholder.svg?height=500&width=600"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tour Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Tour Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {formData.tourSummary.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    value={item}
                    onChange={(e) => updateTourSummaryItem(index, e.target.value)}
                    placeholder="e.g., Colombo City Tour"
                  />
                  {formData.tourSummary.length > 1 && (
                    <Button type="button" variant="outline" size="sm" onClick={() => removeTourSummaryItem(index)}>
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addTourSummaryItem}>
                <Plus className="w-4 h-4 mr-2" />
                Add Tour Summary Item
              </Button>
            </CardContent>
          </Card>

          {/* Itinerary */}
          <Card>
            <CardHeader>
              <CardTitle>Itinerary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {formData.itinerary.map((day, dayIndex) => (
                <div key={dayIndex} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-lg">{day.day}</h4>
                    {formData.itinerary.length > 1 && (
                      <Button type="button" variant="outline" size="sm" onClick={() => removeItineraryDay(dayIndex)}>
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>

                  <div>
                    <Label htmlFor={`day-title-${dayIndex}`}>Day Title</Label>
                    <Input
                      id={`day-title-${dayIndex}`}
                      value={day.title}
                      onChange={(e) => updateItinerary(dayIndex, "title", e.target.value)}
                      placeholder="e.g., AIRPORT | COLOMBO"
                    />
                  </div>

                  <div>
                    <Label>Activities</Label>
                    <div className="space-y-2 mt-2">
                      {day.activities.map((activity, activityIndex) => (
                        <div key={activityIndex} className="flex items-center space-x-2">
                          <Input
                            value={activity}
                            onChange={(e) => updateActivity(dayIndex, activityIndex, e.target.value)}
                            placeholder="e.g., Arrival/Board: Our Guide will Meet & Warmly Welcome You"
                          />
                          {day.activities.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeActivity(dayIndex, activityIndex)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button type="button" variant="outline" size="sm" onClick={() => addActivity(dayIndex)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Activity
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addItineraryDay}>
                <Plus className="w-4 h-4 mr-2" />
                Add Day
              </Button>
            </CardContent>
          </Card>

          {/* Status */}
          <Card>
            <CardHeader>
              <CardTitle>Publication Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-4">
            <Link href="/admin/packages">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Creating..." : "Create Package"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
