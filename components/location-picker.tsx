"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Navigation, Search, X, Loader2, Check } from "lucide-react"

interface LocationPickerProps {
  label: string
  value: string
  onChange: (location: string, coordinates?: { lat: number; lng: number }) => void
  placeholder: string
}

export default function LocationPicker({ label, value, onChange, placeholder }: LocationPickerProps) {
  const [isMapOpen, setIsMapOpen] = useState(false)
  const [isLoadingLocation, setIsLoadingLocation] = useState(false)
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCoordinates, setSelectedCoordinates] = useState<{ lat: number; lng: number } | null>(null)
  const [mapClickPosition, setMapClickPosition] = useState<{ lat: number; lng: number } | null>(null)

  // Popular locations in Sri Lanka with accurate coordinates
  const popularLocations = [
    { name: "Bandaranaike International Airport (CMB)", coordinates: { lat: 7.1808, lng: 79.8841 }, type: "airport" },
    { name: "Colombo Fort Railway Station", coordinates: { lat: 6.9344, lng: 79.8428 }, type: "station" },
    { name: "Galle Face Green, Colombo", coordinates: { lat: 6.9271, lng: 79.8612 }, type: "attraction" },
    { name: "Temple of the Sacred Tooth Relic, Kandy", coordinates: { lat: 7.2906, lng: 80.6337 }, type: "attraction" },
    { name: "Sigiriya Rock Fortress", coordinates: { lat: 7.957, lng: 80.7603 }, type: "attraction" },
    { name: "Galle Fort", coordinates: { lat: 6.0329, lng: 80.2168 }, type: "attraction" },
    { name: "Mirissa Beach", coordinates: { lat: 5.9487, lng: 80.4565 }, type: "beach" },
    { name: "Ella Railway Station", coordinates: { lat: 6.8721, lng: 81.0462 }, type: "station" },
    { name: "Nuwara Eliya Town Center", coordinates: { lat: 6.9497, lng: 80.7891 }, type: "city" },
    { name: "Yala National Park Entrance", coordinates: { lat: 6.3725, lng: 81.5185 }, type: "park" },
    { name: "Negombo Beach", coordinates: { lat: 7.2083, lng: 79.8358 }, type: "beach" },
    { name: "Anuradhapura Ancient City", coordinates: { lat: 8.3114, lng: 80.4037 }, type: "attraction" },
  ]

  // Get current location using browser geolocation
  const getCurrentLocation = () => {
    setIsLoadingLocation(true)

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.")
      setIsLoadingLocation(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        const coordinates = { lat: latitude, lng: longitude }
        setSelectedCoordinates(coordinates)
        setMapClickPosition(coordinates)

        // Create a descriptive location name
        const locationName = `Current Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`
        onChange(locationName, coordinates)
        setIsLoadingLocation(false)
        setIsMapOpen(false)
      },
      (error) => {
        console.error("Error getting location:", error)
        let errorMessage = "Unable to get your current location."

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access denied. Please enable location permissions."
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable."
            break
          case error.TIMEOUT:
            errorMessage = "Location request timed out."
            break
        }

        alert(errorMessage)
        setIsLoadingLocation(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    )
  }

  // Search locations
  const searchLocations = (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    // Filter popular locations based on search query
    const filtered = popularLocations.filter(
      (location) =>
        location.name.toLowerCase().includes(query.toLowerCase()) ||
        location.type.toLowerCase().includes(query.toLowerCase()),
    )

    setSearchResults(filtered)
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchLocations(searchQuery)
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [searchQuery])

  const selectLocation = (location: { name: string; coordinates: { lat: number; lng: number } }) => {
    onChange(location.name, location.coordinates)
    setSelectedCoordinates(location.coordinates)
    setMapClickPosition(location.coordinates)
    setIsMapOpen(false)
    setSearchQuery("")
    setSearchResults([])
  }

  // Handle map click
  const handleMapClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    // Convert click position to approximate coordinates (mock calculation)
    // In a real app, you'd use actual map coordinates
    const lat = 7.8731 - (y / rect.height) * 3.5 // Sri Lanka latitude range approximation
    const lng = 79.8612 + (x / rect.width) * 2.5 // Sri Lanka longitude range approximation

    const coordinates = { lat: Number.parseFloat(lat.toFixed(4)), lng: Number.parseFloat(lng.toFixed(4)) }
    setMapClickPosition(coordinates)
    setSelectedCoordinates(coordinates)

    const locationName = `Selected Location (${coordinates.lat}, ${coordinates.lng})`
    onChange(locationName, coordinates)
  }

  const confirmMapSelection = () => {
    if (mapClickPosition) {
      setIsMapOpen(false)
      setSearchQuery("")
      setSearchResults([])
    }
  }

  return (
    <div className="relative">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <Input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="pl-10 h-12 text-lg"
          />
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsMapOpen(true)}
          className="h-12 px-4 bg-white hover:bg-gray-50"
          title="Select on map"
        >
          <Search className="w-5 h-5" />
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={getCurrentLocation}
          disabled={isLoadingLocation}
          className="h-12 px-4 bg-white hover:bg-gray-50"
          title="Use current location"
        >
          {isLoadingLocation ? <Loader2 className="w-5 h-5 animate-spin" /> : <Navigation className="w-5 h-5" />}
        </Button>
      </div>

      {/* Location Picker Modal */}
      {isMapOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <CardContent className="p-0">
              {/* Header */}
              <div className="p-6 border-b flex items-center justify-between bg-white">
                <h3 className="text-xl font-bold">Select {label}</h3>
                <Button variant="ghost" size="sm" onClick={() => setIsMapOpen(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="flex">
                {/* Map Section */}
                <div className="flex-1">
                  {/* Interactive Map */}
                  <div
                    className="h-96 bg-gradient-to-br from-green-100 to-blue-100 relative overflow-hidden cursor-crosshair"
                    onClick={handleMapClick}
                    title="Click on the map to select a location"
                  >
                    {/* Map Background with Sri Lanka outline */}
                    <div className="absolute inset-0">
                      <svg viewBox="0 0 400 300" className="w-full h-full opacity-20">
                        {/* Simplified Sri Lanka shape */}
                        <path
                          d="M200 50 L220 70 L240 90 L250 120 L245 150 L240 180 L230 210 L220 240 L200 260 L180 250 L160 230 L150 200 L155 170 L160 140 L170 110 L180 80 L200 50 Z"
                          fill="#10b981"
                          stroke="#059669"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>

                    {/* Grid overlay */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="grid grid-cols-10 grid-rows-8 h-full">
                        {Array.from({ length: 80 }).map((_, i) => (
                          <div key={i} className="border border-gray-400"></div>
                        ))}
                      </div>
                    </div>

                    {/* Popular location markers */}
                    {popularLocations.map((location, index) => {
                      // Convert coordinates to pixel positions (mock calculation)
                      const x = ((location.coordinates.lng - 79.5) / 2.5) * 100
                      const y = ((8.5 - location.coordinates.lat) / 3.5) * 100

                      return (
                        <div
                          key={index}
                          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                          style={{ left: `${Math.max(5, Math.min(95, x))}%`, top: `${Math.max(5, Math.min(95, y))}%` }}
                          onClick={(e) => {
                            e.stopPropagation()
                            selectLocation(location)
                          }}
                        >
                          <div className="w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-lg group-hover:scale-125 transition-transform"></div>
                          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                            {location.name}
                          </div>
                        </div>
                      )
                    })}

                    {/* Selected location marker */}
                    {mapClickPosition && (
                      <div
                        className="absolute transform -translate-x-1/2 -translate-y-1/2"
                        style={{
                          left: `${((mapClickPosition.lng - 79.5) / 2.5) * 100}%`,
                          top: `${((8.5 - mapClickPosition.lat) / 3.5) * 100}%`,
                        }}
                      >
                        <div className="w-6 h-6 bg-red-500 rounded-full border-3 border-white shadow-lg animate-pulse"></div>
                        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                          Selected: {mapClickPosition.lat}, {mapClickPosition.lng}
                        </div>
                      </div>
                    )}

                    {/* Instructions */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                      <p className="text-sm font-medium text-gray-800">
                        Click anywhere on the map to select a location
                      </p>
                      <p className="text-xs text-gray-600 mt-1">Blue dots are popular destinations</p>
                    </div>
                  </div>

                  {/* Map Controls */}
                  <div className="p-4 bg-gray-50 border-t flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                      <Button
                        onClick={getCurrentLocation}
                        disabled={isLoadingLocation}
                        className="bg-blue-500 hover:bg-blue-600 text-white"
                      >
                        {isLoadingLocation ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Getting location...
                          </>
                        ) : (
                          <>
                            <Navigation className="w-4 h-4 mr-2" />
                            Use Current Location
                          </>
                        )}
                      </Button>

                      {mapClickPosition && (
                        <div className="text-sm text-gray-600">
                          Selected: {mapClickPosition.lat}, {mapClickPosition.lng}
                        </div>
                      )}
                    </div>

                    {mapClickPosition && (
                      <Button onClick={confirmMapSelection} className="bg-green-500 hover:bg-green-600 text-white">
                        <Check className="w-4 h-4 mr-2" />
                        Confirm Selection
                      </Button>
                    )}
                  </div>
                </div>

                {/* Sidebar */}
                <div className="w-80 border-l bg-white">
                  {/* Search */}
                  <div className="p-4 border-b">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search locations..."
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Location Results */}
                  <div className="max-h-80 overflow-y-auto">
                    {searchQuery && searchResults.length > 0 && (
                      <div className="p-4">
                        <h4 className="font-semibold mb-3 text-gray-800">Search Results</h4>
                        <div className="space-y-2">
                          {searchResults.map((location, index) => (
                            <button
                              key={index}
                              onClick={() => selectLocation(location)}
                              className="w-full text-left p-3 hover:bg-blue-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                            >
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 text-blue-500 mr-3 flex-shrink-0" />
                                <div>
                                  <div className="font-medium text-gray-800">{location.name}</div>
                                  <div className="text-xs text-gray-500 capitalize">{location.type}</div>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {!searchQuery && (
                      <div className="p-4">
                        <h4 className="font-semibold mb-3 text-gray-800">Popular Locations</h4>
                        <div className="space-y-2">
                          {popularLocations.map((location, index) => (
                            <button
                              key={index}
                              onClick={() => selectLocation(location)}
                              className="w-full text-left p-3 hover:bg-blue-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                            >
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 text-blue-500 mr-3 flex-shrink-0" />
                                <div>
                                  <div className="font-medium text-gray-800">{location.name}</div>
                                  <div className="text-xs text-gray-500 capitalize">{location.type}</div>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchQuery && searchResults.length === 0 && (
                      <div className="p-8 text-center text-gray-500">
                        <MapPin className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                        <p className="font-medium">No locations found</p>
                        <p className="text-sm">Try searching for a different location</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
