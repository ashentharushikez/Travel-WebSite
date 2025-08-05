import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { ObjectId } from "mongodb"

export interface TailorMadeTour {
  _id?: string | ObjectId
  customerName: string
  email: string
  phone: string
  country: string
  destinations: string[]
  duration: string
  budget: string
  travelDates: {
    flexible: boolean
    preferredStart?: string
    preferredEnd?: string
  }
  groupSize: {
    adults: number
    children: number
  }
  accommodation: string
  interests: string[]
  specialRequests: string
  status: "pending" | "in-review" | "quoted" | "confirmed" | "completed" | "cancelled"
  quotedPrice?: number
  notes?: string
  assignedAgent?: string
  createdAt: Date | string
  updatedAt: Date | string
}

export async function GET() {
  try {
    const db = await getDatabase()
    const tailorMadeTours = await db.collection("tailor_made_tours").find({}).sort({ createdAt: -1 }).toArray()

    return NextResponse.json({
      success: true,
      tailorMadeTours: tailorMadeTours.map((tour) => ({
        ...tour,
        _id: tour._id.toString(),
      })),
    })
  } catch (error) {
    console.error("Error fetching tailor made tours:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch tailor made tours" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      customerName,
      email,
      phone,
      country,
      destinations,
      duration,
      budget,
      travelDates,
      groupSize,
      accommodation,
      interests,
      specialRequests,
    } = body

    // Validate required fields
    if (!customerName || !email || !phone || !destinations || !duration || !budget) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()

    const tailorMadeTourData: Omit<TailorMadeTour, "_id"> = {
      customerName,
      email,
      phone,
      country: country || "",
      destinations: Array.isArray(destinations) ? destinations : [destinations],
      duration,
      budget,
      travelDates: travelDates || { flexible: true },
      groupSize: groupSize || { adults: 2, children: 0 },
      accommodation: accommodation || "Standard",
      interests: Array.isArray(interests) ? interests : [],
      specialRequests: specialRequests || "",
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("tailor_made_tours").insertOne(tailorMadeTourData)

    return NextResponse.json({
      success: true,
      tailorMadeTour: {
        ...tailorMadeTourData,
        _id: result.insertedId.toString(),
      },
    })
  } catch (error) {
    console.error("Error creating tailor made tour:", error)
    return NextResponse.json({ success: false, error: "Failed to create tailor made tour" }, { status: 500 })
  }
}
