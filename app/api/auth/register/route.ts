import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { createSession } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    console.log("Registration API route called")

    const { name, email, password } = await request.json()
    console.log("Registration data received:", { name, email, passwordLength: password?.length })

    // Validate input
    if (!name || !email || !password) {
      console.log("Validation failed: Missing required fields")
      return NextResponse.json({ error: "Name, email and password are required" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await db.getUserByEmail(email)
    if (existingUser) {
      console.log("User already exists with email:", email)
      return NextResponse.json({ error: "User with this email already exists" }, { status: 409 })
    }

    // In a real app, you would hash the password
    // const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    console.log("Creating new user with email:", email)
    const user = await db.createUser({
      name,
      email,
      profileCompleted: false,
    })
    console.log("User created successfully:", user.id)

    // Create session
    console.log("Creating session for user:", user.id)
    await createSession(email)
    console.log("Session created successfully")

    // Return success response
    return NextResponse.json({
      success: true,
      user: { id: user.id, name: user.name, email: user.email },
    })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json(
      {
        error: "An error occurred during registration",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
