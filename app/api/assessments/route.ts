import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }

    const { type, results } = await request.json()

    if (!type || !results) {
      return NextResponse.json({ error: "Assessment type and results are required" }, { status: 400 })
    }

    const assessment = await db.saveAssessment({
      userId: user.id,
      type,
      results,
      completedAt: new Date(),
    })

    return NextResponse.json({ success: true, assessment })
  } catch (error) {
    console.error("Assessment save error:", error)
    return NextResponse.json({ error: "An error occurred while saving the assessment" }, { status: 500 })
  }
}

export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }

    const assessments = await db.getUserAssessments(user.id)

    return NextResponse.json({ assessments })
  } catch (error) {
    console.error("Assessment fetch error:", error)
    return NextResponse.json({ error: "An error occurred while fetching assessments" }, { status: 500 })
  }
}
