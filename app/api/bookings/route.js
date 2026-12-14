
import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Supabase Booking API is working!"
  });
}

export async function POST(request) {
  try {
    const bookingData = await request.json();

    const { name, phone, checkIn, checkOut, guests } = bookingData;

    if (
      !name?.trim() ||
      !phone?.trim() ||
      !checkIn ||
      !checkOut ||
      guests === undefined ||
      guests === null ||
      guests === ""
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide all booking information."
        },
        { status: 400 }
      );
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (
      Number.isNaN(checkInDate.getTime()) ||
      Number.isNaN(checkOutDate.getTime()) ||
      checkOutDate <= checkInDate
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide valid check-in and check-out dates."
        },
        { status: 400 }
      );
    }

    const guestCount = Number(guests);

    if (!Number.isInteger(guestCount) || guestCount < 1) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid number of guests."
        },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from("bookings")
      .insert({
        name: name.trim(),
        phone: phone.trim(),
        check_in: checkIn,
        check_out: checkOut,
        guests: guestCount
      });

    if (error) {
      console.error("SUPABASE BOOKING ERROR:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Unable to save booking. Please try again."
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your booking request has been submitted successfully!"
    });

  } catch (error) {
    console.error("BOOKING API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while submitting your booking."
      },
      { status: 500 }
    );
  }
}
