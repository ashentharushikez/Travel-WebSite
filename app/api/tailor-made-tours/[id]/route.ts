import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import { getDatabase } from "@/lib/mongodb"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid tour ID" }, { status: 400 })
    }

    const db = await getDatabase()
    const tour = await db.collection("tailor_made_tours").findOne({ _id: new ObjectId(id) })

    if (!tour) {
      return NextResponse.json({ success: false, error: "Tour not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      tailorMadeTour: {
        ...tour,
        _id: tour._id.toString(),
      },
    })
  } catch (error) {
    console.error("Error fetching tour:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch tour" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid tour ID" }, { status: 400 })
    }

    const { status, quotedPrice, notes, assignedAgent } = body

    const db = await getDatabase()

    const updateData = {
      status,
      quotedPrice: quotedPrice ? Number(quotedPrice) : undefined,
      notes,
      assignedAgent,
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("tailor_made_tours").updateOne({ _id: new ObjectId(id) }, { $set: updateData })

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: "Tour not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Tour updated successfully",
    })
  } catch (error) {
    console.error("Error updating tour:", error)
    return NextResponse.json({ success: false, error: "Failed to update tour" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid tour ID" }, { status: 400 })
    }

    const db = await getDatabase()
    const result = await db.collection("tailor_made_tours").deleteOne({ _id: new ObjectId(id) })

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: "Tour not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Tour deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting tour:", error)
    return NextResponse.json({ success: false, error: "Failed to delete tour" }, { status: 500 })
  }
}
