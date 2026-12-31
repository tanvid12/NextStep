import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }

    const { mentorId, message } = await request.json()

    if (!mentorId) {
      return NextResponse.json({ error: "Mentor ID is required" }, { status: 400 })
    }

    const mentorshipRequest = await db.createMentorshipRequest({
      userId: user.id,
      mentorId,
      message: message || "",
    })

    return NextResponse.json({ success: true, mentorshipRequest })
  } catch (error) {
    console.error("Mentorship request error:", error)
    return NextResponse.json({ error: "An error occurred while creating the mentorship request" }, { status: 500 })
  }
}

export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }

    const requests = await db.getUserMentorshipRequests(user.id)

    return NextResponse.json({ requests })
  } catch (error) {
    console.error("Mentorship requests fetch error:", error)
    return NextResponse.json({ error: "An error occurred while fetching mentorship requests" }, { status: 500 })
  }
}
