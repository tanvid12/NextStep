import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, FileText, Video, Award } from "lucide-react"

export default function ResourcesPage() {
  const courses = [
    {
      title: "Career Planning Fundamentals",
      description: "Learn the essential steps to plan and develop your career path effectively.",
      duration: "4 weeks",
      level: "Beginner",
    },
    {
      title: "Professional Networking Mastery",
      description: "Build and leverage a professional network to advance your career goals.",
      duration: "3 weeks",
      level: "Intermediate",
    },
    {
      title: "Leadership Skills Development",
      description: "Develop the leadership skills needed to advance to management positions.",
      duration: "6 weeks",
      level: "Advanced",
    },
  ]

  const articles = [
    {
      title: "10 Steps to a Career Change at Any Age",
      description: "Practical advice for successfully transitioning to a new career field.",
      readTime: "8 min read",
    },
    {
      title: "How to Identify Your Transferable Skills",
      description: "Learn to recognize and market the skills that can transfer between industries.",
      readTime: "5 min read",
    },
    {
      title: "Negotiating Your Salary: A Complete Guide",
      description: "Expert strategies for negotiating the compensation you deserve.",
      readTime: "12 min read",
    },
  ]

  const certifications = [
    {
      title: "Career Development Practitioner",
      description: "Become certified in providing professional career guidance and support.",
      duration: "6 months",
      provider: "Career Development Association",
    },
    {
      title: "Professional Resume Writer",
      description: "Learn to craft compelling resumes that get results.",
      duration: "3 months",
      provider: "Resume Professionals Institute",
    },
    {
      title: "Career Transition Specialist",
      description: "Specialize in helping professionals navigate career changes.",
      duration: "4 months",
      provider: "Career Transition Academy",
    },
  ]

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Educational Resources</h1>
        <p className="text-lg text-gray-600">
          Access courses, articles, and certifications to develop the skills and knowledge needed for career success.
        </p>
      </div>

      <Tabs defaultValue="courses" className="max-w-5xl mx-auto">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="courses" className="flex items-center gap-2">
            <Video className="h-4 w-4" />
            <span>Courses</span>
          </TabsTrigger>
          <TabsTrigger value="articles" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            <span>Articles</span>
          </TabsTrigger>
          <TabsTrigger value="certifications" className="flex items-center gap-2">
            <Award className="h-4 w-4" />
            <span>Certifications</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <Card key={index} className="border shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center mb-4">
                    <BookOpen className="h-5 w-5 text-teal-600" />
                  </div>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Duration: {course.duration}</span>
                    <span>Level: {course.level}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-teal-600 hover:bg-teal-700">Enroll Now</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="articles" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <Card key={index} className="border shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center mb-4">
                    <FileText className="h-5 w-5 text-teal-600" />
                  </div>
                  <CardTitle className="text-lg">{article.title}</CardTitle>
                  <CardDescription>{article.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-500">
                    <span>{article.readTime}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-teal-600 hover:bg-teal-700">Read Article</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="certifications" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="border shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center mb-4">
                    <Award className="h-5 w-5 text-teal-600" />
                  </div>
                  <CardTitle className="text-lg">{cert.title}</CardTitle>
                  <CardDescription>{cert.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1 text-sm text-gray-500">
                    <div>Duration: {cert.duration}</div>
                    <div>Provider: {cert.provider}</div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-teal-600 hover:bg-teal-700">Learn More</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-16 max-w-3xl mx-auto bg-gray-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Custom Learning Paths</h2>
        <p className="mb-6 text-gray-600">
          Not sure where to start? Take our assessment to get a personalized learning path based on your career goals
          and current skill level.
        </p>
        <Button size="lg" className="bg-teal-600 hover:bg-teal-700">
          Create My Learning Path
        </Button>
      </div>
    </div>
  )
}
