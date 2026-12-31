import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { BarChart, Users, GraduationCap, Map } from "lucide-react"

export default async function DashboardPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome, {user.name}</h1>
        <p className="text-gray-600">Track your career journey and next steps</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-4">
              <BarChart className="h-6 w-6 text-teal-600" />
            </div>
            <CardTitle className="text-lg">Assessments</CardTitle>
            <CardDescription>Track your career assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">0</div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Completed</span>
              <Link href="/assessments">
                <Button variant="outline" size="sm">
                  Take Assessment
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-teal-600" />
            </div>
            <CardTitle className="text-lg">Mentorship</CardTitle>
            <CardDescription>Your mentorship connections</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">0</div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Active mentors</span>
              <Link href="/mentorship">
                <Button variant="outline" size="sm">
                  Find Mentor
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-4">
              <GraduationCap className="h-6 w-6 text-teal-600" />
            </div>
            <CardTitle className="text-lg">Learning</CardTitle>
            <CardDescription>Your educational progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">0</div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Courses in progress</span>
              <Link href="/resources">
                <Button variant="outline" size="sm">
                  Browse Courses
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-4">
              <Map className="h-6 w-6 text-teal-600" />
            </div>
            <CardTitle className="text-lg">Career Path</CardTitle>
            <CardDescription>Your career roadmap</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">0%</div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Path completion</span>
              <Button variant="outline" size="sm">
                View Roadmap
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recommended Next Steps</CardTitle>
            <CardDescription>Personalized recommendations for your career growth</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-teal-600 font-bold">1</span>
                </div>
                <div>
                  <h3 className="font-semibold">Complete your career interest assessment</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Discover career paths that align with your interests and passions.
                  </p>
                  <Link href="/assessments" className="mt-2 inline-block">
                    <Button variant="link" className="p-0 h-auto text-teal-600">
                      Take assessment →
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-teal-600 font-bold">2</span>
                </div>
                <div>
                  <h3 className="font-semibold">Connect with a mentor in your field of interest</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Get guidance from professionals who have experience in your desired career path.
                  </p>
                  <Link href="/mentorship" className="mt-2 inline-block">
                    <Button variant="link" className="p-0 h-auto text-teal-600">
                      Find a mentor →
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-teal-600 font-bold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold">Explore recommended courses and resources</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Build the skills you need with our curated educational content.
                  </p>
                  <Link href="/resources" className="mt-2 inline-block">
                    <Button variant="link" className="p-0 h-auto text-teal-600">
                      Browse resources →
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI Career Advisor</CardTitle>
            <CardDescription>Get instant career guidance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <p className="text-sm italic text-gray-600">
                "Ask me anything about your career path, resume, interview preparation, or skill development."
              </p>
            </div>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Type your career question..."
                className="w-full px-3 py-2 border rounded-md"
              />
              <Button className="w-full bg-teal-600 hover:bg-teal-700">Ask AI Advisor</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
