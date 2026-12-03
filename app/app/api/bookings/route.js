

import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

// GET: Check whether the API is working
export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Booking API is working!"
  });
}

// POST: Save booking information in Supabase
export async function POST(request) {
  try {
    const bookingData = await request.json();

    const { name, phone, checkIn, checkOut, guests } = bookingData;

    // Check required information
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

    // Insert booking into Supabase
    const { data, error } = await supabase
      .from("bookings")
      .insert([
        {
          name,
          phone,
          check_in: checkIn,
          check_out: checkOut,
          guests: Number(guests)
        }
      ])
      .select()
      .single();

    if (error) {
      console.error("Supabase booking error:", error);

      return NextResponse.json({
        success: false,
        message: "Unable to save booking. Please try again."
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: "Booking saved successfully!",
      booking: data
    });

  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Invalid booking information."
    }, { status: 400 });
  }
}

