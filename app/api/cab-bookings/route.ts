import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { ObjectId } from "mongodb"

export interface CabBooking {
  _id?: string | ObjectId
  customerName: string
  email: string
  phone: string
  pickupLocation: string
  dropoffLocation: string
  pickupDate: string
  pickupTime: string
  vehicleType: string
  passengers: number
  specialRequests?: string
  totalPrice: number
  status: "pending" | "confirmed" | "in-progress" | "completed" | "cancelled"
  paymentStatus: "pending" | "paid" | "refunded"
  bookingReference: string
  driverAssigned?: string
  createdAt: Date | string
  updatedAt: Date | string
}

export async function GET() {
  try {
    const db = await getDatabase()
    const cabBookings = await db.collection("cab_bookings").find({}).sort({ createdAt: -1 }).toArray()

    return NextResponse.json({
      success: true,
      cabBookings: cabBookings.map((booking) => ({
        ...booking,
        _id: booking._id.toString(),
      })),
    })
  } catch (error) {
    console.error("Error fetching cab bookings:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch cab bookings" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      customerName,
      email,
      phone,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime,
      vehicleType,
      passengers,
      specialRequests,
      totalPrice,
    } = body

    // Validate required fields
    if (!customerName || !email || !phone || !pickupLocation || !dropoffLocation || !pickupDate || !pickupTime) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()

    // Generate booking reference
    const bookingReference = `CAB${Date.now().toString().slice(-6)}`

    const cabBookingData: Omit<CabBooking, "_id"> = {
      customerName,
      email,
      phone,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime,
      vehicleType: vehicleType || "Standard Car",
      passengers: Number(passengers) || 1,
      specialRequests: specialRequests || "",
      totalPrice: Number(totalPrice) || 0,
      status: "pending",
      paymentStatus: "pending",
      bookingReference,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("cab_bookings").insertOne(cabBookingData)

    return NextResponse.json({
      success: true,
      cabBooking: {
        ...cabBookingData,
        _id: result.insertedId.toString(),
      },
    })
  } catch (error) {
    console.error("Error creating cab booking:", error)
    return NextResponse.json({ success: false, error: "Failed to create cab booking" }, { status: 500 })
  }
}
