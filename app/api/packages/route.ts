import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { ObjectId } from "mongodb"

export interface Package {
  _id?: string | ObjectId
  title: string
  slug: string
  description: string
  shortDescription: string
  price: number
  duration: string
  image: string
  imagePublicId?: string
  gallery: string[]
  highlights: string[]
  itinerary: Array<{
    day: number
    title: string
    description: string
    activities: string[]
  }>
  inclusions: string[]
  exclusions: string[]
  category: string
  difficulty: "Easy" | "Moderate" | "Challenging"
  groupSize: string
  bestTime: string
  status: "active" | "inactive"
  featured: boolean
  createdAt: Date | string
  updatedAt: Date | string
}

export async function GET() {
  try {
    const db = await getDatabase()
    const packages = await db.collection("packages").find({}).sort({ createdAt: -1 }).toArray()

    return NextResponse.json({
      success: true,
      packages: packages.map((pkg) => ({
        ...pkg,
        _id: pkg._id.toString(),
      })),
    })
  } catch (error) {
    console.error("Error fetching packages:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch packages" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      slug,
      description,
      shortDescription,
      price,
      duration,
      image,
      imagePublicId,
      gallery,
      highlights,
      itinerary,
      inclusions,
      exclusions,
      category,
      difficulty,
      groupSize,
      bestTime,
      status,
      featured,
    } = body

    // Validate required fields
    if (!title || !slug || !description || !price || !duration) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()

    // Check if slug already exists
    const existingPackage = await db.collection("packages").findOne({ slug })
    if (existingPackage) {
      return NextResponse.json({ success: false, error: "Package with this slug already exists" }, { status: 400 })
    }

    const packageData: Omit<Package, "_id"> = {
      title,
      slug,
      description,
      shortDescription: shortDescription || "",
      price: Number.parseFloat(price),
      duration,
      image: image || `/placeholder.svg?height=400&width=600&text=${encodeURIComponent(title)}`,
      imagePublicId: imagePublicId || "",
      gallery: gallery || [],
      highlights: highlights || [],
      itinerary: itinerary || [],
      inclusions: inclusions || [],
      exclusions: exclusions || [],
      category: category || "Adventure",
      difficulty: difficulty || "Easy",
      groupSize: groupSize || "2-15 people",
      bestTime: bestTime || "Year round",
      status: status || "active",
      featured: featured || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("packages").insertOne(packageData)

    return NextResponse.json({
      success: true,
      package: {
        ...packageData,
        _id: result.insertedId.toString(),
      },
    })
  } catch (error) {
    console.error("Error creating package:", error)
    return NextResponse.json({ success: false, error: "Failed to create package" }, { status: 500 })
  }
}
