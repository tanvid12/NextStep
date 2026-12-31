import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export default function MentorshipPage() {
  const mentors = [
    {
      name: "Amrita Singh",
      role: "Senior Product Manager",
      company: "Tech Innovations Inc.",
      expertise: ["Product Strategy", "Career Transitions", "Leadership"],
      image: "/placeholder.svg?height=100&width=100",
      availability: "2-3 hours/week",
    },
    {
      name: "Sarah Khan",
      role: "Software Engineering Director",
      company: "Global Solutions",
      expertise: ["Software Development", "Team Management", "Tech Career Growth"],
      image: "/placeholder.svg?height=100&width=100",
      availability: "1-2 hours/week",
    },
    {
      name: "Manish Yadav",
      role: "Marketing Executive",
      company: "Brand Leaders",
      expertise: ["Digital Marketing", "Brand Strategy", "Marketing Career Paths"],
      image: "/placeholder.svg?height=100&width=100",
      availability: "3-4 hours/week",
    },
    {
      name: "Priya Patel",
      role: "HR Director",
      company: "People First Co.",
      expertise: ["HR Practices", "Talent Development", "Career Coaching"],
      image: "/placeholder.svg?height=100&width=100",
      availability: "2 hours/week",
    },
  ]

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Connect with Expert Mentors</h1>
        <p className="text-lg text-gray-600">
          Get personalized guidance from industry professionals who have walked the path you aspire to follow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {mentors.map((mentor, index) => (
          <Card key={index} className="border shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center gap-4">
              <Image
                src={mentor.image || "/placeholder.svg"}
                alt={mentor.name}
                width={80}
                height={80}
                className="rounded-full"
              />
              <div>
                <CardTitle>{mentor.name}</CardTitle>
                <CardDescription className="text-sm">
                  {mentor.role} at {mentor.company}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-2">Areas of expertise:</p>
                <div className="flex flex-wrap gap-2">
                  {mentor.expertise.map((skill, i) => (
                    <Badge key={i} variant="secondary" className="bg-teal-100 text-teal-800 hover:bg-teal-200">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-500">Availability: {mentor.availability}</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-teal-600 hover:bg-teal-700">Request Mentorship</Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-16 max-w-3xl mx-auto bg-gray-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">How Our Mentorship Program Works</h2>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center">
              <span className="text-teal-600 font-bold">1</span>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Browse and Select</h3>
              <p className="text-gray-600">
                Browse our curated list of mentors and select those who match your career interests and goals.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center">
              <span className="text-teal-600 font-bold">2</span>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Schedule Sessions</h3>
              <p className="text-gray-600">Book one-on-one sessions at times that work for both you and your mentor.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center">
              <span className="text-teal-600 font-bold">3</span>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Receive Guidance</h3>
              <p className="text-gray-600">
                Get personalized advice, feedback, and insights to help you navigate your career journey.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <Button size="lg" className="bg-teal-600 hover:bg-teal-700">
            Join Mentorship Program
          </Button>
        </div>
      </div>
    </div>
  )
}
