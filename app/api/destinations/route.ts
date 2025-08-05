import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { ObjectId } from "mongodb"

export interface Destination {
  _id?: string | ObjectId
  name: string
  slug: string
  description: string
  shortDescription: string
  image: string
  imagePublicId?: string
  gallery: string[]
  highlights: string[]
  bestTime: string
  duration: string
  activities: string[]
  attractions: Array<{
    name: string
    description: string
    image?: string
  }>
  location: {
    province: string
    district: string
    coordinates?: {
      lat: number
      lng: number
    }
  }
  category: string
  difficulty: "Easy" | "Moderate" | "Challenging"
  status: "active" | "inactive"
  featured: boolean
  createdAt: Date | string
  updatedAt: Date | string
}

export async function GET() {
  try {
    const db = await getDatabase()
    const destinations = await db.collection("destinations").find({}).sort({ createdAt: -1 }).toArray()

    return NextResponse.json({
      success: true,
      destinations: destinations.map((dest) => ({
        ...dest,
        _id: dest._id.toString(),
      })),
    })
  } catch (error) {
    console.error("Error fetching destinations:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch destinations" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      slug,
      description,
      shortDescription,
      image,
      imagePublicId,
      gallery,
      highlights,
      bestTime,
      duration,
      activities,
      attractions,
      location,
      category,
      difficulty,
      status,
      featured,
    } = body

    // Validate required fields
    if (!name || !slug || !description) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()

    // Check if slug already exists
    const existingDestination = await db.collection("destinations").findOne({ slug })
    if (existingDestination) {
      return NextResponse.json({ success: false, error: "Destination with this slug already exists" }, { status: 400 })
    }

    const destinationData: Omit<Destination, "_id"> = {
      name,
      slug,
      description,
      shortDescription: shortDescription || "",
      image: image || `/placeholder.svg?height=400&width=600&text=${encodeURIComponent(name)}`,
      imagePublicId: imagePublicId || "",
      gallery: gallery || [],
      highlights: highlights || [],
      bestTime: bestTime || "Year round",
      duration: duration || "1-2 days",
      activities: activities || [],
      attractions: attractions || [],
      location: location || { province: "", district: "" },
      category: category || "Cultural",
      difficulty: difficulty || "Easy",
      status: status || "active",
      featured: featured || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("destinations").insertOne(destinationData)

    return NextResponse.json({
      success: true,
      destination: {
        ...destinationData,
        _id: result.insertedId.toString(),
      },
    })
  } catch (error) {
    console.error("Error creating destination:", error)
    return NextResponse.json({ success: false, error: "Failed to create destination" }, { status: 500 })
  }
}
