// This is a simplified database client
// In a production app, you would use a real database like PostgreSQL with Prisma or Supabase

interface User {
  id: string
  name: string
  email: string
  profileCompleted: boolean
}

interface Assessment {
  id: string
  userId: string
  type: string
  results: Record<string, any>
  completedAt: Date
}

interface MentorshipRequest {
  id: string
  userId: string
  mentorId: string
  status: "pending" | "accepted" | "rejected"
  message: string
  createdAt: Date
}

// Mock database with persistent storage using global object
// This is a workaround for Next.js serverless functions
// In a real app, you would use a real database

// Define the global type
declare global {
  var dbStore: {
    users: User[]
    assessments: Assessment[]
    mentorshipRequests: MentorshipRequest[]
  }
}

// Initialize the global store if it doesn't exist
if (!global.dbStore) {
  global.dbStore = {
    users: [],
    assessments: [],
    mentorshipRequests: [],
  }
  console.log("Initialized global database store")
}

// Database class
class Database {
  // User methods
  async createUser(user: Omit<User, "id">): Promise<User> {
    const newUser = { ...user, id: Math.random().toString(36).substring(2, 9) }
    global.dbStore.users.push(newUser)
    console.log(`User created: ${newUser.id}, Total users: ${global.dbStore.users.length}`)
    return newUser
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const user = global.dbStore.users.find((user) => user.email === email) || null
    console.log(`getUserByEmail: ${email}, Found: ${user ? "yes" : "no"}`)
    return user
  }

  async updateUserProfile(userId: string, data: Partial<User>): Promise<User | null> {
    const userIndex = global.dbStore.users.findIndex((user) => user.id === userId)
    if (userIndex === -1) {
      console.log(`updateUserProfile: User not found: ${userId}`)
      return null
    }

    global.dbStore.users[userIndex] = { ...global.dbStore.users[userIndex], ...data }
    console.log(`User updated: ${userId}`)
    return global.dbStore.users[userIndex]
  }

  // Assessment methods
  async saveAssessment(assessment: Omit<Assessment, "id">): Promise<Assessment> {
    const newAssessment = { ...assessment, id: Math.random().toString(36).substring(2, 9) }
    global.dbStore.assessments.push(newAssessment)
    console.log(`Assessment saved: ${newAssessment.id} for user ${assessment.userId}`)
    return newAssessment
  }

  async getUserAssessments(userId: string): Promise<Assessment[]> {
    const assessments = global.dbStore.assessments.filter((assessment) => assessment.userId === userId)
    console.log(`getUserAssessments: ${userId}, Count: ${assessments.length}`)
    return assessments
  }

  // Mentorship methods
  async createMentorshipRequest(
    request: Omit<MentorshipRequest, "id" | "createdAt" | "status">,
  ): Promise<MentorshipRequest> {
    const newRequest = {
      ...request,
      id: Math.random().toString(36).substring(2, 9),
      status: "pending" as const,
      createdAt: new Date(),
    }
    global.dbStore.mentorshipRequests.push(newRequest)
    console.log(
      `Mentorship request created: ${newRequest.id} from user ${request.userId} to mentor ${request.mentorId}`,
    )
    return newRequest
  }

  async getUserMentorshipRequests(userId: string): Promise<MentorshipRequest[]> {
    const requests = global.dbStore.mentorshipRequests.filter((request) => request.userId === userId)
    console.log(`getUserMentorshipRequests: ${userId}, Count: ${requests.length}`)
    return requests
  }

  // Debug method to get all users (for development only)
  async getAllUsers(): Promise<User[]> {
    return global.dbStore.users
  }
}

// Export a singleton instance
export const db = new Database()
