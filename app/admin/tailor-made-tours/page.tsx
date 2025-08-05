"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  Eye,
  MessageCircle,
  Calendar,
  Users,
  MapPin,
  DollarSign,
  Clock,
  Download,
  CheckCircle,
} from "lucide-react"

interface TourSubmission {
  id: string
  name: string
  email: string
  phone: string
  country: string
  duration: string
  budget: string
  groupSize: string
  travelDates: string
  accommodation: string
  selectedDestinations: string[]
  selectedActivities: string[]
  specialRequests: string
  status: "new" | "contacted" | "quoted" | "booked" | "cancelled"
  submittedAt: string
  lastContact?: string
}

export default function TailorMadeToursAdmin() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedSubmission, setSelectedSubmission] = useState<TourSubmission | null>(null)

  // Mock data - replace with actual API calls
  const [submissions, setSubmissions] = useState<TourSubmission[]>([
    {
      id: "1",
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 555 123 4567",
      country: "United States",
      duration: "9-12",
      budget: "2000-3000",
      groupSize: "2",
      travelDates: "March 15-25, 2024",
      accommodation: "mid-range",
      selectedDestinations: ["colombo", "kandy", "sigiriya", "galle"],
      selectedActivities: ["cultural", "wildlife", "beaches"],
      specialRequests:
        "We are celebrating our anniversary and would love some romantic experiences. Also, my wife is vegetarian.",
      status: "new",
      submittedAt: "2024-01-15T10:30:00Z",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+44 20 7946 0958",
      country: "United Kingdom",
      duration: "6-8",
      budget: "1000-2000",
      groupSize: "1",
      travelDates: "April 10-18, 2024",
      accommodation: "budget",
      selectedDestinations: ["ella", "yala", "mirissa"],
      selectedActivities: ["hiking", "wildlife", "wellness"],
      specialRequests: "Solo female traveler. Looking for safe accommodations and guided tours.",
      status: "contacted",
      submittedAt: "2024-01-14T14:20:00Z",
      lastContact: "2024-01-15T09:00:00Z",
    },
    {
      id: "3",
      name: "Michael Chen",
      email: "m.chen@email.com",
      phone: "+61 2 9876 5432",
      country: "Australia",
      duration: "13-15",
      budget: "3000+",
      groupSize: "5-8",
      travelDates: "May 20 - June 5, 2024",
      accommodation: "luxury",
      selectedDestinations: ["colombo", "kandy", "sigiriya", "ella", "yala", "galle", "mirissa"],
      selectedActivities: ["cultural", "wildlife", "food", "beaches"],
      specialRequests:
        "Family trip with elderly parents. Need accessible accommodations and comfortable transportation.",
      status: "quoted",
      submittedAt: "2024-01-13T16:45:00Z",
      lastContact: "2024-01-14T11:30:00Z",
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800"
      case "contacted":
        return "bg-yellow-100 text-yellow-800"
      case "quoted":
        return "bg-purple-100 text-purple-800"
      case "booked":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const updateStatus = (id: string, newStatus: TourSubmission["status"]) => {
    setSubmissions((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, status: newStatus, lastContact: new Date().toISOString() } : sub)),
    )
  }

  const sendWhatsAppMessage = (submission: TourSubmission) => {
    const message = `Hello ${submission.name}! Thank you for your tailor-made tour inquiry. 

Tour Details:
📅 Duration: ${submission.duration} days
👥 Group Size: ${submission.groupSize} people
💰 Budget: $${submission.budget}
📍 Destinations: ${submission.selectedDestinations.join(", ")}
🏨 Accommodation: ${submission.accommodation}

We'll prepare a customized itinerary for you shortly. Our travel expert will contact you within 24 hours.

Best regards,
Traveler's Choice Sri Lanka`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${submission.phone.replace(/[^0-9]/g, "")}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")

    updateStatus(submission.id, "contacted")
  }

  const filteredSubmissions = submissions.filter((submission) => {
    const matchesSearch =
      submission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.country.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || submission.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: submissions.length,
    new: submissions.filter((s) => s.status === "new").length,
    contacted: submissions.filter((s) => s.status === "contacted").length,
    quoted: submissions.filter((s) => s.status === "quoted").length,
    booked: submissions.filter((s) => s.status === "booked").length,
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Tailor-Made Tour Submissions</h1>
          <p className="text-gray-600">Manage custom tour requests and communicate with potential clients</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Submissions</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">New</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.new}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <MessageCircle className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Contacted</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.contacted}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Quoted</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.quoted}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Booked</p>
                  <p className="text-2xl font-bold text-green-600">{stats.booked}</p>
                </div>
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
                    placeholder="Search by name, email, or country..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="contacted">Contacted</SelectItem>
                    <SelectItem value="quoted">Quoted</SelectItem>
                    <SelectItem value="booked">Booked</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submissions List */}
        <div className="space-y-4">
          {filteredSubmissions.map((submission) => (
            <Card key={submission.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{submission.name}</h3>
                      <Badge className={getStatusColor(submission.status)}>
                        {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {submission.duration} days
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2" />
                        {submission.groupSize} people
                      </div>
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-2" />${submission.budget}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {submission.selectedDestinations.length} destinations
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {submission.selectedDestinations.slice(0, 3).map((dest) => (
                        <Badge key={dest} variant="secondary" className="text-xs">
                          {dest.charAt(0).toUpperCase() + dest.slice(1)}
                        </Badge>
                      ))}
                      {submission.selectedDestinations.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{submission.selectedDestinations.length - 3} more
                        </Badge>
                      )}
                    </div>

                    <p className="text-sm text-gray-500">
                      Submitted: {new Date(submission.submittedAt).toLocaleDateString()} • Email: {submission.email} •
                      Phone: {submission.phone}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" onClick={() => setSelectedSubmission(submission)}>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Tour Submission Details</DialogTitle>
                        </DialogHeader>
                        {selectedSubmission && (
                          <div className="space-y-6">
                            {/* Personal Information */}
                            <div>
                              <h4 className="font-semibold mb-3">Personal Information</h4>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <strong>Name:</strong> {selectedSubmission.name}
                                </div>
                                <div>
                                  <strong>Email:</strong> {selectedSubmission.email}
                                </div>
                                <div>
                                  <strong>Phone:</strong> {selectedSubmission.phone}
                                </div>
                                <div>
                                  <strong>Country:</strong> {selectedSubmission.country}
                                </div>
                              </div>
                            </div>

                            {/* Travel Details */}
                            <div>
                              <h4 className="font-semibold mb-3">Travel Details</h4>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <strong>Duration:</strong> {selectedSubmission.duration} days
                                </div>
                                <div>
                                  <strong>Group Size:</strong> {selectedSubmission.groupSize} people
                                </div>
                                <div>
                                  <strong>Budget:</strong> ${selectedSubmission.budget} per person
                                </div>
                                <div>
                                  <strong>Travel Dates:</strong> {selectedSubmission.travelDates}
                                </div>
                                <div>
                                  <strong>Accommodation:</strong> {selectedSubmission.accommodation}
                                </div>
                              </div>
                            </div>

                            {/* Destinations */}
                            <div>
                              <h4 className="font-semibold mb-3">Selected Destinations</h4>
                              <div className="flex flex-wrap gap-2">
                                {selectedSubmission.selectedDestinations.map((dest) => (
                                  <Badge key={dest} variant="secondary">
                                    {dest.charAt(0).toUpperCase() + dest.slice(1)}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            {/* Activities */}
                            <div>
                              <h4 className="font-semibold mb-3">Selected Activities</h4>
                              <div className="flex flex-wrap gap-2">
                                {selectedSubmission.selectedActivities.map((activity) => (
                                  <Badge key={activity} variant="outline">
                                    {activity.charAt(0).toUpperCase() + activity.slice(1)}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            {/* Special Requests */}
                            {selectedSubmission.specialRequests && (
                              <div>
                                <h4 className="font-semibold mb-3">Special Requests</h4>
                                <p className="text-sm bg-gray-50 p-3 rounded-lg">
                                  {selectedSubmission.specialRequests}
                                </p>
                              </div>
                            )}

                            {/* Status Update */}
                            <div>
                              <h4 className="font-semibold mb-3">Update Status</h4>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateStatus(selectedSubmission.id, "contacted")}
                                >
                                  Mark as Contacted
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateStatus(selectedSubmission.id, "quoted")}
                                >
                                  Mark as Quoted
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateStatus(selectedSubmission.id, "booked")}
                                >
                                  Mark as Booked
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>

                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => sendWhatsAppMessage(submission)}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp
                    </Button>

                    <Select
                      value={submission.status}
                      onValueChange={(value) => updateStatus(submission.id, value as TourSubmission["status"])}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="contacted">Contacted</SelectItem>
                        <SelectItem value="quoted">Quoted</SelectItem>
                        <SelectItem value="booked">Booked</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredSubmissions.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-gray-400 mb-4">
                <Users className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No submissions found</h3>
              <p className="text-gray-500">
                {searchTerm || statusFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "Tour submissions will appear here when customers submit the form"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
