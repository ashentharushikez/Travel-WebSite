import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import { getDatabase } from "@/lib/mongodb"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid destination ID" }, { status: 400 })
    }

    const db = await getDatabase()
    const destination = await db.collection("destinations").findOne({ _id: new ObjectId(id) })

    if (!destination) {
      return NextResponse.json({ success: false, error: "Destination not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      destination: {
        ...destination,
        _id: destination._id.toString(),
      },
    })
  } catch (error) {
    console.error("Error fetching destination:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch destination" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid destination ID" }, { status: 400 })
    }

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

    const db = await getDatabase()

    // Check if slug already exists for other destinations
    const existingDestination = await db.collection("destinations").findOne({ slug, _id: { $ne: new ObjectId(id) } })
    if (existingDestination) {
      return NextResponse.json({ success: false, error: "Destination with this slug already exists" }, { status: 400 })
    }

    const updateData = {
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
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("destinations").updateOne({ _id: new ObjectId(id) }, { $set: updateData })

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: "Destination not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Destination updated successfully",
    })
  } catch (error) {
    console.error("Error updating destination:", error)
    return NextResponse.json({ success: false, error: "Failed to update destination" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid destination ID" }, { status: 400 })
    }

    const db = await getDatabase()
    const result = await db.collection("destinations").deleteOne({ _id: new ObjectId(id) })

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: "Destination not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Destination deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting destination:", error)
    return NextResponse.json({ success: false, error: "Failed to delete destination" }, { status: 500 })
  }
}
