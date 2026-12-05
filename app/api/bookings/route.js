
import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export const runtime = "nodejs";

// Check API
export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Supabase Booking API is working!"
  });
}

// Save customer booking
export async function POST(request) {
  try {
    const data = await request.json();

    const { name, phone, checkIn, checkOut, guests } = data;

    if (!name || !phone || !checkIn || !checkOut || !guests) {
      return NextResponse.json(
        { success: false, message: "Please fill in all booking details." },
        { status: 400 }
      );
    }

    if (
      !Number.isInteger(Number(guests)) ||
      Number(guests) < 1 ||
      new Date(checkOut) <= new Date(checkIn)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid booking details." },
        { status: 400 }
      );
    }

    const { data: booking, error } = await supabase
      .from("bookings")
      .insert([
        {
          name,
          phone,
          check_in: checkIn,
          check_out: checkOut,
          guests: Number(guests),
          status: "Pending"
        }
      ])
      .select()
      .single();

    if (error) {
      console.error("Supabase booking error:", error);
      return NextResponse.json(
        { success: false, message: "Unable to save booking." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Booking saved successfully!",
      booking
    });

  } catch (error) {
    console.error("Booking error:", error);

    return NextResponse.json(
      { success: false, message: "Something went wrong." },
      { status: 500 }
    );
  }
}
