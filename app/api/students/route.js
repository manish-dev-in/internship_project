
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Student from "@/models/Student";

// GET: Fetch all students
export async function GET() {
  try {
    await dbConnect();

    const students = await Student.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    console.error("GET Students Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch students" },
      { status: 500 }
    );
  }
}

// POST: Create a new student
export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();
    const student = await Student.create(body);

    return NextResponse.json(
      {
        success: true,
        message: "Student created successfully",
        data: student,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Student Error:", error);

    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];

      return NextResponse.json(
        {
          success: false,
          message: `${field} already exists`,
        },
        { status: 409 }
      );
    }

    if (error.name === "ValidationError") {
      return NextResponse.json(
        {
          success: false,
          message: Object.values(error.errors)
            .map((item) => item.message)
            .join(", "),
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to create student" },
      { status: 500 }
    );
  }
}
