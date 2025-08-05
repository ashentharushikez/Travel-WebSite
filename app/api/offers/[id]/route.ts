import { type NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import { getDatabase } from "@/lib/mongodb"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid offer ID" }, { status: 400 })
    }

    const db = await getDatabase()
    const offer = await db.collection("offers").findOne({ _id: new ObjectId(id) })

    if (!offer) {
      return NextResponse.json({ success: false, error: "Offer not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      offer: {
        ...offer,
        _id: offer._id.toString(),
      },
    })
  } catch (error) {
    console.error("Error fetching offer:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch offer" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid offer ID" }, { status: 400 })
    }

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

    const db = await getDatabase()

    const updateData = {
      title,
      description,
      discount: Number(discount),
      discountType,
      validFrom,
      validTo,
      image,
      imagePublicId,
      code,
      minBookingAmount: minBookingAmount ? Number(minBookingAmount) : undefined,
      maxDiscount: maxDiscount ? Number(maxDiscount) : undefined,
      usageLimit: usageLimit ? Number(usageLimit) : undefined,
      applicablePackages,
      status,
      featured,
      updatedAt: new Date().toISOString(),
    }

    const result = await db.collection("offers").updateOne({ _id: new ObjectId(id) }, { $set: updateData })

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: "Offer not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Offer updated successfully",
    })
  } catch (error) {
    console.error("Error updating offer:", error)
    return NextResponse.json({ success: false, error: "Failed to update offer" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid offer ID" }, { status: 400 })
    }

    const db = await getDatabase()
    const result = await db.collection("offers").deleteOne({ _id: new ObjectId(id) })

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: "Offer not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Offer deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting offer:", error)
    return NextResponse.json({ success: false, error: "Failed to delete offer" }, { status: 500 })
  }
}
