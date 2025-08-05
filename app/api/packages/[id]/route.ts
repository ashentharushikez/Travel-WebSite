import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import { getDatabase } from "@/lib/mongodb"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid package ID" }, { status: 400 })
    }

    const db = await getDatabase()
    const packageData = await db.collection("packages").findOne({ _id: new ObjectId(id) })

    if (!packageData) {
      return NextResponse.json({ success: false, error: "Package not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      package: {
        ...packageData,
        _id: packageData._id.toString(),
      },
    })
  } catch (error) {
    console.error("Error fetching package:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch package" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid package ID" }, { status: 400 })
    }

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

    const db = await getDatabase()

    // Check if slug already exists for other packages
    const existingPackage = await db.collection("packages").findOne({ slug, _id: { $ne: new ObjectId(id) } })
    if (existingPackage) {
      return NextResponse.json({ success: false, error: "Package with this slug already exists" }, { status: 400 })
    }

    const updateData = {
      title,
      slug,
      description,
      shortDescription,
      price: Number.parseFloat(price),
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
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("packages").updateOne({ _id: new ObjectId(id) }, { $set: updateData })

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: "Package not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Package updated successfully",
    })
  } catch (error) {
    console.error("Error updating package:", error)
    return NextResponse.json({ success: false, error: "Failed to update package" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid package ID" }, { status: 400 })
    }

    const db = await getDatabase()
    const result = await db.collection("packages").deleteOne({ _id: new ObjectId(id) })

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: "Package not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Package deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting package:", error)
    return NextResponse.json({ success: false, error: "Failed to delete package" }, { status: 500 })
  }
}
