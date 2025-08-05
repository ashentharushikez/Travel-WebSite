"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Car, Plane, Train, Search, Loader2 } from "lucide-react"
import type { Vehicle, VehicleFormData } from "@/lib/models/vehicle"
import ImageUpload from "@/components/image-upload"

export default function VehiclesManagement() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState<VehicleFormData>({
    name: "",
    type: "private-car",
    price: "",
    image: "",
    description: "",
    features: "",
    capacity: "",
    category: "",
    status: "active",
  })

  const [imagePublicId, setImagePublicId] = useState<string>("")

  // Fetch vehicles from API
  const fetchVehicles = async () => {
    try {
      setIsLoading(true)
      const response = await fetch("/api/vehicles")
      if (!response.ok) throw new Error("Failed to fetch vehicles")

      const data = await response.json()
      setVehicles(data.vehicles)
    } catch (error) {
      console.error("Error fetching vehicles:", error)
      alert("Failed to load vehicles. Please refresh the page.")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchVehicles()
  }, [])

  const resetForm = () => {
    setFormData({
      name: "",
      type: "private-car",
      price: "",
      image: "",
      description: "",
      features: "",
      capacity: "",
      category: "",
      status: "active",
    })
    setImagePublicId("")
  }

  const handleAddVehicle = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/vehicles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          imagePublicId,
        }),
      })

      if (!response.ok) throw new Error("Failed to create vehicle")

      await fetchVehicles()
      resetForm()
      setIsAddDialogOpen(false)
      alert("Vehicle added successfully!")
    } catch (error) {
      console.error("Error creating vehicle:", error)
      alert("Failed to create vehicle. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEditVehicle = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingVehicle) return

    setIsSubmitting(true)

    try {
      const response = await fetch(`/api/vehicles/${editingVehicle._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          imagePublicId,
        }),
      })

      if (!response.ok) throw new Error("Failed to update vehicle")

      await fetchVehicles()
      resetForm()
      setIsEditDialogOpen(false)
      setEditingVehicle(null)
      alert("Vehicle updated successfully!")
    } catch (error) {
      console.error("Error updating vehicle:", error)
      alert("Failed to update vehicle. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteVehicle = async (id: string) => {
    if (!confirm("Are you sure you want to delete this vehicle?")) return

    try {
      const response = await fetch(`/api/vehicles/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete vehicle")

      await fetchVehicles()
      alert("Vehicle deleted successfully!")
    } catch (error) {
      console.error("Error deleting vehicle:", error)
      alert("Failed to delete vehicle. Please try again.")
    }
  }

  const openEditDialog = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle)
    setFormData({
      name: vehicle.name,
      type: vehicle.type,
      price: vehicle.price.toString(),
      image: vehicle.image,
      description: vehicle.description,
      features: vehicle.features.join(", "),
      capacity: vehicle.capacity,
      category: vehicle.category,
      status: vehicle.status,
    })
    setImagePublicId(vehicle.imagePublicId || "")
    setIsEditDialogOpen(true)
  }

  // Filter vehicles based on search and filters
  const filteredVehicles = vehicles.filter((vehicle) => {
    const matchesSearch =
      vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.category.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = filterType === "all" || vehicle.type === filterType
    const matchesStatus = filterStatus === "all" || vehicle.status === filterStatus

    return matchesSearch && matchesType && matchesStatus
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "private-car":
        return <Car className="w-4 h-4" />
      case "airport-transfer":
        return <Plane className="w-4 h-4" />
      case "train":
        return <Train className="w-4 h-4" />
      default:
        return <Car className="w-4 h-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "private-car":
        return "bg-blue-100 text-blue-800"
      case "airport-transfer":
        return "bg-green-100 text-green-800"
      case "train":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    return status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading vehicles...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Vehicle Management</h1>
              <p className="text-gray-600">Manage transport vehicles and services</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={resetForm}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Vehicle
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Vehicle</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddVehicle} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Vehicle Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Luxury SUV (1-6 passengers)"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <Label htmlFor="type">Vehicle Type *</Label>
                      <Select
                        value={formData.type}
                        onValueChange={(value: any) => setFormData((prev) => ({ ...prev, type: value }))}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="private-car">Private Car</SelectItem>
                          <SelectItem value="airport-transfer">Airport Transfer</SelectItem>
                          <SelectItem value="train">Train Journey</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Price (USD) *</Label>
                      <Input
                        id="price"
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                        placeholder="45"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <Label htmlFor="capacity">Capacity *</Label>
                      <Input
                        id="capacity"
                        value={formData.capacity}
                        onChange={(e) => setFormData((prev) => ({ ...prev, capacity: e.target.value }))}
                        placeholder="1-4 passengers"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Input
                      id="category"
                      value={formData.category}
                      onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                      placeholder="Private Car with Driver"
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <Label>Vehicle Image</Label>
                    <ImageUpload
                      value={formData.image}
                      onChange={(url, publicId) => {
                        setFormData((prev) => ({ ...prev, image: url }))
                        if (publicId) setImagePublicId(publicId)
                      }}
                      onRemove={() => {
                        setFormData((prev) => ({ ...prev, image: "" }))
                        setImagePublicId("")
                      }}
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                      placeholder="Detailed description of the vehicle and its benefits"
                      rows={3}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <Label htmlFor="features">Features (comma-separated) *</Label>
                    <Textarea
                      id="features"
                      value={formData.features}
                      onChange={(e) => setFormData((prev) => ({ ...prev, features: e.target.value }))}
                      placeholder="Air Conditioning, Professional Driver, Fuel Included, Insurance"
                      rows={2}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value: any) => setFormData((prev) => ({ ...prev, status: value }))}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsAddDialogOpen(false)}
                      disabled={isSubmitting}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Adding...
                        </>
                      ) : (
                        "Add Vehicle"
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Vehicles</p>
                  <p className="text-3xl font-bold text-gray-900">{vehicles.length}</p>
                </div>
                <Car className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Vehicles</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {vehicles.filter((v) => v.status === "active").length}
                  </p>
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
                  <p className="text-sm font-medium text-gray-600">Private Cars</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {vehicles.filter((v) => v.type === "private-car").length}
                  </p>
                </div>
                <Car className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Airport Transfers</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {vehicles.filter((v) => v.type === "airport-transfer").length}
                  </p>
                </div>
                <Plane className="w-8 h-8 text-green-600" />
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
                    placeholder="Search vehicles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="private-car">Private Car</SelectItem>
                    <SelectItem value="airport-transfer">Airport Transfer</SelectItem>
                    <SelectItem value="train">Train Journey</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <Card key={vehicle._id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image
                  src={vehicle.image || "/placeholder.svg?height=200&width=300&text=No+Image"}
                  alt={vehicle.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Badge className={getTypeColor(vehicle.type)}>
                    {getTypeIcon(vehicle.type)}
                    <span className="ml-1 capitalize">{vehicle.type.replace("-", " ")}</span>
                  </Badge>
                  <Badge className={getStatusColor(vehicle.status)}>{vehicle.status}</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold">{vehicle.name}</h3>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">${vehicle.price}</p>
                    <p className="text-sm text-gray-500">per day</p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-3">{vehicle.capacity}</p>
                <p className="text-sm text-gray-700 mb-4 line-clamp-2">{vehicle.description}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {vehicle.features.slice(0, 3).map((feature, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                  {vehicle.features.length > 3 && (
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">+{vehicle.features.length - 3} more</span>
                  )}
                </div>

                <div className="flex justify-between items-center">
                  <p className="text-xs text-gray-500">{vehicle.category}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => openEditDialog(vehicle)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteVehicle(vehicle._id!)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredVehicles.length === 0 && (
          <div className="text-center py-12">
            <Car className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No vehicles found</h3>
            <p className="text-gray-600">Try adjusting your search or filters, or add a new vehicle.</p>
          </div>
        )}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Vehicle</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditVehicle} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-name">Vehicle Name *</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <Label htmlFor="edit-type">Vehicle Type *</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value: any) => setFormData((prev) => ({ ...prev, type: value }))}
                  disabled={isSubmitting}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="private-car">Private Car</SelectItem>
                    <SelectItem value="airport-transfer">Airport Transfer</SelectItem>
                    <SelectItem value="train">Train Journey</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-price">Price (USD) *</Label>
                <Input
                  id="edit-price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <Label htmlFor="edit-capacity">Capacity *</Label>
                <Input
                  id="edit-capacity"
                  value={formData.capacity}
                  onChange={(e) => setFormData((prev) => ({ ...prev, capacity: e.target.value }))}
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="edit-category">Category *</Label>
              <Input
                id="edit-category"
                value={formData.category}
                onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                required
                disabled={isSubmitting}
              />
            </div>

            <div>
              <Label>Vehicle Image</Label>
              <ImageUpload
                value={formData.image}
                onChange={(url, publicId) => {
                  setFormData((prev) => ({ ...prev, image: url }))
                  if (publicId) setImagePublicId(publicId)
                }}
                onRemove={() => {
                  setFormData((prev) => ({ ...prev, image: "" }))
                  setImagePublicId("")
                }}
                disabled={isSubmitting}
              />
            </div>

            <div>
              <Label htmlFor="edit-description">Description *</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                rows={3}
                required
                disabled={isSubmitting}
              />
            </div>

            <div>
              <Label htmlFor="edit-features">Features (comma-separated) *</Label>
              <Textarea
                id="edit-features"
                value={formData.features}
                onChange={(e) => setFormData((prev) => ({ ...prev, features: e.target.value }))}
                rows={2}
                required
                disabled={isSubmitting}
              />
            </div>

            <div>
              <Label htmlFor="edit-status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: any) => setFormData((prev) => ({ ...prev, status: value }))}
                disabled={isSubmitting}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Update Vehicle"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
