import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Vehicle } from "@/lib/models/vehicle"

export async function GET() {
  try {
    const db = await getDatabase()
    const vehicles = await db.collection("vehicles").find({}).sort({ createdAt: -1 }).toArray()

    return NextResponse.json({
      success: true,
      vehicles: vehicles.map((vehicle) => ({
        ...vehicle,
        _id: vehicle._id.toString(),
      })),
    })
  } catch (error) {
    console.error("Error fetching vehicles:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch vehicles" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, type, price, image, imagePublicId, description, features, capacity, category, status } = body

    // Validate required fields
    if (!name || !type || !price || !description || !features || !capacity || !category) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()

    const vehicle: Omit<Vehicle, "_id"> = {
      name,
      type,
      price: Number.parseFloat(price),
      image: image || `/placeholder.svg?height=200&width=300&text=${encodeURIComponent(name)}`,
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("vehicles").insertOne(vehicle)

    return NextResponse.json({
      success: true,
      vehicle: {
        ...vehicle,
        _id: result.insertedId.toString(),
      },
    })
  } catch (error) {
    console.error("Error creating vehicle:", error)
    return NextResponse.json({ success: false, error: "Failed to create vehicle" }, { status: 500 })
  }
}
