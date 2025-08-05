import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { ObjectId } from "mongodb"

export interface Offer {
  _id?: string | ObjectId
  title: string
  description: string
  discount: number
  discountType: "percentage" | "fixed"
  validFrom: string
  validTo: string
  image: string
  imagePublicId?: string
  code?: string
  minBookingAmount?: number
  maxDiscount?: number
  usageLimit?: number
  usedCount: number
  applicablePackages: string[]
  status: "active" | "inactive" | "expired"
  featured: boolean
  createdAt: Date | string
  updatedAt: Date | string
}

export async function GET() {
  try {
    const db = await getDatabase()
    const offers = await db.collection("offers").find({}).sort({ createdAt: -1 }).toArray()

    return NextResponse.json({
      success: true,
      offers: offers.map((offer) => ({
        ...offer,
        _id: offer._id.toString(),
      })),
    })
  } catch (error) {
    console.error("Error fetching offers:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch offers" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      discount,
      discountType,
      validFrom,
      validTo,
      image,
      imagePublicId,
      code,
      minBookingAmount,
      maxDiscount,
      usageLimit,
      applicablePackages,
      status,
      featured,
    } = body

    // Validate required fields
    if (!title || !description || !discount || !discountType || !validFrom || !validTo) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()

    const offerData: Omit<Offer, "_id"> = {
      title,
      description,
      discount: Number(discount),
      discountType,
      validFrom,
      validTo,
      image: image || `/placeholder.svg?height=300&width=500&text=${encodeURIComponent(title)}`,
      imagePublicId: imagePublicId || "",
      code: code || "",
      minBookingAmount: minBookingAmount ? Number(minBookingAmount) : undefined,
      maxDiscount: maxDiscount ? Number(maxDiscount) : undefined,
      usageLimit: usageLimit ? Number(usageLimit) : undefined,
      usedCount: 0,
      applicablePackages: applicablePackages || [],
      status: status || "active",
      featured: featured || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("offers").insertOne(offerData)

    return NextResponse.json({
      success: true,
      offer: {
        ...offerData,
        _id: result.insertedId.toString(),
      },
    })
  } catch (error) {
    console.error("Error creating offer:", error)
    return NextResponse.json({ success: false, error: "Failed to create offer" }, { status: 500 })
  }
}
