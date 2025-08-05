import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import { getDatabase } from "@/lib/mongodb"
import type { Vehicle } from "@/lib/models/vehicle"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid vehicle ID" }, { status: 400 })
    }

    const db = await getDatabase()
    const vehicle = await db.collection("vehicles").findOne({ _id: new ObjectId(id) })

    if (!vehicle) {
      return NextResponse.json({ success: false, error: "Vehicle not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      vehicle: {
        ...vehicle,
        _id: vehicle._id.toString(),
      },
    })
  } catch (error) {
    console.error("Error fetching vehicle:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch vehicle" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid vehicle ID" }, { status: 400 })
    }

    const { name, type, price, image, imagePublicId, description, features, capacity, category, status } = body

    // Validate required fields
    if (!name || !type || !price || !description || !features || !capacity || !category) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()

    const updateData: Partial<Vehicle> = {
      name,
      type,
      price: Number.parseFloat(price),
      image,
      imagePublicId: imagePublicId || "",
      description,
      features: features
        .split(",")
        .map((f: string) => f.trim())
        .filter((f: string) => f),
      capacity,
      isTransfer: type === "airport-transfer",
      category,
      status: status || "active",
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("vehicles").updateOne({ _id: new ObjectId(id) }, { $set: updateData })

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: "Vehicle not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Vehicle updated successfully",
    })
  } catch (error) {
    console.error("Error updating vehicle:", error)
    return NextResponse.json({ success: false, error: "Failed to update vehicle" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid vehicle ID" }, { status: 400 })
    }

    const db = await getDatabase()

    // Get the vehicle first to check if it has an image to delete
    const vehicle = await db.collection("vehicles").findOne({ _id: new ObjectId(id) })

    if (!vehicle) {
      return NextResponse.json({ success: false, error: "Vehicle not found" }, { status: 404 })
    }

    // Delete the vehicle from database
    const result = await db.collection("vehicles").deleteOne({ _id: new ObjectId(id) })

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: "Failed to delete vehicle" }, { status: 500 })
    }

    // TODO: Delete image from Cloudinary if imagePublicId exists
    // if (vehicle.imagePublicId) {
    //   await deleteImage(vehicle.imagePublicId)
    // }

    return NextResponse.json({
      success: true,
      message: "Vehicle deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting vehicle:", error)
    return NextResponse.json({ success: false, error: "Failed to delete vehicle" }, { status: 500 })
  }
}
