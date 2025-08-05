"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Clock, ChevronDown, ChevronRight, Mail, Phone } from "lucide-react"
import Navbar from "@/components/navbar"
import { notFound } from "next/navigation"
import { useState } from "react"

// This would typically come from a database or CMS
const packagesData = {
  "sri-lanka-at-a-glance": {
    title: "SRI LANKA AT A GLANCE",
    duration: "8 NIGHTS 9 DAYS",
    heroImage: "/placeholder.svg?height=500&width=600",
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
      {
        day: "DAY 03",
        title: "SIGIRIYA | KANDY",
        activities: [
          "Early morning climb Sigiriya Rock Fortress",
          "Breakfast at hotel",
          "Departure to Kandy",
          "Visit spice garden in Matale",
          "Check into Kandy hotel",
          "Evening visit to Temple of the Tooth",
          "Cultural dance performance",
          "Overnight stay in Kandy",
        ],
      },
      {
        day: "DAY 04",
        title: "KANDY | NUWARA ELIYA",
        activities: [
          "Morning city tour of Kandy",
          "Visit Royal Botanical Gardens",
          "Departure to Nuwara Eliya",
          "Visit tea plantation and factory",
          "Check into hill country hotel",
          "Evening exploration of Nuwara Eliya town",
          "Overnight stay in Nuwara Eliya",
        ],
      },
      {
        day: "DAY 05",
        title: "NUWARA ELIYA | ELLA",
        activities: [
          "Morning train journey to Ella",
          "Visit Nine Arch Bridge",
          "Little Adam's Peak hiking",
          "Check into Ella accommodation",
          "Sunset viewing",
          "Overnight stay in Ella",
        ],
      },
      {
        day: "DAY 06",
        title: "ELLA | UDAWALAWE",
        activities: [
          "Morning departure to Udawalawe",
          "Check into safari lodge",
          "Afternoon safari at Udawalawe National Park",
          "Visit Elephant Transit Home",
          "Evening at leisure",
          "Overnight stay near Udawalawe",
        ],
      },
      {
        day: "DAY 07",
        title: "UDAWALAWE | GALLE",
        activities: [
          "Morning departure to Galle",
          "Visit turtle hatchery en route",
          "Explore Galle Fort",
          "Walking tour of colonial architecture",
          "Check into beach hotel",
          "Evening at Galle Fort ramparts",
          "Overnight stay in Galle",
        ],
      },
      {
        day: "DAY 08",
        title: "GALLE | MIRISSA",
        activities: [
          "Morning transfer to Mirissa",
          "Whale watching excursion (seasonal)",
          "Relax at Mirissa Beach",
          "Visit Coconut Tree Point",
          "Beach activities and surfing",
          "Overnight stay in Mirissa",
        ],
      },
      {
        day: "DAY 09",
        title: "MIRISSA | DEPARTURE",
        activities: [
          "Morning at leisure on the beach",
          "Check out from hotel",
          "Transfer to Colombo Airport",
          "Departure",
        ],
      },
    ],
  },
  // Add other packages here...
}

interface PageProps {
  params: {
    slug: string
  }
}

export default function PackageDetailPage({ params }: PageProps) {
  const [expandedDay, setExpandedDay] = useState<string>("DAY 01")
  const packageData = packagesData[params.slug as keyof typeof packagesData]

  if (!packageData) {
    notFound()
  }

  const toggleDay = (day: string) => {
    setExpandedDay(expandedDay === day ? "" : day)
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <div className="text-sm text-gray-500">
            <Link href="/" className="hover:text-orange-500">
              Travellers Choice to Ceylon
            </Link>
            <span className="mx-2">{">"}</span>
            <span className="text-gray-700">{packageData.title}</span>
          </div>
        </div>

        {/* Page Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{packageData.title}</h1>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left Column - Image */}
          <div>
            <div className="relative h-96 mb-4">
              <Image
                src={packageData.heroImage || "/placeholder.svg"}
                alt={packageData.title}
                fill
                className="object-cover rounded-lg"
              />
            </div>

            {/* Duration and Inquire Button */}
            <div className="bg-orange-500 text-white p-4 rounded-lg flex items-center justify-between">
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                <span className="font-semibold">{packageData.duration}</span>
              </div>
              <Button
                className="bg-orange-600 hover:bg-orange-700 text-white px-6"
                onClick={() => (window.location.href = "/contact")}
              >
                INQUIRE
              </Button>
            </div>
          </div>

          {/* Right Column - Tour Summary */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Tour Summary</h2>
            <div className="space-y-3">
              {packageData.tourSummary.map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Itinerary Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Itinerary</h2>

          <div className="space-y-4">
            {packageData.itinerary.map((day, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleDay(day.day)}
                  className="w-full p-4 bg-gray-50 hover:bg-gray-100 flex items-center justify-between transition-colors"
                >
                  <span className="font-semibold text-gray-900">
                    {day.day} | {day.title}
                  </span>
                  {expandedDay === day.day ? (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-500" />
                  )}
                </button>

                {expandedDay === day.day && (
                  <div className="p-4 bg-white border-t border-gray-200">
                    <ul className="space-y-2">
                      {day.activities.map((activity, actIndex) => (
                        <li key={actIndex} className="flex items-start">
                          <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700">{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gray-50 p-8 rounded-lg">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Book This Package?</h3>
            <p className="text-gray-600 mb-6">Contact us today to customize this package or get more information</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8">
                <Phone className="w-4 h-4 mr-2" />
                Call Now: +94 77 123 4567
              </Button>
              <Button
                variant="outline"
                className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 bg-transparent"
              >
                <Mail className="w-4 h-4 mr-2" />
                Email Inquiry
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
