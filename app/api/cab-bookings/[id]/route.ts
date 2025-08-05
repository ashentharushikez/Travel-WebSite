import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import { getDatabase } from "@/lib/mongodb"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid cab booking ID" }, { status: 400 })
    }

    const db = await getDatabase()
    const cabBooking = await db.collection("cab_bookings").findOne({ _id: new ObjectId(id) })

    if (!cabBooking) {
      return NextResponse.json({ success: false, error: "Cab booking not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      cabBooking: {
        ...cabBooking,
        _id: cabBooking._id.toString(),
      },
    })
  } catch (error) {
    console.error("Error fetching cab booking:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch cab booking" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid cab booking ID" }, { status: 400 })
    }

    const { status, paymentStatus, driverAssigned, specialRequests } = body

    const db = await getDatabase()

    const updateData = {
      status,
      paymentStatus,
      driverAssigned,
      specialRequests,
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("cab_bookings").updateOne({ _id: new ObjectId(id) }, { $set: updateData })

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: "Cab booking not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Cab booking updated successfully",
    })
  } catch (error) {
    console.error("Error updating cab booking:", error)
    return NextResponse.json({ success: false, error: "Failed to update cab booking" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid cab booking ID" }, { status: 400 })
    }

    const db = await getDatabase()
    const result = await db.collection("cab_bookings").deleteOne({ _id: new ObjectId(id) })

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: "Cab booking not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Cab booking deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting cab booking:", error)
    return NextResponse.json({ success: false, error: "Failed to delete cab booking" }, { status: 500 })
  }
}
