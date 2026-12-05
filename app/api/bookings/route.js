
import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Booking from "../../../lib/Booking";

export const runtime = "nodejs";

// GET: Check whether the API is working
export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Booking API is working!"
  });
}

// POST: Save booking information in MongoDB
export async function POST(request) {
  try {
    const bookingData = await request.json();

    const { name, phone, checkIn, checkOut, guests } = bookingData;

    if (!name || !phone || !checkIn || !checkOut || !guests) {
      return NextResponse.json({
        success: false,
        message: "Please provide all booking information."
      }, { status: 400 });
    }

    if (
      !Number.isInteger(Number(guests)) ||
      Number(guests) < 1 ||
      new Date(checkOut) <= new Date(checkIn)
    ) {
      return NextResponse.json({
        success: false,
        message: "Please provide valid booking details."
      }, { status: 400 });
    }

    await connectDB();

    const booking = await Booking.create({
      name,
      phone,
      check_in: checkIn,
      check_out: checkOut,
      guests: Number(guests)
    });

    return NextResponse.json({
      success: true,
      message: "Booking saved successfully!",
      booking
    });

  } catch (error) {
    console.error("MongoDB booking error:", error);

    return NextResponse.json({
      success: false,
      message: "Unable to save booking. Please try again."
    }, { status: 500 });
  }
}
