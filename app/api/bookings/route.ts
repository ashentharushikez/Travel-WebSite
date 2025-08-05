import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { ObjectId } from "mongodb"

export interface Booking {
  _id?: string | ObjectId
  customerName: string
  email: string
  phone: string
  packageId?: string
  packageName: string
  checkIn: string
  checkOut: string
  adults: number
  children: number
  totalPrice: number
  specialRequests?: string
  status: "pending" | "confirmed" | "cancelled" | "completed"
  paymentStatus: "pending" | "paid" | "refunded"
  bookingReference: string
  createdAt: Date | string
  updatedAt: Date | string
}

export async function GET() {
  try {
    const db = await getDatabase()
    const bookings = await db.collection("bookings").find({}).sort({ createdAt: -1 }).toArray()

    return NextResponse.json({
      success: true,
      bookings: bookings.map((booking) => ({
        ...booking,
        _id: booking._id.toString(),
      })),
    })
  } catch (error) {
    console.error("Error fetching bookings:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch bookings" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      customerName,
      email,
      phone,
      packageId,
      packageName,
      checkIn,
      checkOut,
      adults,
      children,
      totalPrice,
      specialRequests,
    } = body

    // Validate required fields
    if (!customerName || !email || !phone || !packageName || !checkIn || !checkOut || !adults) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()

    // Generate booking reference
    const bookingReference = `TC${Date.now().toString().slice(-6)}`

    const bookingData: Omit<Booking, "_id"> = {
      customerName,
      email,
      phone,
      packageId: packageId || "",
      packageName,
      checkIn,
      checkOut,
      adults: Number(adults),
      children: Number(children) || 0,
      totalPrice: Number(totalPrice),
      specialRequests: specialRequests || "",
      status: "pending",
      paymentStatus: "pending",
      bookingReference,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("bookings").insertOne(bookingData)

    return NextResponse.json({
      success: true,
      booking: {
        ...bookingData,
        _id: result.insertedId.toString(),
      },
    })
  } catch (error) {
    console.error("Error creating booking:", error)
    return NextResponse.json({ success: false, error: "Failed to create booking" }, { status: 500 })
  }
}
