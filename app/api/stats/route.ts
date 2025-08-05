import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"

export async function GET() {
  try {
    const db = await getDatabase()

    // Get counts from all collections
    const [
      packagesCount,
      destinationsCount,
      vehiclesCount,
      bookingsCount,
      cabBookingsCount,
      offersCount,
      tailorMadeToursCount,
    ] = await Promise.all([
      db.collection("packages").countDocuments(),
      db.collection("destinations").countDocuments(),
      db.collection("vehicles").countDocuments(),
      db.collection("bookings").countDocuments(),
      db.collection("cab_bookings").countDocuments(),
      db.collection("offers").countDocuments(),
      db.collection("tailor_made_tours").countDocuments(),
    ])

    // Get recent bookings
    const recentBookings = await db.collection("bookings").find({}).sort({ createdAt: -1 }).limit(5).toArray()

    // Get booking stats by status
    const bookingStats = await db
      .collection("bookings")
      .aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ])
      .toArray()

    // Get revenue stats (last 30 days)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const revenueStats = await db
      .collection("bookings")
      .aggregate([
        {
          $match: {
            createdAt: { $gte: thirtyDaysAgo.toISOString() },
            paymentStatus: "paid",
          },
        },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: "$totalPrice" },
            count: { $sum: 1 },
          },
        },
      ])
      .toArray()

    return NextResponse.json({
      success: true,
      stats: {
        packages: packagesCount,
        destinations: destinationsCount,
        vehicles: vehiclesCount,
        bookings: bookingsCount,
        cabBookings: cabBookingsCount,
        offers: offersCount,
        tailorMadeTours: tailorMadeToursCount,
        recentBookings: recentBookings.map((booking) => ({
          ...booking,
          _id: booking._id.toString(),
        })),
        bookingStats,
        revenue: revenueStats[0] || { totalRevenue: 0, count: 0 },
      },
    })
  } catch (error) {
    console.error("Error fetching stats:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch stats" }, { status: 500 })
  }
}
